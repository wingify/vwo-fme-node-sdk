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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QA_SETTINGS_UPDATED_EVENT = exports.QA_RESET_SETTINGS_TYPE = exports.QA_UPDATE_SETTINGS_TYPE = void 0;
exports.getLastQaOverride = getLastQaOverride;
exports.isQaOverriddenFeature = isQaOverriddenFeature;
exports.shouldSkipQaStoredDecision = shouldSkipQaStoredDecision;
exports.consumeQaStoredDecisionSkip = consumeQaStoredDecisionSkip;
exports.clearQaSettingsOverride = clearQaSettingsOverride;
exports.deactivateQaSettingsOverride = deactivateQaSettingsOverride;
exports.discardFailedQaOverride = discardFailedQaOverride;
exports.applyQaSettingsOverride = applyQaSettingsOverride;
exports.handleQaUpdateSettingsMessage = handleQaUpdateSettingsMessage;
exports.notifyQaHostSettingsUpdated = notifyQaHostSettingsUpdated;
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
var constants_1 = require("../constants");
var CampaignTypeEnum_1 = require("../enums/CampaignTypeEnum");
var BrowserReloadUtil_1 = require("./BrowserReloadUtil");
var DataTypeUtil_1 = require("./DataTypeUtil");
var FunctionUtil_1 = require("./FunctionUtil");
var UuidUtil_1 = require("./UuidUtil");
// Iframe message types: force flags, or put server settings back.
exports.QA_UPDATE_SETTINGS_TYPE = 'updateSettings';
exports.QA_RESET_SETTINGS_TYPE = 'reset';
// Fired on the host page after a successful force or reset (host app can listen).
exports.QA_SETTINGS_UPDATED_EVENT = 'wingify-qa-settings-updated';
// --- In-memory force state (also mirrored to localStorage) ---
/** Feature keys currently forced by the QA panel. getFlag skips storage writes for these. */
var overriddenFeatureKeys = new Set();
/**
 * Feature keys that should ignore stored decisions once.
 * Used after reset/close so a QA-era cached variation cannot win on the next getFlag.
 */
var ignoreStoredDecisionKeys = new Set();
/** Last force request from the panel. Re-read from localStorage after reload. */
var lastQaOverride;
/**
 * Last force payload: memory first, then localStorage.
 * WingifyClient uses this on setQaMode(true) and on webhook/poll settings updates.
 */
function getLastQaOverride() {
    if (!lastQaOverride) {
        lastQaOverride = readStoredQaOverride();
    }
    return lastQaOverride;
}
/**
 * True while this feature is forced. GetFlag uses this to skip writing the
 * preview decision into the user's real storage.
 */
