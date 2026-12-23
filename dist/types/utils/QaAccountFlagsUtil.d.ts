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
import { SettingsModel } from '../models/settings/SettingsModel';
import { LogManager } from '../packages/logger';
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
  variables: Array<{
    key: string;
    type?: string;
  }>;
  metrics: Array<{
    id: number;
    type: string;
    identifier: string;
  }>;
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
  ruleKeys: Array<{
    featureKey: string;
    ruleKey: string;
    campaignId: number;
  }>;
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
/**
 * Builds the flag list from the current settings and sends it to the QA panel.
 *
 * This runs after the SDK starts, after settings are updated, after a flag is forced
 * from the QA panel, and when QA mode is turned on or off.
 * If QA mode is off, the saved list is cleared and nothing is sent.
 * If building or sending the list fails, the SDK continues normally.
 */
export declare function sendQaAccountFlags(
  logManager: LogManager,
  settings?: SettingsModel,
  originalSettings?: Record<string, any>,
): void;
/**
 * Sends the most recent flag list to the QA panel again.
 *
 * This is called when the QA panel has finished loading and can receive messages.
 * If no flag list has been built yet, nothing is sent.
 */
export declare function postCurrentQaAccountFlags(): void;
/**
 * Returns the most recent flag list.
 * Returns undefined if QA mode is off or if no list has been built yet.
 * The QA panel uses the environment value from this list.
 */
export declare function getQaAccountFlags(): QaAccountFlagsPayload | undefined;
/**
 * Builds the flag list for the QA panel from the current settings and the original server settings.
 *
 * The on or off status of each flag and campaign comes from the original server settings
 * when it is available. The current settings may already include changes forced from the QA panel.
 */
export declare function buildQaAccountFlags(
  settings: SettingsModel,
  originalSettings?: Record<string, any>,
): QaAccountFlagsPayload;
export {};
