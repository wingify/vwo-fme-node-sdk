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
import { isArray, isObject } from '../../utils/DataTypeUtil';

export class SettingsModel {
  private sK?: string;
  private sdkKey: string;

  private f?: Array<FeatureModel> = [];
  private features: Array<FeatureModel> = [];

  private c?: Array<CampaignModel> = [];
  private campaigns: Array<CampaignModel> = [];

  private campaignGroups?: Record<string, number> = {};
  private cG?: Record<string, number> = {};

  private groups?: Record<string, any> = {};
  private g?: Record<string, any> = {};

  private a?: string;
  private accountId: string;

  private v?: number;
  private version: number;
  private collectionPrefix?: string;
  private pollInterval?: number;
  private usageStatsAccountId?: number;
  private isWebConnectivityEnabled?: boolean;
  private holdouts?: Array<HoldoutModel> = [];
  private devMode?: boolean;
  private isMAU?: boolean;
  private troubleshootingConfiguration?: {
    isEnabled?: boolean | null;
    enabledAt?: number | string | null;
    userIds?: string[] | null;
  };
  private retiredFlagKeys?: Record<string, Array<string>> = {};

  constructor(settings: SettingsModel) {
    this.sdkKey = settings.sK || settings.sdkKey;
    this.accountId = settings.a || settings.accountId;
    this.version = settings.v || settings.version;
    this.collectionPrefix = settings.collectionPrefix;
    this.usageStatsAccountId = settings.usageStatsAccountId;
    // devMode is an optional parameter, so we need to check if it is defined
    if (settings.devMode) {
      this.devMode = settings.devMode;
    }
    if (
      (settings.f && settings.f.constructor !== {}.constructor) ||
      (settings.features && settings.features.constructor !== {}.constructor)
    ) {
      const featureList: Array<FeatureModel> = settings.f || settings.features;
      featureList.forEach((feature) => {
        this.features.push(new FeatureModel().modelFromDictionary(feature));
      });
    }

    if (
      (settings.c && settings.c.constructor !== {}.constructor) ||
      (settings.campaigns && settings.campaigns.constructor !== {}.constructor)
    ) {
      const campaignList: Array<CampaignModel> = settings.c || settings.campaigns;
      campaignList.forEach((campaign) => {
        this.campaigns.push(new CampaignModel().modelFromDictionary(campaign));
      });
    }

    if (settings.cG || settings.campaignGroups) {
      this.campaignGroups = settings.cG || settings.campaignGroups;
    }

    if (settings.g || settings.groups) {
      this.groups = settings.g || settings.groups;
    }

    if (settings.pollInterval) {
      this.pollInterval = settings.pollInterval;
    }

    if (settings.isWebConnectivityEnabled) {
      this.isWebConnectivityEnabled = settings.isWebConnectivityEnabled;
    }

    if (settings.isMAU !== undefined) {
      this.isMAU = settings.isMAU;
    }

    if (Array.isArray((settings as any).holdouts)) {
      const holdoutsArray: Array<HoldoutModel> = (settings as any).holdouts as Array<HoldoutModel>;
      holdoutsArray.forEach((holdout) => {
        this.holdouts.push(new HoldoutModel().modelFromDictionary(holdout));
      });
    }

    // Parse troubleshooting configuration if present in settings
    if ((settings as any).troubleshooting) {
      this.troubleshootingConfiguration = (settings as any).troubleshooting;
    }

    // Initialize retired flags mapping when settings provide an object map (flag key → event names)
    if (isObject((settings as any).retiredFlagKeys)) {
      this.retiredFlagKeys = (settings as any).retiredFlagKeys as Record<string, Array<string>>;
    }

    return this;
  }
  getFeatures(): Array<FeatureModel> {
    return this.features;
  }

  getCampaigns(): Array<CampaignModel> {
    return this.campaigns;
  }

  getSdkkey(): string {
    return this.sdkKey;
  }

  getAccountId(): string {
    return this.accountId;
  }

  getVersion(): number {
    return this.version;
  }

  getCollectionPrefix(): string {
    return this.collectionPrefix;
  }

  getCampaignGroups(): Record<string, number> {
    return this.campaignGroups;
  }

  getGroups(): Record<string, any> {
    return this.groups;
  }

  setPollInterval(value: number): void {
    this.pollInterval = value;
  }

  getPollInterval(): number {
    return this.pollInterval;
  }

  getUsageStatsAccountId(): number {
    return this.usageStatsAccountId;
  }

  getIsWebConnectivityEnabled(): boolean {
    return this.isWebConnectivityEnabled;
  }

  getHoldouts(): Array<HoldoutModel> {
    return Array.isArray(this.holdouts) ? this.holdouts : [];
  }

  getDevMode(): boolean {
    return this.devMode === true;
  }

  getIsTrackingUsageEnabled(): boolean {
    return this.isMAU === true;
  }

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
    | undefined {
    return this.troubleshootingConfiguration;
  }

  /**
   * Checks if troubleshooting mode is enabled in settings.
   * The server turns the mode on with isEnabled. enabledAt records when that happened
   * and does not expire the mode. userIds only filters who is uploaded.
   *
   * @returns {boolean} True when isEnabled is strictly true
   */
  isTroubleshootingEnabled(): boolean {
    return this.troubleshootingConfiguration?.isEnabled === true;
  }

  /**
   * Gets the retired flags mapping containing flag keys and their associated events.
   * Returns an empty object if no retired flags are configured.
   *
   * @returns {Record<string, Array<string>>} Map of retired flag key to associated event names
   */
  getRetiredFlagKeys(): Record<string, Array<string>> {
    return isObject(this.retiredFlagKeys) ? this.retiredFlagKeys : {};
  }

  /**
   * Gets all retired flag key names from the retired flags mapping.
   *
   * @returns {Array<string>} Array of retired flag key names
   */
  getRetiredFlagKeyNames(): Array<string> {
    const retiredFlagKeysMapping = this.getRetiredFlagKeys();

    // Every key in the map represents an intentionally retired flag
    return Object.keys(retiredFlagKeysMapping);
  }

  /**
   * Gets all event names from retired flags, flattened into a single array.
   * Useful for quickly checking if an event belongs to any retired flag.
   *
   * @returns {Array<string>} Array of all event names from retired flags (may contain duplicates)
   */
  getRetiredEventNames(): Array<string> {
    const retiredFlagKeysMapping = this.getRetiredFlagKeys();
    const allEventNames: Array<string> = [];

    // Collect events from each flag; skip non-array values so bad settings cannot crash APIs
    Object.values(retiredFlagKeysMapping).forEach((eventNamesList) => {
      if (isArray(eventNamesList)) {
        allEventNames.push(...eventNamesList);
      }
    });

    return allEventNames;
  }
}
