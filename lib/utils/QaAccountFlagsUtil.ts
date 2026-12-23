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
 * Builds the list of flags that the QA panel shows.
 *
 * The list includes each flag and its rules, along with holdouts and
 * mutually exclusive groups (MEG). It is a simpler version of the settings,
 * arranged so the QA panel can display it.
 *
 * While QA mode is on, `sendQaAccountFlags` rebuilds this list from the current
 * settings whenever the settings change, and sends it to the QA panel as `accountFlags`.
 * When QA mode is off, the saved list is cleared.
 */
import { CampaignTypeEnum } from '../enums/CampaignTypeEnum';
import { QaEventEnum } from '../enums/QaEventEnum';
import { CampaignModel } from '../models/campaign/CampaignModel';
import { FeatureModel } from '../models/campaign/FeatureModel';
import { VariableModel } from '../models/campaign/VariableModel';
import { VariationModel } from '../models/campaign/VariationModel';
import { SettingsModel } from '../models/settings/SettingsModel';
import { LogManager } from '../packages/logger';
import { isObject } from './DataTypeUtil';
import { cloneObject } from './FunctionUtil';
import { postQaAssistantMessage } from './QaAssistantChannel';

type QaVariable = {
  key: string;
  type?: string;
  value?: unknown;
};

type QaVariation = {
  id: number;
  name: string;
  weight: number;
  variables: QaVariable[];
};

type QaRule = {
  order: number;
  stage: 'rollout' | 'experiment';
  type: string;
  ruleKey: string;
  campaignId: number;
  campaignKey: string;
  name: string;
  status?: string;
  traffic: number;
  hasSegments: boolean;
  segments: Record<string, unknown>;
  megGroupId: number | null;
  whitelistingEnabled: boolean;
  variations: QaVariation[];
};

type QaFlag = {
  id: number;
  key: string;
  name: string;
  status?: string;
  type: string;
  variables: Array<{ key: string; type?: string }>;
  metrics: Array<{ id: number; type: string; identifier: string }>;
  holdoutIds: number[];
  megGroupIds: number[];
  rules: QaRule[];
};

type QaHoldout = {
  id: number;
  name: string;
  traffic: number;
  isGlobal: boolean;
  featureIds: number[];
  hasSegments: boolean;
  segments: Record<string, unknown>;
};

type QaMegGroup = {
  id: number;
  name: string;
  campaignIds: number[];
  featureKeys: string[];
  ruleKeys: Array<{ featureKey: string; ruleKey: string; campaignId: number }>;
};

export type QaAccountFlagsPayload = {
  accountId: string | number;
  lastUpdatedOn?: number;
  /** The environment from the server settings, such as `Prod`. If it is missing, `Prod` is used. */
  env: string;
  sdkKey: string;
  flagCount: number;
  holdoutCount: number;
  megGroupCount: number;
  flags: QaFlag[];
  holdouts: QaHoldout[];
  megGroups: QaMegGroup[];
};

const DEFAULT_QA_ENV = 'Prod';

/** The most recent flag list built while QA mode was on. It is sent again when the QA panel finishes loading. */
let latestQaAccountFlags: QaAccountFlagsPayload | undefined;

/**
 * Builds the flag list from the current settings and sends it to the QA panel.
 *
 * This runs after the SDK starts, after settings are updated, after a flag is forced
 * from the QA panel, and when QA mode is turned on or off.
 * If QA mode is off, the saved list is cleared and nothing is sent.
 * If building or sending the list fails, the SDK continues normally.
 */
export function sendQaAccountFlags(
  logManager: LogManager,
  settings?: SettingsModel,
  originalSettings?: Record<string, any>,
): void {
  try {
    if (!logManager || !settings) {
      return;
    }
    // QA mode is off, so clear the saved flag list.
    if (!logManager.serviceContainer?.isQaMode()) {
      latestQaAccountFlags = undefined;
      return;
    }
    latestQaAccountFlags = buildQaAccountFlags(settings, originalSettings);
    postQaAccountFlags(latestQaAccountFlags);
  } catch {
    // If the flag list cannot be built or sent, startup and settings updates should still continue.
  }
}

/**
 * Sends the most recent flag list to the QA panel again.
 *
 * This is called when the QA panel has finished loading and can receive messages.
 * If no flag list has been built yet, nothing is sent.
 */
export function postCurrentQaAccountFlags(): void {
  try {
    const catalog = getQaAccountFlags();
    if (!catalog) {
      return;
    }
    postQaAccountFlags(catalog);
  } catch {
    // If the flag list cannot be sent, the QA panel should still open.
  }
}

/** Sends the flag list to the QA panel in an `accountFlags` message. */
function postQaAccountFlags(catalog: QaAccountFlagsPayload): void {
  postQaAssistantMessage({
    type: QaEventEnum.ACCOUNT_FLAGS,
    timestamp: Date.now(),
    data: catalog,
  });
}

