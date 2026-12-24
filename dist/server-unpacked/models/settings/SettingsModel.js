"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsModel = void 0;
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
var CampaignModel_1 = require("../campaign/CampaignModel");
var FeatureModel_1 = require("../campaign/FeatureModel");
var HoldoutModel_1 = require("../campaign/HoldoutModel");
var DataTypeUtil_1 = require("../../utils/DataTypeUtil");
var SettingsModel = /** @class */ (function () {
    function SettingsModel(settings) {
        var _this = this;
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
            var featureList = settings.f || settings.features;
            featureList.forEach(function (feature) {
                _this.features.push(new FeatureModel_1.FeatureModel().modelFromDictionary(feature));
            });
        }
        if ((settings.c && settings.c.constructor !== {}.constructor) ||
            (settings.campaigns && settings.campaigns.constructor !== {}.constructor)) {
            var campaignList = settings.c || settings.campaigns;
            campaignList.forEach(function (campaign) {
                _this.campaigns.push(new CampaignModel_1.CampaignModel().modelFromDictionary(campaign));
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
            var holdoutsArray = settings.holdouts;
            holdoutsArray.forEach(function (holdout) {
                _this.holdouts.push(new HoldoutModel_1.HoldoutModel().modelFromDictionary(holdout));
            });
        }
        // Parse troubleshooting configuration if present in settings
        if (settings.troubleshooting) {
            this.troubleshootingConfiguration = settings.troubleshooting;
        }
        // Initialize retired flags mapping when settings provide an object map (flag key → event names)
        if ((0, DataTypeUtil_1.isObject)(settings.retiredFlagKeys)) {
            this.retiredFlagKeys = settings.retiredFlagKeys;
        }
        return this;
    }
    SettingsModel.prototype.getFeatures = function () {
        return this.features;
    };
    SettingsModel.prototype.getCampaigns = function () {
        return this.campaigns;
    };
    SettingsModel.prototype.getSdkkey = function () {
        return this.sdkKey;
    };
    SettingsModel.prototype.getAccountId = function () {
        return this.accountId;
    };
    SettingsModel.prototype.getVersion = function () {
        return this.version;
    };
    SettingsModel.prototype.getCollectionPrefix = function () {
        return this.collectionPrefix;
    };
    SettingsModel.prototype.getCampaignGroups = function () {
        return this.campaignGroups;
    };
    SettingsModel.prototype.getGroups = function () {
        return this.groups;
    };
    SettingsModel.prototype.setPollInterval = function (value) {
        this.pollInterval = value;
    };
    SettingsModel.prototype.getPollInterval = function () {
        return this.pollInterval;
    };
    SettingsModel.prototype.getUsageStatsAccountId = function () {
        return this.usageStatsAccountId;
    };
    SettingsModel.prototype.getIsWebConnectivityEnabled = function () {
        return this.isWebConnectivityEnabled;
    };
    SettingsModel.prototype.getHoldouts = function () {
        return Array.isArray(this.holdouts) ? this.holdouts : [];
    };
    SettingsModel.prototype.getDevMode = function () {
        return this.devMode === true;
    };
    SettingsModel.prototype.getIsTrackingUsageEnabled = function () {
        return this.isMAU === true;
    };
    /**
     * Gets the troubleshooting configuration from settings.
     *
     * @returns {object | undefined} The troubleshooting config object or undefined if not present
     */
    SettingsModel.prototype.getTroubleshootingConfig = function () {
        return this.troubleshootingConfiguration;
    };
    /**
     * Checks if troubleshooting mode is enabled in settings.
     * The server turns the mode on with isEnabled. enabledAt records when that happened
     * and does not expire the mode. userIds only filters who is uploaded.
     *
     * @returns {boolean} True when isEnabled is strictly true
     */
    SettingsModel.prototype.isTroubleshootingEnabled = function () {
        var _a;
        return ((_a = this.troubleshootingConfiguration) === null || _a === void 0 ? void 0 : _a.isEnabled) === true;
    };
    /**
     * Gets the retired flags mapping containing flag keys and their associated events.
     * Returns an empty object if no retired flags are configured.
     *
     * @returns {Record<string, Array<string>>} Map of retired flag key to associated event names
     */
    SettingsModel.prototype.getRetiredFlagKeys = function () {
        return (0, DataTypeUtil_1.isObject)(this.retiredFlagKeys) ? this.retiredFlagKeys : {};
    };
    /**
     * Gets all retired flag key names from the retired flags mapping.
     *
     * @returns {Array<string>} Array of retired flag key names
     */
    SettingsModel.prototype.getRetiredFlagKeyNames = function () {
        var retiredFlagKeysMapping = this.getRetiredFlagKeys();
        // Every key in the map represents an intentionally retired flag
        return Object.keys(retiredFlagKeysMapping);
    };
    /**
     * Gets all event names from retired flags, flattened into a single array.
     * Useful for quickly checking if an event belongs to any retired flag.
     *
     * @returns {Array<string>} Array of all event names from retired flags (may contain duplicates)
     */
    SettingsModel.prototype.getRetiredEventNames = function () {
        var retiredFlagKeysMapping = this.getRetiredFlagKeys();
        var allEventNames = [];
        // Collect events from each flag; skip non-array values so bad settings cannot crash APIs
        Object.values(retiredFlagKeysMapping).forEach(function (eventNamesList) {
            if ((0, DataTypeUtil_1.isArray)(eventNamesList)) {
                allEventNames.push.apply(allEventNames, eventNamesList);
            }
        });
        return allEventNames;
    };
    return SettingsModel;
}());
exports.SettingsModel = SettingsModel;
//# sourceMappingURL=SettingsModel.js.map