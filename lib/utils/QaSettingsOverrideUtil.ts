/**
 * Copyright 2024-2026 Wingify Software Pvt. Ltd.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

/**
 * QA "force flag" engine.
 *
 * When the panel says "turn this flag on / give this variation", this file:
 * 1. Copies server settings (`originalSettings`) — never edits the real server object.
 * 2. Mutates the copy: flag ON/OFF, 100% traffic, whitelist one user, drop MEG/holdout blockers.
 * 3. Asks the client to apply that copy (`applyQaMutatedSettings`) without replacing originalSettings.
 * 4. Saves the force payload in localStorage so it survives the page reload after a force.
 * 5. Marks forced feature keys so getFlag skips stored decisions and does not write QA results
 *    over the user's real stored variation.
 *
 * QaPanelUtil only forwards trusted iframe messages here (`handleQaUpdateSettingsMessage`).
 * WingifyClient.setQaMode(true) re-applies `getLastQaOverride()` after reload.
 */
import { Constants } from '../constants';
import { CampaignTypeEnum } from '../enums/CampaignTypeEnum';
import { reloadHostPage } from './BrowserReloadUtil';
import { isObject } from './DataTypeUtil';
import { cloneObject } from './FunctionUtil';
import { getUUID } from './UuidUtil';

// Iframe message types: force flags, or put server settings back.
export const QA_UPDATE_SETTINGS_TYPE = 'updateSettings';
export const QA_RESET_SETTINGS_TYPE = 'reset';
// Fired on the host page after a successful force or reset (host app can listen).
export const QA_SETTINGS_UPDATED_EVENT = 'wingify-qa-settings-updated';

export type QaOverrideFlag = {
  id?: number;
  key?: string;
  enabled?: boolean;
};

export type QaOverrideVariation = {
  campaignId?: number;
  ruleKey?: string;
  id?: number;
  name?: string;
  force?: boolean;
  variables?: Array<{ key: string; type?: string; value?: unknown }>;
};

export type QaOverrideEntry = {
  flag?: QaOverrideFlag;
  variation?: QaOverrideVariation;
};

export type QaUpdateSettingsPayload = {
  accountId?: string | number;
  lastUpdatedOn?: number;
  userId?: string;
  flags?: QaOverrideEntry[];
};

export type QaOverrideClient = {
  originalSettings?: Record<string, any>;
  options?: {
    accountId?: string | number;
    sdkKey?: string;
    clientStorage?: { key?: string };
    browserConfig?: { clientStorage?: { key?: string } };
  };
  isQaMode?: () => boolean;
  applyQaMutatedSettings: (settings: Record<string, any>) => void | boolean | Promise<void | boolean>;
  setQaMode?: (enabled: boolean) => void;
};

// --- In-memory force state (also mirrored to localStorage) ---

/** Feature keys currently forced by the QA panel. getFlag skips storage writes for these. */
const overriddenFeatureKeys = new Set<string>();
/**
 * Feature keys that should ignore stored decisions once.
 * Used after reset/close so a QA-era cached variation cannot win on the next getFlag.
 */
const ignoreStoredDecisionKeys = new Set<string>();
/** Last force request from the panel. Re-read from localStorage after reload. */
let lastQaOverride: QaUpdateSettingsPayload | undefined;

/**
 * Last force payload: memory first, then localStorage.
 * WingifyClient uses this on setQaMode(true) and on webhook/poll settings updates.
 */
export function getLastQaOverride(): QaUpdateSettingsPayload | undefined {
  if (!lastQaOverride) {
    lastQaOverride = readStoredQaOverride();
  }
  return lastQaOverride;
}

/**
 * True while this feature is forced. GetFlag uses this to skip writing the
 * preview decision into the user's real storage.
 */
export function isQaOverriddenFeature(featureKey: string): boolean {
  return !!featureKey && overriddenFeatureKeys.has(featureKey);
}