/**
 * Returns the most recent flag list.
 * Returns undefined if QA mode is off or if no list has been built yet.
 * The QA panel uses the environment value from this list.
 */
export function getQaAccountFlags(): QaAccountFlagsPayload | undefined {
  return latestQaAccountFlags;
}

/**
 * Builds the flag list for the QA panel from the current settings and the original server settings.
 *
 * The on or off status of each flag and campaign comes from the original server settings
 * when it is available. The current settings may already include changes forced from the QA panel.
 */
export function buildQaAccountFlags(
  settings: SettingsModel,
  originalSettings: Record<string, any> = {},
): QaAccountFlagsPayload {
  const campaignGroups = settings.getCampaignGroups() || {};
  // Use the status from the original server settings, so the panel can show whether a flag was on or off before it was forced.
  const featureStatusById = mapById(originalSettings.features, 'status');
  const campaignStatusById = mapById(originalSettings.campaigns, 'status');

  const holdouts = (settings.getHoldouts() || []).map((holdout) => {
    const segments = cloneSegments(holdout.getSegments());
    return {
      id: holdout.getId(),
      name: holdout.getName(),
      traffic: holdout.getPercentTraffic(),
      isGlobal: holdout.getIsGlobal(),
      featureIds: holdout.getFeatureIds() || [],
      hasSegments: hasSegmentRules(segments),
      segments,
    };
  });

  const flags: QaFlag[] = (settings.getFeatures() || []).map((feature) => {
    const rules = buildFlagRules(feature, campaignGroups, campaignStatusById);
    const megGroupIds = uniqueNumbers(rules.map((rule) => rule.megGroupId).filter((id): id is number => id != null));
    const holdoutIds = holdouts
      .filter((holdout) => holdout.isGlobal || holdout.featureIds.includes(feature.getId()))
      .map((holdout) => holdout.id);

    return {
      id: feature.getId(),
      key: feature.getKey(),
      name: feature.getName(),
      ...(featureStatusById.has(feature.getId()) ? { status: featureStatusById.get(feature.getId()) } : {}),
      type: feature.getType(),
      variables: uniqueVariables(rules),
      metrics: (feature.getMetrics() || []).map((metric) => ({
        id: metric.getId(),
        type: metric.getType(),
        identifier: metric.getIdentifier(),
      })),
      holdoutIds,
      megGroupIds,
      rules,
    };
  });

  const megGroups = buildMegGroups(settings, flags);
  const payload: QaAccountFlagsPayload = {
    accountId: settings.getAccountId(),
    env: resolveQaEnv(originalSettings),
    sdkKey: originalSettings.sdkKey,
    flagCount: flags.length,
    holdoutCount: holdouts.length,
    megGroupCount: megGroups.length,
    flags,
    holdouts,
    megGroups,
  };

  if (originalSettings.lastUpdatedOn != null) {
    payload.lastUpdatedOn = originalSettings.lastUpdatedOn;
  }

  return payload;
}

/** Returns the environment from the server settings, or `Prod` if it is missing or empty. */
function resolveQaEnv(originalSettings: Record<string, any>): string {
  const env = originalSettings?.env;
  if (typeof env === 'string' && env.trim()) {
    return env.trim();
  }
  return DEFAULT_QA_ENV;
}

/**
 * Builds one entry for each rule linked to a flag.
 *
 * Each entry says whether the rule is a rollout or an experiment, and includes
 * its traffic, targeting rules, mutually exclusive group, and the variations
 * that can be forced from the QA panel.
 */
function buildFlagRules(
  feature: FeatureModel,
  campaignGroups: Record<string, number>,
  campaignStatusById: Map<number, string>,
): QaRule[] {
  return (feature.getRulesLinkedCampaign() || []).map((campaign, index) => {
    const type = campaign.getType();
    const campaignId = campaign.getId();
    const segments = cloneSegments(getRuleSegments(campaign, type));
    const megGroupId = getMegGroupId(campaignGroups, campaignId);

    return {
      order: index + 1,
      stage: type === CampaignTypeEnum.ROLLOUT ? 'rollout' : 'experiment',
      type,
      ruleKey: campaign.getRuleKey(),
      campaignId,
      campaignKey: campaign.getKey(),
      name: campaign.getName(),
      ...(campaignStatusById.has(campaignId) ? { status: campaignStatusById.get(campaignId) } : {}),
      traffic: getRuleTraffic(campaign, type),
      hasSegments: hasSegmentRules(segments),
      segments,
      megGroupId,
      whitelistingEnabled: !!campaign.getIsForcedVariationEnabled(),
      variations: (campaign.getVariations() || []).map(mapVariation),
    };
  });
}

/**
 * Builds the list of mutually exclusive groups.
 *
 * Each group includes the flags and rules that belong to it,
 * so the QA panel can show which flags are in the same group.
 */
