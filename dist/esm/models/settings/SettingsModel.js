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
import { CampaignModel } from '../campaign/CampaignModel.js';
import { FeatureModel } from '../campaign/FeatureModel.js';
import { HoldoutModel } from '../campaign/HoldoutModel.js';
import { isArray, isObject } from '../../utils/DataTypeUtil.js';
export class SettingsModel {
    constructor(settings) {
        this.f = [];
        this.features = [];
        this.c = [];
        this.campaigns = [];
        this.campaignGroups = {};
        this.cG = {};
        this.groups = {};
        this.g = {};
        this.holdouts = [];
        this.retiredFlagKeys = {};
        this.sdkKey = settings.sK || settings.sdkKey;
        this.accountId = settings.a || settings.accountId;
        this.version = settings.v || settings.version;
        this.collectionPrefix = settings.collectionPrefix;
        this.usageStatsAccountId = settings.usageStatsAccountId;
        // devMode is an optional parameter, so we need to check if it is defined
        if (settings.devMode) {
            this.devMode = settings.devMode;
        }
        if ((settings.f && settings.f.constructor !== {}.constructor) ||
            (settings.features && settings.features.constructor !== {}.constructor)) {
            const featureList = settings.f || settings.features;
            featureList.forEach((feature) => {
                this.features.push(new FeatureModel().modelFromDictionary(feature));
            });
        }
        if ((settings.c && settings.c.constructor !== {}.constructor) ||
            (settings.campaigns && settings.campaigns.constructor !== {}.constructor)) {
            const campaignList = settings.c || settings.campaigns;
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
        if (Array.isArray(settings.holdouts)) {
            const holdoutsArray = settings.holdouts;
            holdoutsArray.forEach((holdout) => {
                this.holdouts.push(new HoldoutModel().modelFromDictionary(holdout));
            });
        }
        // Parse troubleshooting configuration if present in settings
        if (settings.troubleshooting) {
            this.troubleshootingConfiguration = settings.troubleshooting;
        }
        // Initialize retired flags mapping when settings provide an object map (flag key → event names)
        if (isObject(settings.retiredFlagKeys)) {
            this.retiredFlagKeys = settings.retiredFlagKeys;
        }
        return this;
    }
    getFeatures() {
        return this.features;
    }
    getCampaigns() {
        return this.campaigns;
    }
    getSdkkey() {
        return this.sdkKey;
    }
    getAccountId() {
        return this.accountId;
    }
    getVersion() {
        return this.version;
    }
    getCollectionPrefix() {
        return this.collectionPrefix;
    }
    getCampaignGroups() {
        return this.campaignGroups;
    }
    getGroups() {
        return this.groups;
    }
    setPollInterval(value) {
        this.pollInterval = value;
    }
    getPollInterval() {
        return this.pollInterval;
    }
    getUsageStatsAccountId() {
        return this.usageStatsAccountId;
    }
    getIsWebConnectivityEnabled() {
        return this.isWebConnectivityEnabled;
    }
    getHoldouts() {
        return Array.isArray(this.holdouts) ? this.holdouts : [];
    }
    getDevMode() {
        return this.devMode === true;
    }
    getIsTrackingUsageEnabled() {
        return this.isMAU === true;
    }
    /**
     * Gets the troubleshooting configuration from settings.
     *
     * @returns {object | undefined} The troubleshooting config object or undefined if not present
     */
    getTroubleshootingConfig() {
        return this.troubleshootingConfiguration;
    }
    /**
     * Checks if troubleshooting mode is enabled in settings.
     * The server turns the mode on with isEnabled. enabledAt records when that happened
     * and does not expire the mode. userIds only filters who is uploaded.
     *
     * @returns {boolean} True when isEnabled is strictly true
     */
    isTroubleshootingEnabled() {
        return this.troubleshootingConfiguration?.isEnabled === true;
    }
    /**
     * Gets the retired flags mapping containing flag keys and their associated events.
     * Returns an empty object if no retired flags are configured.
     *
     * @returns {Record<string, Array<string>>} Map of retired flag key to associated event names
     */
    getRetiredFlagKeys() {
        return isObject(this.retiredFlagKeys) ? this.retiredFlagKeys : {};
    }
    /**
     * Gets all retired flag key names from the retired flags mapping.
     *
     * @returns {Array<string>} Array of retired flag key names
     */
    getRetiredFlagKeyNames() {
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
    getRetiredEventNames() {
        const retiredFlagKeysMapping = this.getRetiredFlagKeys();
        const allEventNames = [];
        // Collect events from each flag; skip non-array values so bad settings cannot crash APIs
        Object.values(retiredFlagKeysMapping).forEach((eventNamesList) => {
            if (isArray(eventNamesList)) {
                allEventNames.push(...eventNamesList);
            }
        });
        return allEventNames;
    }
}
//# sourceMappingURL=SettingsModel.js.map