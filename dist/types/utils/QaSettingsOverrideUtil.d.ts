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
export declare const QA_UPDATE_SETTINGS_TYPE = 'updateSettings';
export declare const QA_RESET_SETTINGS_TYPE = 'reset';
export declare const QA_SETTINGS_UPDATED_EVENT = 'wingify-qa-settings-updated';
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
  variables?: Array<{
    key: string;
    type?: string;
    value?: unknown;
  }>;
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
    clientStorage?: {
      key?: string;
    };
    browserConfig?: {
      clientStorage?: {
        key?: string;
      };
    };
  };
  isQaMode?: () => boolean;
  applyQaMutatedSettings: (settings: Record<string, any>) => void | boolean | Promise<void | boolean>;
  setQaMode?: (enabled: boolean) => void;
};
/**
 * Last force payload: memory first, then localStorage.
 * WingifyClient uses this on setQaMode(true) and on webhook/poll settings updates.
 */
export declare function getLastQaOverride(): QaUpdateSettingsPayload | undefined;
/**
 * True while this feature is forced. GetFlag uses this to skip writing the
 * preview decision into the user's real storage.
 */
export declare function isQaOverriddenFeature(featureKey: string): boolean;
/**
 * True when getFlag must ignore the stored decision for this feature.
 *
 * Two cases:
 * - Live force is on for this key, or
 * - One-shot skip after reset/close (`ignoreStoredDecisionKeys`).
 *
 * While the panel is open, GetFlag also skips storage because `isQaMode()` is true.
 */
export declare function shouldSkipQaStoredDecision(featureKey: string): boolean;
/**
 * After one getFlag, drop the one-shot skip for this feature.
 * Live force keys stay until the next force or until QA closes.
 */
export declare function consumeQaStoredDecisionSkip(featureKey: string): void;
/**
 * Wipes all force state, including the one-shot skip set.
 * Tests use this. Closing QA should call `deactivateQaSettingsOverride` instead,
 * so getFlag still ignores leftover QA storage once.
 */
export declare function clearQaSettingsOverride(): void;
/**
 * Panel closed or user hit Reset.
 *
 * Live force keys move into the one-shot skip set, then force memory and
 * localStorage are cleared. Next getFlag for those keys re-evaluates instead
 * of returning a QA-forced stored variation.
 */
export declare function deactivateQaSettingsOverride(): void;
/**
 * Apply failed (invalid schema or client returned false).
 * Forget the force so the next settings update does not keep retrying a bad payload.
 */
export declare function discardFailedQaOverride(): void;
/**
 * Builds a mutated copy of server settings that matches the panel force.
 *
 * Example: flag ON, everyone in one variation, holdout/MEG removed for that flag.
 * Returns null if nothing could be applied. Never throws.
 * On success, remembers the payload and the feature keys that were forced.
 */
export declare function applyQaSettingsOverride(
  apiSettings: Record<string, any> | undefined,
  payload: QaUpdateSettingsPayload | undefined,
): Record<string, any> | null;
/**
 * Handles a trusted iframe message: force flags (`updateSettings`) or reset.
 *
 * QaPanelUtil already checked origin and iframe source. This only runs while
 * qaMode is on. On success it reloads the page so the host app calls getFlag
 * again with the forced settings — the host does not need to listen for
 * `wingify-qa-settings-updated`.
 */
export declare function handleQaUpdateSettingsMessage(
  message: Record<string, any> | null | undefined,
  client?: QaOverrideClient | null,
): void;
/**
 * Fires `wingify-qa-settings-updated` on the host page.
 * Optional: the SDK itself reloads after force, so the host does not have to listen.
 */
export declare function notifyQaHostSettingsUpdated(payload?: QaUpdateSettingsPayload): void;
