"use strict";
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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StorageService = void 0;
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
var StorageEnum_1 = require("../enums/StorageEnum");
var DataTypeUtil_1 = require("../utils/DataTypeUtil");
var PromiseUtil_1 = require("../utils/PromiseUtil");
var ApiEnum_1 = require("../enums/ApiEnum");
var FunctionUtil_1 = require("../utils/FunctionUtil");
var constants_1 = require("../constants");
var SettingsSchemaValidation_1 = require("../models/schemas/SettingsSchemaValidation");
var UuidUtil_1 = require("../utils/UuidUtil");
var StorageService = /** @class */ (function () {
    function StorageService(serviceContainer) {
        this.storageData = {};
        this.serviceContainer = serviceContainer;
    }
    /**
     * Resolves the uuid for a storage log.
     * Uses the same rule as getFlag: a web visitor id stays as-is, any other id is hashed.
     *
     * @param userId - The raw user id stored with the decision.
     * @returns The user uuid, or undefined when the id or account id is missing.
     */
    StorageService.prototype.resolveStorageUserUuid = function (userId) {
        var _a, _b, _c;
        // A missing user id cannot be matched against the troubleshooting list.
        if ((0, DataTypeUtil_1.isNull)(userId) || (0, DataTypeUtil_1.isUndefined)(userId)) {
            return undefined;
        }
        // Storage may receive a numeric id. Hashing and web-uuid checks need a string.
        var normalizedUserId = (0, DataTypeUtil_1.isString)(userId) ? userId : (0, DataTypeUtil_1.isNumber)(userId) ? String(userId) : undefined;
        if (!(0, DataTypeUtil_1.isString)(normalizedUserId) || normalizedUserId.length === 0) {
            return undefined;
        }
        var settings = this.serviceContainer.getSettings();
        // Prefer the parsed settings account id, then the settings service copy.
        var accountId = ((_a = settings === null || settings === void 0 ? void 0 : settings.getAccountId()) === null || _a === void 0 ? void 0 : _a.toString()) || ((_c = (_b = this.serviceContainer.getSettingsService()) === null || _b === void 0 ? void 0 : _b.accountId) === null || _c === void 0 ? void 0 : _c.toString());
        if (!(0, DataTypeUtil_1.isString)(accountId) || accountId.length === 0) {
            return undefined;
        }
        // Hashing rules come from settings. Web connectivity stays on unless it is explicitly false.
        return (0, UuidUtil_1.resolveUserUuid)(normalizedUserId, accountId, settings === null || settings === void 0 ? void 0 : settings.getIsWebConnectivityEnabled());
    };
    /**
     * Retrieves data from storage based on the feature key and user ID.
     * @param featureKey The key to identify the feature data.
     * @param user The user object containing at least an ID.
     * @returns A promise that resolves to the data retrieved or an error/storage status enum.
     */
    StorageService.prototype.getDataInStorage = function (featureKey, context) {
        return __awaiter(this, void 0, void 0, function () {
            var deferredObject, userUuid;
            var _this = this;
            return __generator(this, function (_a) {
                deferredObject = new PromiseUtil_1.Deferred();
                // Check if the storage instance is available
                if ((0, DataTypeUtil_1.isNull)(this.serviceContainer.getStorageConnector()) ||
                    (0, DataTypeUtil_1.isUndefined)(this.serviceContainer.getStorageConnector())) {
                    deferredObject.resolve(StorageEnum_1.StorageEnum.STORAGE_UNDEFINED);
                }
                else {
                    userUuid = this.resolveStorageUserUuid(context.getId());
                    this.serviceContainer
                        .getStorageConnector()
                        .get(featureKey, context.getId(), userUuid)
                        .then(function (data) {
                        deferredObject.resolve(data);
                    })
                        .catch(function (err) {
                        _this.serviceContainer
                            .getLogManager()
                            .errorLog('ERROR_READING_STORED_DATA_IN_STORAGE', { err: err }, { an: ApiEnum_1.ApiEnum.GET_FLAG, uuid: context.getUuid(), sId: context.getSessionId() });
                        deferredObject.resolve(StorageEnum_1.StorageEnum.NO_DATA_FOUND);
                    });
                }
                return [2 /*return*/, deferredObject.promise];
            });
        });
    };
    /**
     * Stores data in the storage.
     * @param data The data to be stored as a record.
     * @returns A promise that resolves to true if data is successfully stored, otherwise false.
     */
    StorageService.prototype.setDataInStorage = function (data) {
        return __awaiter(this, void 0, void 0, function () {
            var deferredObject, userUuid;
            return __generator(this, function (_a) {
                deferredObject = new PromiseUtil_1.Deferred();
                // Check if the storage instance is available
                if (this.serviceContainer.getStorageConnector() === null ||
                    this.serviceContainer.getStorageConnector() === undefined) {
                    deferredObject.resolve(false);
                }
                else {
                    userUuid = this.resolveStorageUserUuid(data === null || data === void 0 ? void 0 : data.userId);
                    this.serviceContainer
                        .getStorageConnector()
                        .set(data, userUuid)
                        .then(function () {
                        deferredObject.resolve(true);
                    })
                        .catch(function () {
                        deferredObject.resolve(false);
                    });
                }
                return [2 /*return*/, deferredObject.promise];
            });
        });
    };
    /**
     * Gets the settings from storage.
     * @param accountId The account ID.
     * @param sdkKey The SDK key.
     * @returns {Promise<Record<string, any>>} A promise that resolves to the settings or empty object if not found.
     */
    StorageService.prototype.getSettingsFromStorage = function (accountId_1, sdkKey_1) {
        return __awaiter(this, arguments, void 0, function (accountId, sdkKey, shouldFetchFreshSettings) {
            var deferredObject, settingsData, settings, timestamp, shouldUseCachedSettings, currentTime, settingsTTL, error_1;
            var _a;
            if (shouldFetchFreshSettings === void 0) { shouldFetchFreshSettings = true; }
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        deferredObject = new PromiseUtil_1.Deferred();
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 5, , 6]);
                        if (!(this.serviceContainer.getStorageConnector() &&
                            typeof this.serviceContainer.getStorageConnector().getSettings === 'function')) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.serviceContainer.getStorageConnector().getSettings(accountId, sdkKey)];
                    case 2:
                        settingsData = _b.sent();
                        if (!settingsData || (0, DataTypeUtil_1.isEmptyObject)(settingsData)) {
                            // if no settings data is found, resolve the promise with empty object
                            deferredObject.resolve({});
                            return [2 /*return*/, deferredObject.promise];
                        }
                        settings = settingsData.settings, timestamp = settingsData.timestamp;
                        // Check for sdkKey and accountId match
                        if (!settings || settings.sdkKey !== sdkKey || String((_a = settings.accountId) !== null && _a !== void 0 ? _a : settings.a) !== String(accountId)) {
                            this.serviceContainer.getLogManager().infoLog('SETTINGS_CACHE_MISS_KEY_ACCOUNT_ID_MISMATCH', {}, {});
                            deferredObject.resolve({});
                            return [2 /*return*/, deferredObject.promise];
                        }
                        shouldUseCachedSettings = this.serviceContainer.getStorageConnector().alwaysUseCachedSettings || constants_1.Constants.ALWAYS_USE_CACHED_SETTINGS;
                        if (shouldUseCachedSettings) {
                            this.serviceContainer.getLogManager().infoLog('SETTINGS_USING_CACHED_SETTINGS', {}, {});
                            deferredObject.resolve(settings);
                            return [2 /*return*/, deferredObject.promise];
                        }
                        currentTime = Date.now();
                        settingsTTL = this.serviceContainer.getStorageConnector().ttl || constants_1.Constants.SETTINGS_TTL;
                        // check if the settings are expired based on the last updated timestamp
                        if (currentTime - timestamp > settingsTTL) {
                            this.serviceContainer.getLogManager().infoLog('SETTINGS_EXPIRED', {}, {});
                            deferredObject.resolve({});
                        }
                        else {
                            // if settings are not expired, then return the existing settings and update the settings in storage with new timestamp
                            this.serviceContainer.getLogManager().infoLog('SETTINGS_RETRIEVED_FROM_STORAGE', {}, {});
                            if (shouldFetchFreshSettings) {
                                // if shouldFetchFreshSettings is true, then fetch fresh settings asynchronously and update the storage with new timestamp
                                this.setFreshSettingsInStorage(accountId, sdkKey);
                            }
                            // decode sdkKey if present in the settings
                            if (settings && settings.sdkKey) {
                                try {
                                    settings.sdkKey = atob(settings.sdkKey);
                                }
                                catch (e) {
                                    this.serviceContainer.getLogManager().errorLog('ERROR_DECODING_SDK_KEY_FROM_STORAGE', {
                                        err: (0, FunctionUtil_1.getFormattedErrorMessage)(e),
                                    }, { an: constants_1.Constants.STORAGE });
                                }
                            }
                            deferredObject.resolve(settings);
                        }
                        return [3 /*break*/, 4];
                    case 3:
                        deferredObject.resolve({});
                        _b.label = 4;
                    case 4: return [3 /*break*/, 6];
                    case 5:
                        error_1 = _b.sent();
                        this.serviceContainer
                            .getLogManager()
                            .errorLog('ERROR_READING_SETTINGS_FROM_STORAGE', { err: (0, FunctionUtil_1.getFormattedErrorMessage)(error_1) }, { an: constants_1.Constants.STORAGE });
                        deferredObject.resolve({});
                        return [3 /*break*/, 6];
                    case 6: return [2 /*return*/, deferredObject.promise];
                }
            });
        });
    };
    /**
     * Sets the settings in storage.
     * @param accountId The account ID.
     * @param sdkKey The SDK key.
     * @param settings The settings to be stored.
     * @returns {Promise<void>} A promise that resolves when the settings are successfully stored.
     */
    StorageService.prototype.setSettingsInStorage = function (accountId, sdkKey, settings) {
        return __awaiter(this, void 0, void 0, function () {
            var deferredObject, clonedSettings, settingsToStore, error_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        deferredObject = new PromiseUtil_1.Deferred();
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 5, , 6]);
                        if (!(this.serviceContainer.getStorageConnector() &&
                            typeof this.serviceContainer.getStorageConnector().setSettings === 'function')) return [3 /*break*/, 3];
                        clonedSettings = __assign({}, settings);
                        settingsToStore = { settings: clonedSettings, timestamp: Date.now() };
                        // set the settings in storage
                        return [4 /*yield*/, this.serviceContainer.getStorageConnector().setSettings(settingsToStore)];
                    case 2:
                        // set the settings in storage
                        _a.sent();
                        this.serviceContainer.getLogManager().infoLog('SETTINGS_SUCCESSFULLY_STORED', {}, {});
                        deferredObject.resolve();
                        return [3 /*break*/, 4];
                    case 3:
                        deferredObject.resolve();
                        _a.label = 4;
                    case 4: return [3 /*break*/, 6];
                    case 5:
                        error_2 = _a.sent();
                        this.serviceContainer
                            .getLogManager()
                            .errorLog('ERROR_STORING_SETTINGS_IN_STORAGE', { err: (0, FunctionUtil_1.getFormattedErrorMessage)(error_2) }, { an: constants_1.Constants.STORAGE });
                        deferredObject.resolve();
                        return [3 /*break*/, 6];
                    case 6: return [2 /*return*/, deferredObject.promise];
                }
            });
        });
    };
    /**
     * Fetches fresh settings and updates the storage with a new timestamp
     */
    StorageService.prototype.setFreshSettingsInStorage = function (accountId, sdkKey) {
        return __awaiter(this, void 0, void 0, function () {
            var deferredObject;
            var _this = this;
            return __generator(this, function (_a) {
                deferredObject = new PromiseUtil_1.Deferred();
                // Fetch fresh settings asynchronously and update storage
                if (this.serviceContainer.getSettingsService() &&
                    this.serviceContainer.getStorageConnector() &&
                    typeof this.serviceContainer.getStorageConnector().setSettings === 'function') {
                    this.serviceContainer
                        .getSettingsService()
                        .fetchSettings()
                        .then(function (freshSettings) { return __awaiter(_this, void 0, void 0, function () {
                        var normalizedSettings, isSettingsValid;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0:
                                    if (!freshSettings) return [3 /*break*/, 2];
                                    normalizedSettings = this.serviceContainer.getSettingsService().normalizeSettings(freshSettings);
                                    isSettingsValid = new SettingsSchemaValidation_1.SettingsSchema().isSettingsValid(normalizedSettings);
                                    if (!isSettingsValid) return [3 /*break*/, 2];
                                    return [4 /*yield*/, this.setSettingsInStorage(accountId, sdkKey, normalizedSettings)];
                                case 1:
                                    _a.sent();
                                    this.serviceContainer.getLogManager().infoLog('SETTINGS_UPDATED_WITH_FRESH_DATA', {}, {});
                                    _a.label = 2;
                                case 2:
                                    deferredObject.resolve();
                                    return [2 /*return*/];
                            }
                        });
                    }); })
                        .catch(function (error) {
                        _this.serviceContainer.getLogManager().errorLog('ERROR_STORING_FRESH_SETTINGS_IN_STORAGE', {
                            err: (0, FunctionUtil_1.getFormattedErrorMessage)(error),
                        }, { an: constants_1.Constants.STORAGE });
                        deferredObject.resolve();
                    });
                    return [2 /*return*/, deferredObject.promise];
                }
                return [2 /*return*/];
            });
        });
    };
    /**
     * Removes stored flag decision data for a user from the configured storage connector.
     *
     * @param featureKey - Feature to delete, or null to delete every feature for the user.
     * @param userId - User id whose stored decisions should be removed.
     * @returns {boolean} True when remove completed without throwing; false when connector has no remove.
     */
    StorageService.prototype.removeDataInStorage = function (featureKey, userId) {
        return __awaiter(this, void 0, void 0, function () {
            var storageConnector, error_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        storageConnector = this.serviceContainer.getStorageConnector();
                        // Connectors that never stored decisions have no remove method, so there is nothing to delete.
                        if (!storageConnector || !(0, DataTypeUtil_1.isFunction)(storageConnector.removeStoredDecisionData)) {
                            return [2 /*return*/, false];
                        }
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, storageConnector.removeStoredDecisionData(featureKey, userId)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, true];
                    case 3:
                        error_3 = _a.sent();
                        // A storage failure must not throw out of the user API that triggered the wipe.
                        this.serviceContainer
                            .getLogManager()
                            .errorLog('ERROR_REMOVING_STORED_DATA_IN_STORAGE', { err: (0, FunctionUtil_1.getFormattedErrorMessage)(error_3) }, { an: constants_1.Constants.STORAGE }, false);
                        return [2 /*return*/, false];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    return StorageService;
}());
exports.StorageService = StorageService;
//# sourceMappingURL=StorageService.js.map