/**
 * True when getFlag must ignore the stored decision for this feature.
 *
 * Two cases:
 * - Live force is on for this key, or
 * - One-shot skip after reset/close (`ignoreStoredDecisionKeys`).
 *
 * While the panel is open, GetFlag also skips storage because `isQaMode()` is true.
 */
export function shouldSkipQaStoredDecision(featureKey: string): boolean {
  return !!featureKey && (overriddenFeatureKeys.has(featureKey) || ignoreStoredDecisionKeys.has(featureKey));
}

/**
 * After one getFlag, drop the one-shot skip for this feature.
 * Live force keys stay until the next force or until QA closes.
 */
export function consumeQaStoredDecisionSkip(featureKey: string): void {
  if (featureKey) {
    ignoreStoredDecisionKeys.delete(featureKey);
  }
}

/**
 * Wipes all force state, including the one-shot skip set.
 * Tests use this. Closing QA should call `deactivateQaSettingsOverride` instead,
 * so getFlag still ignores leftover QA storage once.
 */
export function clearQaSettingsOverride(): void {
  lastQaOverride = undefined;
  overriddenFeatureKeys.clear();
  ignoreStoredDecisionKeys.clear();
  clearStoredQaOverride();
}

/**
 * Panel closed or user hit Reset.
 *
 * Live force keys move into the one-shot skip set, then force memory and
 * localStorage are cleared. Next getFlag for those keys re-evaluates instead
 * of returning a QA-forced stored variation.
 */
export function deactivateQaSettingsOverride(): void {
  overriddenFeatureKeys.forEach((key) => {
    ignoreStoredDecisionKeys.add(key);
  });
  lastQaOverride = undefined;
  overriddenFeatureKeys.clear();
  clearStoredQaOverride();
}

/**
 * Apply failed (invalid schema or client returned false).
 * Forget the force so the next settings update does not keep retrying a bad payload.
 */
export function discardFailedQaOverride(): void {
  lastQaOverride = undefined;
  overriddenFeatureKeys.clear();
  clearStoredQaOverride();
}

/**
 * Builds a mutated copy of server settings that matches the panel force.
 *
 * Example: flag ON, everyone in one variation, holdout/MEG removed for that flag.
 * Returns null if nothing could be applied. Never throws.
 * On success, remembers the payload and the feature keys that were forced.
 */
export function applyQaSettingsOverride(
  apiSettings: Record<string, any> | undefined,
  payload: QaUpdateSettingsPayload | undefined,
): Record<string, any> | null {
  try {
    if (!isObject(apiSettings) || !isObject(payload)) {
      return null;
    }
    const entries = getQaOverrideEntries(payload);
    if (entries.length === 0) {
      return null;
    }

    // Always change a copy. Never edit the real server settings object.
    const settings = cloneObject(apiSettings);
    const appliedKeys: string[] = [];
    for (const entry of entries) {
      const featureKey = applyOneQaOverrideEntry(settings, payload, entry);
      if (featureKey) {
        appliedKeys.push(featureKey);
      }
    }
    if (appliedKeys.length === 0) {
      return null;
    }

    rememberQaOverride(payload, appliedKeys);
    return settings;
  } catch {
    return null;
  }
}

/**
 * Handles a trusted iframe message: force flags (`updateSettings`) or reset.
 *
 * QaPanelUtil already checked origin and iframe source. This only runs while
 * qaMode is on. On success it reloads the page so the host app calls getFlag
 * again with the forced settings — the host does not need to listen for
 * `wingify-qa-settings-updated`.
 */
export function handleQaUpdateSettingsMessage(
  message: Record<string, any> | null | undefined,
  client?: QaOverrideClient | null,
): void {
  try {
    if (!client || typeof client.applyQaMutatedSettings !== 'function' || client.isQaMode?.() !== true) {
      return;
    }
    if (!message || typeof message.type !== 'string') {
      return;
    }
    if (message.type === QA_RESET_SETTINGS_TYPE) {
      restoreDefaultQaSettings(client);
      return;
    }
    if (message.type !== QA_UPDATE_SETTINGS_TYPE || !isObject(message.data)) {
      return;
    }
    const source = client.originalSettings;
    const mutated = applyQaSettingsOverride(source, message.data as QaUpdateSettingsPayload);
    if (!mutated) {
      return;
    }
    const payload = message.data as QaUpdateSettingsPayload;
    whenQaMutatedSettingsApplied(
      client.applyQaMutatedSettings(mutated),
      () => {
        notifyQaHostSettingsUpdated(payload);
        // Persist already happened in rememberQaOverride; reload so the host re-inits UI.
        reloadHostPage();
      },
      () => {
        discardFailedQaOverride();
      },
    );
  } catch {
    // A QA override must not break the page message handler.
  }
}

