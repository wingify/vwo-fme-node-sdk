"use strict";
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
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendQaAccountFlags = sendQaAccountFlags;
exports.postCurrentQaAccountFlags = postCurrentQaAccountFlags;
exports.getQaAccountFlags = getQaAccountFlags;
exports.buildQaAccountFlags = buildQaAccountFlags;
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
var CampaignTypeEnum_1 = require("../enums/CampaignTypeEnum");
var QaEventEnum_1 = require("../enums/QaEventEnum");
var DataTypeUtil_1 = require("./DataTypeUtil");
var FunctionUtil_1 = require("./FunctionUtil");
var QaAssistantChannel_1 = require("./QaAssistantChannel");
var DEFAULT_QA_ENV = 'Prod';
/** The most recent flag list built while QA mode was on. It is sent again when the QA panel finishes loading. */
var latestQaAccountFlags;
/**
 * Builds the flag list from the current settings and sends it to the QA panel.
 *
 * This runs after the SDK starts, after settings are updated, after a flag is forced
 * from the QA panel, and when QA mode is turned on or off.
 * If QA mode is off, the saved list is cleared and nothing is sent.
 * If building or sending the list fails, the SDK continues normally.
 */
function sendQaAccountFlags(logManager, settings, originalSettings) {
    var _a;
    try {
        if (!logManager || !settings) {
            return;
        }
        // QA mode is off, so clear the saved flag list.
        if (!((_a = logManager.serviceContainer) === null || _a === void 0 ? void 0 : _a.isQaMode())) {
            latestQaAccountFlags = undefined;
            return;
        }
        latestQaAccountFlags = buildQaAccountFlags(settings, originalSettings);
        postQaAccountFlags(latestQaAccountFlags);
    }
    catch (_b) {
        // If the flag list cannot be built or sent, startup and settings updates should still continue.
    }
}
/**
 * Sends the most recent flag list to the QA panel again.
 *
 * This is called when the QA panel has finished loading and can receive messages.
 * If no flag list has been built yet, nothing is sent.
 */
function postCurrentQaAccountFlags() {
    try {
        var catalog = getQaAccountFlags();
        if (!catalog) {
            return;
        }
        postQaAccountFlags(catalog);
    }
    catch (_a) {
        // If the flag list cannot be sent, the QA panel should still open.
    }
}
/** Sends the flag list to the QA panel in an `accountFlags` message. */
function postQaAccountFlags(catalog) {
    (0, QaAssistantChannel_1.postQaAssistantMessage)({
        type: QaEventEnum_1.QaEventEnum.ACCOUNT_FLAGS,
        timestamp: Date.now(),
        data: catalog,
    });
}
/**
 * Returns the most recent flag list.
 * Returns undefined if QA mode is off or if no list has been built yet.
 * The QA panel uses the environment value from this list.
 */
function getQaAccountFlags() {
    return latestQaAccountFlags;
}
/**
 * Builds the flag list for the QA panel from the current settings and the original server settings.
 *
 * The on or off status of each flag and campaign comes from the original server settings
 * when it is available. The current settings may already include changes forced from the QA panel.
 */
