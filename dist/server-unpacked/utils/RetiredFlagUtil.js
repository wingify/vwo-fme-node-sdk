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
Object.defineProperty(exports, "__esModule", { value: true });
exports.isFeatureFlagRetired = isFeatureFlagRetired;
exports.isEventFromRetiredFlag = isEventFromRetiredFlag;
var DataTypeUtil_1 = require("./DataTypeUtil");
/**
 * Checks if a feature flag key is in the retired flags list.
 * Used to suppress FEATURE_NOT_FOUND errors for intentionally retired flags.
 *
 * @param featureKey - The feature flag key to check
 * @param settings - The settings model containing retired flags configuration
 * @returns {boolean} True if the flag is retired, false otherwise
 */
function isFeatureFlagRetired(featureKey, settings) {
    var _a, _b;
    // Reject non-string keys early
    if (!(0, DataTypeUtil_1.isString)(featureKey)) {
        return false;
    }
    // get retired flag key names from settings (always returns an object)
    var retiredFlagKeysMapping = (_b = (_a = settings === null || settings === void 0 ? void 0 : settings.getRetiredFlagKeys) === null || _a === void 0 ? void 0 : _a.call(settings)) !== null && _b !== void 0 ? _b : {};
    // Absent or invalid mapping means nothing is retired
    if (!(0, DataTypeUtil_1.isObject)(retiredFlagKeysMapping)) {
        return false;
    }
    // Presence of the key on the map marks the flag as intentionally retired
    var hasRetiredFlagKey = Object.prototype.hasOwnProperty.call(retiredFlagKeysMapping, featureKey);
    return hasRetiredFlagKey;
}
/**
 * Checks if an event name belongs to any retired feature flag.
 * Used to suppress EVENT_NOT_FOUND errors for events from retired flags.
 *
 * @param eventName - The event name to check
 * @param settings - The settings model containing retired flags configuration
 * @returns {boolean} True if the event belongs to a retired flag, false otherwise
 */
function isEventFromRetiredFlag(eventName, settings) {
    var _a, _b;
    // Reject non-string event names early
    if (!(0, DataTypeUtil_1.isString)(eventName)) {
        return false;
    }
    // Flattened list of all events attached to retired flags
    var retiredEventNames = (_b = (_a = settings === null || settings === void 0 ? void 0 : settings.getRetiredEventNames) === null || _a === void 0 ? void 0 : _a.call(settings)) !== null && _b !== void 0 ? _b : [];
    // Match against events collected from valid event arrays on the mapping
    var isRetiredEvent = retiredEventNames.includes(eventName);
    return isRetiredEvent;
}
//# sourceMappingURL=RetiredFlagUtil.js.map