/**
 * Reset path: drop the force, put `originalSettings` back on the client, then reload.
 * If restore fails, do not reload — the host would look like it has default settings when it does not.
 */
function restoreDefaultQaSettings(client: QaOverrideClient): void {
  deactivateQaSettingsOverride();
  const source = client.originalSettings;
  const applied = isObject(source) ? client.applyQaMutatedSettings(cloneObject(source)) : true;
  whenQaMutatedSettingsApplied(
    applied,
    () => {
      notifyQaHostSettingsUpdated();
      reloadHostPage();
    },
    () => {
      // Restore failed; do not reload as if the host has default settings.
    },
  );
}

/**
 * Waits for `applyQaMutatedSettings` to finish, then runs success or failure.
 *
 * Sync `false` / void stays sync (tests and WingifyClient). A Promise is awaited
 * so we do not reload before settings are actually applied. `false` means failure.
 */
function whenQaMutatedSettingsApplied(
  applied: void | boolean | Promise<void | boolean>,
  onSuccess: () => void,
  onFailure: () => void,
): void {
  if (applied != null && typeof (applied as Promise<void | boolean>).then === 'function') {
    void Promise.resolve(applied as Promise<void | boolean>)
      .then((result) => {
        if (result === false) {
          onFailure();
          return;
        }
        onSuccess();
      })
      .catch(() => {
        onFailure();
      });
    return;
  }
  if (applied === false) {
    onFailure();
    return;
  }
  onSuccess();
}

function getQaOverrideEntries(payload: QaUpdateSettingsPayload): QaOverrideEntry[] {
  if (!Array.isArray(payload.flags)) {
    return [];
  }
  return payload.flags.filter((entry) => isObject(entry) && isObject(entry.flag));
}

/**
 * Applies one panel force onto the settings copy.
 *
 * - `enabled: false` → flag OFF, campaign traffic 0.
 * - otherwise find the campaign, remove MEG/holdout blockers, turn flag ON,
 *   then either force everyone or whitelist one `userId`.
 *
 * Returns the feature key on success, or null if the flag/campaign was not found.
 */
function applyOneQaOverrideEntry(
  settings: Record<string, any>,
  payload: QaUpdateSettingsPayload,
  entry: QaOverrideEntry,
): string | null {
  if (!isObject(entry.flag)) {
    return null;
  }
  const feature = findFeature(settings, entry.flag);
  if (!feature || !feature.key) {
    return null;
  }

  // QA asked to turn the flag off.
  if (entry.flag.enabled === false) {
    feature.status = 'OFF';
    disableFeature(settings, feature);
    return feature.key;
  }

  const campaign = findCampaign(settings, feature, entry.variation);
  if (!campaign) {
    return null;
  }

  // Remove group/holdout blockers so the forced variation can win.
  detachCampaignFromMeg(settings, campaign.id);
  detachFeatureFromHoldouts(settings, feature.id);
  feature.status = 'ON';
  campaign.status = 'RUNNING';

  const userId = typeof payload.userId === 'string' && payload.userId.trim() ? payload.userId.trim() : '';
  if (userId) {
    // Force only for this user.
    enableForceForUser(settings, campaign, entry.variation, userId);
  } else {
    // Force for everyone.
    qualifyEveryone(campaign, entry.variation);
  }
  applyVariationVariables(campaign, entry.variation);
  setFeatureRuleVariationId(feature, campaign, entry.variation);
  return feature.key;
}