function buildMegGroups(settings: SettingsModel, flags: QaFlag[]): QaMegGroup[] {
  const groups = settings.getGroups() || {};
  const campaignToRule: Array<{ featureKey: string; ruleKey: string; campaignId: number }> = [];
  flags.forEach((flag) => {
    flag.rules.forEach((rule) => {
      campaignToRule.push({
        featureKey: flag.key,
        ruleKey: rule.ruleKey,
        campaignId: rule.campaignId,
      });
    });
  });

  return Object.keys(groups).map((groupId) => {
    const group = groups[groupId] || {};
    const campaignIds = (group.campaigns || []).map((id: string | number) => Number(id));
    const ruleKeys = campaignIds
      .map((campaignId) => campaignToRule.find((entry) => entry.campaignId === campaignId))
      .filter(Boolean) as Array<{ featureKey: string; ruleKey: string; campaignId: number }>;

    return {
      id: Number(groupId),
      name: group.name,
      campaignIds,
      featureKeys: uniqueStrings(ruleKeys.map((entry) => entry.featureKey)),
      ruleKeys,
    };
  });
}

/**
 * Returns the traffic percentage for a rule.
 *
 * For rollout and personalize rules, this is the weight of the first variation.
 * For experiments, this is the traffic set on the campaign.
 */
function getRuleTraffic(campaign: CampaignModel, type: string): number {
  if (type === CampaignTypeEnum.ROLLOUT || type === CampaignTypeEnum.PERSONALIZE) {
    const weight = campaign.getVariations()?.[0]?.getWeight();
    if (weight != null) {
      return weight;
    }
  }
  return campaign.getTraffic();
}

/**
 * Returns the targeting rules used when this rule is evaluated.
 *
 * Rollout and personalize rules use the targeting rules of the first variation.
 * If those are missing, the campaign's targeting rules are used.
 * Experiments use the campaign's targeting rules.
 */
function getRuleSegments(campaign: CampaignModel, type: string): Record<string, unknown> {
  if (type === CampaignTypeEnum.ROLLOUT || type === CampaignTypeEnum.PERSONALIZE) {
    return campaign.getVariations()?.[0]?.getSegments() || campaign.getSegments() || {};
  }
  return campaign.getSegments() || {};
}

/** Returns the mutually exclusive group that contains this campaign, or null if it is not in a group. */
function getMegGroupId(campaignGroups: Record<string, number>, campaignId: number): number | null {
  const groupId = campaignGroups[String(campaignId)];
  return groupId == null ? null : groupId;
}

/** Converts a variation into the details the QA panel shows, including its variables. */
function mapVariation(variation: VariationModel): QaVariation {
  return {
    id: variation.getId(),
    name: variation.getKey(),
    weight: variation.getWeight(),
    variables: (variation.getVariables() || [])
      .map((variable) => mapVariable(variable))
      .filter(Boolean) as QaVariable[],
  };
}

/** Converts a variable into its key, type, and value for the QA panel. */
function mapVariable(variable: VariableModel | Record<string, any>): QaVariable | null {
  if (!variable) {
    return null;
  }
  if (typeof (variable as VariableModel).getKey === 'function') {
    const model = variable as VariableModel;
    return {
      key: model.getKey(),
      type: model.getType(),
      value: model.getValue(),
    };
  }
  const plain = variable as Record<string, any>;
  return {
    key: plain.key ?? plain.k,
    type: plain.type,
    value: plain.value ?? plain.val,
  };
}

/** Collects the variables from all variations of a flag's rules, and includes each variable key only once. */
function uniqueVariables(rules: QaRule[]): Array<{ key: string; type?: string }> {
  const byKey = new Map<string, { key: string; type?: string }>();
  rules.forEach((rule) => {
    rule.variations.forEach((variation) => {
      variation.variables.forEach((variable) => {
        if (variable?.key && !byKey.has(variable.key)) {
          byKey.set(variable.key, { key: variable.key, type: variable.type });
        }
      });
    });
  });
  return Array.from(byKey.values());
}

/** Builds a lookup from each item's id to the value of the given field, such as its status. */
function mapById(items: Array<Record<string, any>> | undefined, field: string): Map<number, string> {
  const map = new Map<number, string>();
  (items || []).forEach((item) => {
    if (item?.id != null && item[field] != null) {
      map.set(item.id, item[field]);
    }
  });
  return map;
}

/** Returns a copy of the targeting rules, or an empty object if there are none. */
function cloneSegments(segments: Record<string, unknown> | undefined): Record<string, unknown> {
  return cloneObject(segments) || {};
}

/** Returns true if there is at least one targeting rule. */
function hasSegmentRules(segments: Record<string, unknown>): boolean {
  return isObject(segments) && Object.keys(segments).length > 0;
}

/** Returns the numbers with duplicate values removed. */
function uniqueNumbers(values: number[]): number[] {
  return Array.from(new Set(values));
}

/** Returns the text values with duplicates removed. */
function uniqueStrings(values: string[]): string[] {
  return Array.from(new Set(values));
}