function buildQaAccountFlags(settings, originalSettings) {
    if (originalSettings === void 0) { originalSettings = {}; }
    var campaignGroups = settings.getCampaignGroups() || {};
    // Use the status from the original server settings, so the panel can show whether a flag was on or off before it was forced.
    var featureStatusById = mapById(originalSettings.features, 'status');
    var campaignStatusById = mapById(originalSettings.campaigns, 'status');
    var holdouts = (settings.getHoldouts() || []).map(function (holdout) {
        var segments = cloneSegments(holdout.getSegments());
        return {
            id: holdout.getId(),
            name: holdout.getName(),
            traffic: holdout.getPercentTraffic(),
            isGlobal: holdout.getIsGlobal(),
            featureIds: holdout.getFeatureIds() || [],
            hasSegments: hasSegmentRules(segments),
            segments: segments,
        };
    });
    var flags = (settings.getFeatures() || []).map(function (feature) {
        var rules = buildFlagRules(feature, campaignGroups, campaignStatusById);
        var megGroupIds = uniqueNumbers(rules.map(function (rule) { return rule.megGroupId; }).filter(function (id) { return id != null; }));
        var holdoutIds = holdouts
            .filter(function (holdout) { return holdout.isGlobal || holdout.featureIds.includes(feature.getId()); })
            .map(function (holdout) { return holdout.id; });
        return __assign(__assign({ id: feature.getId(), key: feature.getKey(), name: feature.getName() }, (featureStatusById.has(feature.getId()) ? { status: featureStatusById.get(feature.getId()) } : {})), { type: feature.getType(), variables: uniqueVariables(rules), metrics: (feature.getMetrics() || []).map(function (metric) { return ({
                id: metric.getId(),
                type: metric.getType(),
                identifier: metric.getIdentifier(),
            }); }), holdoutIds: holdoutIds, megGroupIds: megGroupIds, rules: rules });
    });
    var megGroups = buildMegGroups(settings, flags);
    var payload = {
        accountId: settings.getAccountId(),
        env: resolveQaEnv(originalSettings),
        sdkKey: originalSettings.sdkKey,
        flagCount: flags.length,
        holdoutCount: holdouts.length,
        megGroupCount: megGroups.length,
        flags: flags,
        holdouts: holdouts,
        megGroups: megGroups,
    };
    if (originalSettings.lastUpdatedOn != null) {
        payload.lastUpdatedOn = originalSettings.lastUpdatedOn;
    }
    return payload;
}
/** Returns the environment from the server settings, or `Prod` if it is missing or empty. */
function resolveQaEnv(originalSettings) {
    var env = originalSettings === null || originalSettings === void 0 ? void 0 : originalSettings.env;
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
function buildFlagRules(feature, campaignGroups, campaignStatusById) {
    return (feature.getRulesLinkedCampaign() || []).map(function (campaign, index) {
        var type = campaign.getType();
        var campaignId = campaign.getId();
        var segments = cloneSegments(getRuleSegments(campaign, type));
        var megGroupId = getMegGroupId(campaignGroups, campaignId);
        return __assign(__assign({ order: index + 1, stage: type === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT ? 'rollout' : 'experiment', type: type, ruleKey: campaign.getRuleKey(), campaignId: campaignId, campaignKey: campaign.getKey(), name: campaign.getName() }, (campaignStatusById.has(campaignId) ? { status: campaignStatusById.get(campaignId) } : {})), { traffic: getRuleTraffic(campaign, type), hasSegments: hasSegmentRules(segments), segments: segments, megGroupId: megGroupId, whitelistingEnabled: !!campaign.getIsForcedVariationEnabled(), variations: (campaign.getVariations() || []).map(mapVariation) });
    });
}
/**
 * Builds the list of mutually exclusive groups.
 *
 * Each group includes the flags and rules that belong to it,
 * so the QA panel can show which flags are in the same group.
 */
function buildMegGroups(settings, flags) {
    var groups = settings.getGroups() || {};
    var campaignToRule = [];
    flags.forEach(function (flag) {
        flag.rules.forEach(function (rule) {
            campaignToRule.push({
                featureKey: flag.key,
                ruleKey: rule.ruleKey,
                campaignId: rule.campaignId,
            });
        });
    });
    return Object.keys(groups).map(function (groupId) {
        var group = groups[groupId] || {};
        var campaignIds = (group.campaigns || []).map(function (id) { return Number(id); });
        var ruleKeys = campaignIds
            .map(function (campaignId) { return campaignToRule.find(function (entry) { return entry.campaignId === campaignId; }); })
            .filter(Boolean);
        return {
            id: Number(groupId),
            name: group.name,
            campaignIds: campaignIds,
            featureKeys: uniqueStrings(ruleKeys.map(function (entry) { return entry.featureKey; })),
            ruleKeys: ruleKeys,
        };
    });
}
/**
 * Returns the traffic percentage for a rule.
 *
 * For rollout and personalize rules, this is the weight of the first variation.
 * For experiments, this is the traffic set on the campaign.
 */
function getRuleTraffic(campaign, type) {
    var _a, _b;
    if (type === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT || type === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE) {
        var weight = (_b = (_a = campaign.getVariations()) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.getWeight();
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
function getRuleSegments(campaign, type) {
    var _a, _b;
    if (type === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT || type === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE) {
        return ((_b = (_a = campaign.getVariations()) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.getSegments()) || campaign.getSegments() || {};
    }
    return campaign.getSegments() || {};
}
/** Returns the mutually exclusive group that contains this campaign, or null if it is not in a group. */
function getMegGroupId(campaignGroups, campaignId) {
    var groupId = campaignGroups[String(campaignId)];
    return groupId == null ? null : groupId;
}
/** Converts a variation into the details the QA panel shows, including its variables. */
function mapVariation(variation) {
    return {
        id: variation.getId(),
        name: variation.getKey(),
        weight: variation.getWeight(),
        variables: (variation.getVariables() || [])
            .map(function (variable) { return mapVariable(variable); })
            .filter(Boolean),
    };
}
/** Converts a variable into its key, type, and value for the QA panel. */
function mapVariable(variable) {
    var _a, _b;
    if (!variable) {
        return null;
    }
    if (typeof variable.getKey === 'function') {
        var model = variable;
        return {
            key: model.getKey(),
            type: model.getType(),
            value: model.getValue(),
        };
    }
    var plain = variable;
    return {
        key: (_a = plain.key) !== null && _a !== void 0 ? _a : plain.k,
        type: plain.type,
        value: (_b = plain.value) !== null && _b !== void 0 ? _b : plain.val,
    };
}
/** Collects the variables from all variations of a flag's rules, and includes each variable key only once. */
function uniqueVariables(rules) {
    var byKey = new Map();
    rules.forEach(function (rule) {
        rule.variations.forEach(function (variation) {
            variation.variables.forEach(function (variable) {
                if ((variable === null || variable === void 0 ? void 0 : variable.key) && !byKey.has(variable.key)) {
                    byKey.set(variable.key, { key: variable.key, type: variable.type });
                }
            });
        });
    });
    return Array.from(byKey.values());
}
/** Builds a lookup from each item's id to the value of the given field, such as its status. */
function mapById(items, field) {
    var map = new Map();
    (items || []).forEach(function (item) {
        if ((item === null || item === void 0 ? void 0 : item.id) != null && item[field] != null) {
            map.set(item.id, item[field]);
        }
    });
    return map;
}
/** Returns a copy of the targeting rules, or an empty object if there are none. */
function cloneSegments(segments) {
    return (0, FunctionUtil_1.cloneObject)(segments) || {};
}
/** Returns true if there is at least one targeting rule. */
function hasSegmentRules(segments) {
    return (0, DataTypeUtil_1.isObject)(segments) && Object.keys(segments).length > 0;
}
/** Returns the numbers with duplicate values removed. */
function uniqueNumbers(values) {
    return Array.from(new Set(values));
}
/** Returns the text values with duplicates removed. */
function uniqueStrings(values) {
    return Array.from(new Set(values));
}
//# sourceMappingURL=QaAccountFlagsUtil.js.map