function rememberQaOverride(payload: QaUpdateSettingsPayload, featureKeys: string[]): void {
  // Clone so a later edit of the iframe message cannot change what we re-apply after reload.
  lastQaOverride = cloneObject(payload);
  rememberQaOverrideKeys(featureKeys);
  writeStoredQaOverride(lastQaOverride);
}

function rememberQaOverrideKeys(featureKeys: string[]): void {
  overriddenFeatureKeys.clear();
  for (const key of featureKeys) {
    if (key) {
      overriddenFeatureKeys.add(key);
    }
  }
}

/**
 * Writes the force payload to localStorage.
 * After reload, WingifyClient.setQaMode(true) reads it via getLastQaOverride and applies it again.
 */
function writeStoredQaOverride(payload: QaUpdateSettingsPayload | undefined): void {
  try {
    if (typeof localStorage === 'undefined' || !payload) {
      return;
    }
    localStorage.setItem(Constants.QA_SETTINGS_OVERRIDE_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Private mode or a full quota must not break the force.
  }
}

/** Reads a previously saved force payload, if any. */
function readStoredQaOverride(): QaUpdateSettingsPayload | undefined {
  try {
    if (typeof localStorage === 'undefined') {
      return undefined;
    }
    const raw = localStorage.getItem(Constants.QA_SETTINGS_OVERRIDE_STORAGE_KEY);
    if (!raw) {
      return undefined;
    }
    const parsed = JSON.parse(raw);
    return isObject(parsed) ? (parsed as QaUpdateSettingsPayload) : undefined;
  } catch {
    return undefined;
  }
}

/** Removes the saved force payload (reset / close / failed apply). */
function clearStoredQaOverride(): void {
  try {
    if (typeof localStorage === 'undefined') {
      return;
    }
    localStorage.removeItem(Constants.QA_SETTINGS_OVERRIDE_STORAGE_KEY);
  } catch {
    // Removing a stored force must not break close or reset.
  }
}

/**
 * Fires `wingify-qa-settings-updated` on the host page.
 * Optional: the SDK itself reloads after force, so the host does not have to listen.
 */
export function notifyQaHostSettingsUpdated(payload?: QaUpdateSettingsPayload): void {
  try {
    if (typeof window === 'undefined' || typeof CustomEvent === 'undefined') {
      return;
    }
    window.dispatchEvent(new CustomEvent(QA_SETTINGS_UPDATED_EVENT, { detail: payload }));
  } catch {
    // A missing window must not break the override.
  }
}

/** Find the feature on the settings copy by key, then by id. */
function findFeature(settings: Record<string, any>, flag: QaOverrideFlag): Record<string, any> | null {
  const features = Array.isArray(settings.features) ? settings.features : [];
  if (flag.key) {
    const byKey = features.find((feature: Record<string, any>) => feature && feature.key === flag.key);
    if (byKey) {
      return byKey;
    }
  }
  if (flag.id != null) {
    const byId = features.find((feature: Record<string, any>) => feature && feature.id === flag.id);
    if (byId) {
      return byId;
    }
  }
  return null;
}

/**
 * Finds the campaign to force: campaignId, then ruleKey, then variation id/name,
 * then the first campaign on the feature (when the panel only said enabled:true).
 */
function findCampaign(
  settings: Record<string, any>,
  feature: Record<string, any>,
  variation?: QaOverrideVariation,
): Record<string, any> | null {
  const campaigns = Array.isArray(settings.campaigns) ? settings.campaigns : [];
  const spec = variation || {};
  if (spec.campaignId != null) {
    const byId = campaigns.find((campaign: Record<string, any>) => campaign && campaign.id === spec.campaignId);
    if (byId) {
      return byId;
    }
  }
  if (spec.ruleKey) {
    const rules = Array.isArray(feature.rules) ? feature.rules : [];
    const rule = rules.find((entry: Record<string, any>) => entry && entry.ruleKey === spec.ruleKey);
    if (rule) {
      const byRule = campaigns.find((campaign: Record<string, any>) => campaign && campaign.id === rule.campaignId);
      if (byRule) {
        return byRule;
      }
    }
    const byCampaignRule = campaigns.find(
      (campaign: Record<string, any>) => campaign && campaign.ruleKey === spec.ruleKey,
    );
    if (byCampaignRule) {
      return byCampaignRule;
    }
  }
  if (spec.campaignId != null || spec.ruleKey) {
    return null;
  }
  const featureCampaigns = getFeatureCampaigns(campaigns, feature);
  if (spec.id != null || spec.name) {
    const byVariation = featureCampaigns.find((campaign) =>
      (Array.isArray(campaign.variations) ? campaign.variations : []).some(
        (variation: Record<string, any>) => variation && isTargetVariation(variation, spec),
      ),
    );
    if (byVariation) {
      return byVariation;
    }
  }
  // enabled:true without campaignId/ruleKey: first campaign by feature rule order.
  return featureCampaigns[0] || null;
}

/** Campaigns for this feature, in feature-rule order (used when the panel did not send campaignId). */
function getFeatureCampaigns(campaigns: Record<string, any>[], feature: Record<string, any>): Record<string, any>[] {
  const rules = Array.isArray(feature.rules) ? [...feature.rules] : [];
  rules.sort((left: Record<string, any>, right: Record<string, any>) => {
    const leftOrder = typeof left?.order === 'number' ? left.order : Number.POSITIVE_INFINITY;
    const rightOrder = typeof right?.order === 'number' ? right.order : Number.POSITIVE_INFINITY;
    return leftOrder - rightOrder;
  });
  const matched: Record<string, any>[] = [];
  const seen = new Set<unknown>();
  for (const rule of rules) {
    if (!rule?.campaignId || seen.has(rule.campaignId)) {
      continue;
    }
    const campaign = campaigns.find((entry: Record<string, any>) => entry && entry.id === rule.campaignId);
    if (campaign) {
      seen.add(rule.campaignId);
      matched.push(campaign);
    }
  }
  return matched;
}

/**
 * Flag OFF: every campaign on this feature gets 0% traffic and 0 variation weight,
 * so getFlag cannot enable it.
 */
function disableFeature(settings: Record<string, any>, feature: Record<string, any>): void {
  const campaignIds = new Set(
    (Array.isArray(feature.rules) ? feature.rules : [])
      .map((rule: Record<string, any>) => rule && rule.campaignId)
      .filter((id: unknown) => id != null),
  );
  for (const campaign of settings.campaigns || []) {
    if (!campaign || !campaignIds.has(campaign.id)) {
      continue;
    }
    campaign.percentTraffic = 0;
    for (const variation of campaign.variations || []) {
      if (variation) {
        variation.weight = 0;
      }
    }
  }
}

/**
 * Force for every user: 100% traffic, empty segments, chosen variation weight 100,
 * other variations 0. If the chosen variation is missing, the first variation gets 100.
 */
function qualifyEveryone(campaign: Record<string, any>, spec?: QaOverrideVariation): void {
  campaign.segments = {};
  campaign.percentTraffic = 100;
  const variations = Array.isArray(campaign.variations) ? campaign.variations : [];
  for (const variation of variations) {
    if (!variation) {
      continue;
    }
    variation.weight = isTargetVariation(variation, spec) ? 100 : 0;
    if (isRolloutOrPersonalize(campaign.type)) {
      variation.segments = {};
    }
  }
  if (!variations.some((variation: Record<string, any>) => variation && isTargetVariation(variation, spec))) {
    if (variations[0]) {
      variations[0].weight = 100;
    }
  }
}

/**
 * Force for one user only: turn on campaign whitelisting and put that user
 * (or hashed id for rollout/personalize) on the target variation.
 */
function enableForceForUser(
  settings: Record<string, any>,
  campaign: Record<string, any>,
  spec: QaOverrideVariation | undefined,
  userId: string,
): void {
  campaign.isForcedVariationEnabled = true;
  const hashedId = getUUID(userId, String(settings.accountId ?? ''));
  const forceList = { or: [{ user: isRolloutOrPersonalize(campaign.type) ? hashedId : userId }] };
  const variations = Array.isArray(campaign.variations) ? campaign.variations : [];

  if (campaign.type === CampaignTypeEnum.AB) {
    for (const variation of variations) {
      if (!variation) {
        continue;
      }
      variation.segments = isTargetVariation(variation, spec) ? forceList : {};
    }
    return;
  }

  const target =
    variations.find((variation: Record<string, any>) => variation && isTargetVariation(variation, spec)) ||
    variations[0];
  if (target) {
    target.whitelistedSegments = forceList;
  }
}

/**
 * If the panel sent variable values, write them onto the forced variation
 * so getFlag returns those values during the preview.
 */
function applyVariationVariables(campaign: Record<string, any>, spec?: QaOverrideVariation): void {
  if (!spec || !Array.isArray(spec.variables) || spec.variables.length === 0) {
    return;
  }
  const variations = Array.isArray(campaign.variations) ? campaign.variations : [];
  const target =
    variations.find((variation: Record<string, any>) => variation && isTargetVariation(variation, spec)) ||
    variations[0];
  if (!target) {
    return;
  }
  const existing = Array.isArray(target.variables) ? target.variables : [];
  target.variables = spec.variables.map((variable, index) => {
    const previous =
      existing.find((entry: Record<string, any>) => entry && entry.key === variable.key) || existing[index] || {};
    return {
      ...previous,
      key: variable.key,
      ...(variable.type != null ? { type: variable.type } : {}),
      value: variable.value,
    };
  });
}

/**
 * Personalize rules store `variationId` on the feature rule. Keep that in sync
 * with the forced variation so evaluation picks the same variation.
 */
function setFeatureRuleVariationId(
  feature: Record<string, any>,
  campaign: Record<string, any>,
  spec?: QaOverrideVariation,
): void {
  if (spec?.id == null || !Array.isArray(feature.rules)) {
    return;
  }
  for (const rule of feature.rules) {
    if (rule && rule.campaignId === campaign.id) {
      rule.variationId = spec.id;
    }
  }
}

/**
 * Take this campaign out of MEG groups on the settings copy.
 * Otherwise another campaign in the same group could still win and hide the force.
 */
function detachCampaignFromMeg(settings: Record<string, any>, campaignId: number): void {
  if (isObject(settings.campaignGroups)) {
    delete settings.campaignGroups[String(campaignId)];
  }
  if (!isObject(settings.groups)) {
    return;
  }
  for (const group of Object.values(settings.groups) as Array<Record<string, any>>) {
    if (!group || !Array.isArray(group.campaigns)) {
      continue;
    }
    group.campaigns = group.campaigns.filter((id: string | number) => Number(id) !== Number(campaignId));
  }
}

/**
 * Take this feature out of holdouts on the settings copy.
 * A holdout would disable the flag even after the panel forced it on.
 */
function detachFeatureFromHoldouts(settings: Record<string, any>, featureId: number): void {
  if (!Array.isArray(settings.holdouts)) {
    return;
  }
  for (const holdout of settings.holdouts) {
    if (!holdout) {
      continue;
    }
    if (holdout.isGlobal) {
      holdout.isGlobal = false;
    }
    if (Array.isArray(holdout.featureIds)) {
      holdout.featureIds = holdout.featureIds.filter((id: number) => id !== featureId);
    }
  }
}

/** True if this variation is the one the panel asked to force (id, else name/key). */
function isTargetVariation(variation: Record<string, any>, spec?: QaOverrideVariation): boolean {
  if (!spec) {
    return false;
  }
  if (spec.id != null) {
    return variation.id === spec.id;
  }
  if (spec.name) {
    return variation.name === spec.name || variation.key === spec.name;
  }
  return false;
}

function isRolloutOrPersonalize(type: string): boolean {
  return type === CampaignTypeEnum.ROLLOUT || type === CampaignTypeEnum.PERSONALIZE;
}