function isQaOverriddenFeature(featureKey) {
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
function shouldSkipQaStoredDecision(featureKey) {
    return !!featureKey && (overriddenFeatureKeys.has(featureKey) || ignoreStoredDecisionKeys.has(featureKey));
}
/**
 * After one getFlag, drop the one-shot skip for this feature.
 * Live force keys stay until the next force or until QA closes.
 */
function consumeQaStoredDecisionSkip(featureKey) {
    if (featureKey) {
        ignoreStoredDecisionKeys.delete(featureKey);
    }
}
/**
 * Wipes all force state, including the one-shot skip set.
 * Tests use this. Closing QA should call `deactivateQaSettingsOverride` instead,
 * so getFlag still ignores leftover QA storage once.
 */
function clearQaSettingsOverride() {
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
function deactivateQaSettingsOverride() {
    overriddenFeatureKeys.forEach(function (key) {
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
function discardFailedQaOverride() {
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
function applyQaSettingsOverride(apiSettings, payload) {
    try {
        if (!(0, DataTypeUtil_1.isObject)(apiSettings) || !(0, DataTypeUtil_1.isObject)(payload)) {
            return null;
        }
        var entries = getQaOverrideEntries(payload);
        if (entries.length === 0) {
            return null;
        }
        // Always change a copy. Never edit the real server settings object.
        var settings = (0, FunctionUtil_1.cloneObject)(apiSettings);
        var appliedKeys = [];
        for (var _i = 0, entries_1 = entries; _i < entries_1.length; _i++) {
            var entry = entries_1[_i];
            var featureKey = applyOneQaOverrideEntry(settings, payload, entry);
            if (featureKey) {
                appliedKeys.push(featureKey);
            }
        }
        if (appliedKeys.length === 0) {
            return null;
        }
        rememberQaOverride(payload, appliedKeys);
        return settings;
    }
    catch (_a) {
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
function handleQaUpdateSettingsMessage(message, client) {
    var _a;
    try {
        if (!client || typeof client.applyQaMutatedSettings !== 'function' || ((_a = client.isQaMode) === null || _a === void 0 ? void 0 : _a.call(client)) !== true) {
            return;
        }
        if (!message || typeof message.type !== 'string') {
            return;
        }
        if (message.type === exports.QA_RESET_SETTINGS_TYPE) {
            restoreDefaultQaSettings(client);
            return;
        }
        if (message.type !== exports.QA_UPDATE_SETTINGS_TYPE || !(0, DataTypeUtil_1.isObject)(message.data)) {
            return;
        }
        var source = client.originalSettings;
        var mutated = applyQaSettingsOverride(source, message.data);
        if (!mutated) {
            return;
        }
        var payload_1 = message.data;
        whenQaMutatedSettingsApplied(client.applyQaMutatedSettings(mutated), function () {
            notifyQaHostSettingsUpdated(payload_1);
            // Persist already happened in rememberQaOverride; reload so the host re-inits UI.
            (0, BrowserReloadUtil_1.reloadHostPage)();
        }, function () {
            discardFailedQaOverride();
        });
    }
    catch (_b) {
        // A QA override must not break the page message handler.
    }
}
/**
 * Reset path: drop the force, put `originalSettings` back on the client, then reload.
 * If restore fails, do not reload — the host would look like it has default settings when it does not.
 */
function restoreDefaultQaSettings(client) {
    deactivateQaSettingsOverride();
    var source = client.originalSettings;
    var applied = (0, DataTypeUtil_1.isObject)(source) ? client.applyQaMutatedSettings((0, FunctionUtil_1.cloneObject)(source)) : true;
    whenQaMutatedSettingsApplied(applied, function () {
        notifyQaHostSettingsUpdated();
        (0, BrowserReloadUtil_1.reloadHostPage)();
    }, function () {
        // Restore failed; do not reload as if the host has default settings.
    });
}
/**
 * Waits for `applyQaMutatedSettings` to finish, then runs success or failure.
 *
 * Sync `false` / void stays sync (tests and WingifyClient). A Promise is awaited
 * so we do not reload before settings are actually applied. `false` means failure.
 */
function whenQaMutatedSettingsApplied(applied, onSuccess, onFailure) {
    if (applied != null && typeof applied.then === 'function') {
        void Promise.resolve(applied)
            .then(function (result) {
            if (result === false) {
                onFailure();
                return;
            }
            onSuccess();
        })
            .catch(function () {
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
function getQaOverrideEntries(payload) {
    if (!Array.isArray(payload.flags)) {
        return [];
    }
    return payload.flags.filter(function (entry) { return (0, DataTypeUtil_1.isObject)(entry) && (0, DataTypeUtil_1.isObject)(entry.flag); });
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
function applyOneQaOverrideEntry(settings, payload, entry) {
    if (!(0, DataTypeUtil_1.isObject)(entry.flag)) {
        return null;
    }
    var feature = findFeature(settings, entry.flag);
    if (!feature || !feature.key) {
        return null;
    }
    // QA asked to turn the flag off.
    if (entry.flag.enabled === false) {
        feature.status = 'OFF';
        disableFeature(settings, feature);
        return feature.key;
    }
    var campaign = findCampaign(settings, feature, entry.variation);
    if (!campaign) {
        return null;
    }
    // Remove group/holdout blockers so the forced variation can win.
    detachCampaignFromMeg(settings, campaign.id);
    detachFeatureFromHoldouts(settings, feature.id);
    feature.status = 'ON';
    campaign.status = 'RUNNING';
    var userId = typeof payload.userId === 'string' && payload.userId.trim() ? payload.userId.trim() : '';
    if (userId) {
        // Force only for this user.
        enableForceForUser(settings, campaign, entry.variation, userId);
    }
    else {
        // Force for everyone.
        qualifyEveryone(campaign, entry.variation);
    }
    applyVariationVariables(campaign, entry.variation);
    setFeatureRuleVariationId(feature, campaign, entry.variation);
    return feature.key;
}
function rememberQaOverride(payload, featureKeys) {
    // Clone so a later edit of the iframe message cannot change what we re-apply after reload.
    lastQaOverride = (0, FunctionUtil_1.cloneObject)(payload);
    rememberQaOverrideKeys(featureKeys);
    writeStoredQaOverride(lastQaOverride);
}
function rememberQaOverrideKeys(featureKeys) {
    overriddenFeatureKeys.clear();
    for (var _i = 0, featureKeys_1 = featureKeys; _i < featureKeys_1.length; _i++) {
        var key = featureKeys_1[_i];
        if (key) {
            overriddenFeatureKeys.add(key);
        }
    }
}
/**
 * Writes the force payload to localStorage.
 * After reload, WingifyClient.setQaMode(true) reads it via getLastQaOverride and applies it again.
 */
function writeStoredQaOverride(payload) {
    try {
        if (typeof localStorage === 'undefined' || !payload) {
            return;
        }
        localStorage.setItem(constants_1.Constants.QA_SETTINGS_OVERRIDE_STORAGE_KEY, JSON.stringify(payload));
    }
    catch (_a) {
        // Private mode or a full quota must not break the force.
    }
}
/** Reads a previously saved force payload, if any. */
function readStoredQaOverride() {
    try {
        if (typeof localStorage === 'undefined') {
            return undefined;
        }
        var raw = localStorage.getItem(constants_1.Constants.QA_SETTINGS_OVERRIDE_STORAGE_KEY);
        if (!raw) {
            return undefined;
        }
        var parsed = JSON.parse(raw);
        return (0, DataTypeUtil_1.isObject)(parsed) ? parsed : undefined;
    }
    catch (_a) {
        return undefined;
    }
}
/** Removes the saved force payload (reset / close / failed apply). */
function clearStoredQaOverride() {
    try {
        if (typeof localStorage === 'undefined') {
            return;
        }
        localStorage.removeItem(constants_1.Constants.QA_SETTINGS_OVERRIDE_STORAGE_KEY);
    }
    catch (_a) {
        // Removing a stored force must not break close or reset.
    }
}
/**
 * Fires `wingify-qa-settings-updated` on the host page.
 * Optional: the SDK itself reloads after force, so the host does not have to listen.
 */
function notifyQaHostSettingsUpdated(payload) {
    try {
        if (typeof window === 'undefined' || typeof CustomEvent === 'undefined') {
            return;
        }
        window.dispatchEvent(new CustomEvent(exports.QA_SETTINGS_UPDATED_EVENT, { detail: payload }));
    }
    catch (_a) {
        // A missing window must not break the override.
    }
}
/** Find the feature on the settings copy by key, then by id. */
function findFeature(settings, flag) {
    var features = Array.isArray(settings.features) ? settings.features : [];
    if (flag.key) {
        var byKey = features.find(function (feature) { return feature && feature.key === flag.key; });
        if (byKey) {
            return byKey;
        }
    }
    if (flag.id != null) {
        var byId = features.find(function (feature) { return feature && feature.id === flag.id; });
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
function findCampaign(settings, feature, variation) {
    var campaigns = Array.isArray(settings.campaigns) ? settings.campaigns : [];
    var spec = variation || {};
    if (spec.campaignId != null) {
        var byId = campaigns.find(function (campaign) { return campaign && campaign.id === spec.campaignId; });
        if (byId) {
            return byId;
        }
    }
    if (spec.ruleKey) {
        var rules = Array.isArray(feature.rules) ? feature.rules : [];
        var rule_1 = rules.find(function (entry) { return entry && entry.ruleKey === spec.ruleKey; });
        if (rule_1) {
            var byRule = campaigns.find(function (campaign) { return campaign && campaign.id === rule_1.campaignId; });
            if (byRule) {
                return byRule;
            }
        }
        var byCampaignRule = campaigns.find(function (campaign) { return campaign && campaign.ruleKey === spec.ruleKey; });
        if (byCampaignRule) {
            return byCampaignRule;
        }
    }
    if (spec.campaignId != null || spec.ruleKey) {
        return null;
    }
    var featureCampaigns = getFeatureCampaigns(campaigns, feature);
    if (spec.id != null || spec.name) {
        var byVariation = featureCampaigns.find(function (campaign) {
            return (Array.isArray(campaign.variations) ? campaign.variations : []).some(function (variation) { return variation && isTargetVariation(variation, spec); });
        });
        if (byVariation) {
            return byVariation;
        }
    }
    // enabled:true without campaignId/ruleKey: first campaign by feature rule order.
    return featureCampaigns[0] || null;
}
/** Campaigns for this feature, in feature-rule order (used when the panel did not send campaignId). */
function getFeatureCampaigns(campaigns, feature) {
    var rules = Array.isArray(feature.rules) ? __spreadArray([], feature.rules, true) : [];
    rules.sort(function (left, right) {
        var leftOrder = typeof (left === null || left === void 0 ? void 0 : left.order) === 'number' ? left.order : Number.POSITIVE_INFINITY;
        var rightOrder = typeof (right === null || right === void 0 ? void 0 : right.order) === 'number' ? right.order : Number.POSITIVE_INFINITY;
        return leftOrder - rightOrder;
    });
    var matched = [];
    var seen = new Set();
    var _loop_1 = function (rule) {
        if (!(rule === null || rule === void 0 ? void 0 : rule.campaignId) || seen.has(rule.campaignId)) {
            return "continue";
        }
        var campaign = campaigns.find(function (entry) { return entry && entry.id === rule.campaignId; });
        if (campaign) {
            seen.add(rule.campaignId);
            matched.push(campaign);
        }
    };
    for (var _i = 0, rules_1 = rules; _i < rules_1.length; _i++) {
        var rule = rules_1[_i];
        _loop_1(rule);
    }
    return matched;
}
/**
 * Flag OFF: every campaign on this feature gets 0% traffic and 0 variation weight,
 * so getFlag cannot enable it.
 */
function disableFeature(settings, feature) {
    var campaignIds = new Set((Array.isArray(feature.rules) ? feature.rules : [])
        .map(function (rule) { return rule && rule.campaignId; })
        .filter(function (id) { return id != null; }));
    for (var _i = 0, _a = settings.campaigns || []; _i < _a.length; _i++) {
        var campaign = _a[_i];
        if (!campaign || !campaignIds.has(campaign.id)) {
            continue;
        }
        campaign.percentTraffic = 0;
        for (var _b = 0, _c = campaign.variations || []; _b < _c.length; _b++) {
            var variation = _c[_b];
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
function qualifyEveryone(campaign, spec) {
    campaign.segments = {};
    campaign.percentTraffic = 100;
    var variations = Array.isArray(campaign.variations) ? campaign.variations : [];
    for (var _i = 0, variations_1 = variations; _i < variations_1.length; _i++) {
        var variation = variations_1[_i];
        if (!variation) {
            continue;
        }
        variation.weight = isTargetVariation(variation, spec) ? 100 : 0;
        if (isRolloutOrPersonalize(campaign.type)) {
            variation.segments = {};
        }
    }
    if (!variations.some(function (variation) { return variation && isTargetVariation(variation, spec); })) {
        if (variations[0]) {
            variations[0].weight = 100;
        }
    }
}
/**
 * Force for one user only: turn on campaign whitelisting and put that user
 * (or hashed id for rollout/personalize) on the target variation.
 */
function enableForceForUser(settings, campaign, spec, userId) {
    var _a;
    campaign.isForcedVariationEnabled = true;
    var hashedId = (0, UuidUtil_1.getUUID)(userId, String((_a = settings.accountId) !== null && _a !== void 0 ? _a : ''));
    var forceList = { or: [{ user: isRolloutOrPersonalize(campaign.type) ? hashedId : userId }] };
    var variations = Array.isArray(campaign.variations) ? campaign.variations : [];
    if (campaign.type === CampaignTypeEnum_1.CampaignTypeEnum.AB) {
        for (var _i = 0, variations_2 = variations; _i < variations_2.length; _i++) {
            var variation = variations_2[_i];
            if (!variation) {
                continue;
            }
            variation.segments = isTargetVariation(variation, spec) ? forceList : {};
        }
        return;
    }
    var target = variations.find(function (variation) { return variation && isTargetVariation(variation, spec); }) ||
        variations[0];
    if (target) {
        target.whitelistedSegments = forceList;
    }
}
/**
 * If the panel sent variable values, write them onto the forced variation
 * so getFlag returns those values during the preview.
 */
function applyVariationVariables(campaign, spec) {
    if (!spec || !Array.isArray(spec.variables) || spec.variables.length === 0) {
        return;
    }
    var variations = Array.isArray(campaign.variations) ? campaign.variations : [];
    var target = variations.find(function (variation) { return variation && isTargetVariation(variation, spec); }) ||
        variations[0];
    if (!target) {
        return;
    }
    var existing = Array.isArray(target.variables) ? target.variables : [];
    target.variables = spec.variables.map(function (variable, index) {
        var previous = existing.find(function (entry) { return entry && entry.key === variable.key; }) || existing[index] || {};
        return __assign(__assign(__assign(__assign({}, previous), { key: variable.key }), (variable.type != null ? { type: variable.type } : {})), { value: variable.value });
    });
}
/**
 * Personalize rules store `variationId` on the feature rule. Keep that in sync
 * with the forced variation so evaluation picks the same variation.
 */
function setFeatureRuleVariationId(feature, campaign, spec) {
    if ((spec === null || spec === void 0 ? void 0 : spec.id) == null || !Array.isArray(feature.rules)) {
        return;
    }
    for (var _i = 0, _a = feature.rules; _i < _a.length; _i++) {
        var rule = _a[_i];
        if (rule && rule.campaignId === campaign.id) {
            rule.variationId = spec.id;
        }
    }
}
/**
 * Take this campaign out of MEG groups on the settings copy.
 * Otherwise another campaign in the same group could still win and hide the force.
 */
function detachCampaignFromMeg(settings, campaignId) {
    if ((0, DataTypeUtil_1.isObject)(settings.campaignGroups)) {
        delete settings.campaignGroups[String(campaignId)];
    }
    if (!(0, DataTypeUtil_1.isObject)(settings.groups)) {
        return;
    }
    for (var _i = 0, _a = Object.values(settings.groups); _i < _a.length; _i++) {
        var group = _a[_i];
        if (!group || !Array.isArray(group.campaigns)) {
            continue;
        }
        group.campaigns = group.campaigns.filter(function (id) { return Number(id) !== Number(campaignId); });
    }
}
/**
 * Take this feature out of holdouts on the settings copy.
 * A holdout would disable the flag even after the panel forced it on.
 */
function detachFeatureFromHoldouts(settings, featureId) {
    if (!Array.isArray(settings.holdouts)) {
        return;
    }
    for (var _i = 0, _a = settings.holdouts; _i < _a.length; _i++) {
        var holdout = _a[_i];
        if (!holdout) {
            continue;
        }
        if (holdout.isGlobal) {
            holdout.isGlobal = false;
        }
        if (Array.isArray(holdout.featureIds)) {
            holdout.featureIds = holdout.featureIds.filter(function (id) { return id !== featureId; });
        }
    }
}
/** True if this variation is the one the panel asked to force (id, else name/key). */
function isTargetVariation(variation, spec) {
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
function isRolloutOrPersonalize(type) {
    return type === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT || type === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE;
}
//# sourceMappingURL=QaSettingsOverrideUtil.js.map