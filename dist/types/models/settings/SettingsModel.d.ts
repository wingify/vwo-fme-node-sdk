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
import { CampaignModel } from '../campaign/CampaignModel';
import { FeatureModel } from '../campaign/FeatureModel';
import { HoldoutModel } from '../campaign/HoldoutModel';
export declare class SettingsModel {
  private sK?;
  private sdkKey;
  private f?;
  private features;
  private c?;
  private campaigns;
  private campaignGroups?;
  private cG?;
  private groups?;
  private g?;
  private a?;
  private accountId;
  private v?;
  private version;
  private collectionPrefix?;
  private pollInterval?;
  private usageStatsAccountId?;
  private isWebConnectivityEnabled?;
  private holdouts?;
  private devMode?;
  private isMAU?;
  private troubleshootingConfiguration?;
  private retiredFlagKeys?;
  constructor(settings: SettingsModel);
  getFeatures(): Array<FeatureModel>;
  getCampaigns(): Array<CampaignModel>;
  getSdkkey(): string;
  getAccountId(): string;
  getVersion(): number;
  getCollectionPrefix(): string;
  getCampaignGroups(): Record<string, number>;
  getGroups(): Record<string, any>;
  setPollInterval(value: number): void;
  getPollInterval(): number;
  getUsageStatsAccountId(): number;
  getIsWebConnectivityEnabled(): boolean;
  getHoldouts(): Array<HoldoutModel>;
  getDevMode(): boolean;
  getIsTrackingUsageEnabled(): boolean;
  /**
   * Gets the troubleshooting configuration from settings.
   *
   * @returns {object | undefined} The troubleshooting config object or undefined if not present
   */
  getTroubleshootingConfig():
    | {
        isEnabled?: boolean | null;
        enabledAt?: number | string | null;
        userIds?: string[] | null;
      }
    | undefined;
  /**
   * Checks if troubleshooting mode is enabled in settings.
   * The server turns the mode on with isEnabled. enabledAt records when that happened
   * and does not expire the mode. userIds only filters who is uploaded.
   *
   * @returns {boolean} True when isEnabled is strictly true
   */
  isTroubleshootingEnabled(): boolean;
  /**
   * Gets the retired flags mapping containing flag keys and their associated events.
   * Returns an empty object if no retired flags are configured.
   *
   * @returns {Record<string, Array<string>>} Map of retired flag key to associated event names
   */
  getRetiredFlagKeys(): Record<string, Array<string>>;
  /**
   * Gets all retired flag key names from the retired flags mapping.
   *
   * @returns {Array<string>} Array of retired flag key names
   */
  getRetiredFlagKeyNames(): Array<string>;
  /**
   * Gets all event names from retired flags, flattened into a single array.
   * Useful for quickly checking if an event belongs to any retired flag.
   *
   * @returns {Array<string>} Array of all event names from retired flags (may contain duplicates)
   */
  getRetiredEventNames(): Array<string>;
}
