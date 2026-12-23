"use strict";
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
exports.Wingify = void 0;
exports.init = init;
exports.onInit = onInit;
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
var WingifyBuilder_1 = require("./WingifyBuilder");
var DataTypeUtil_1 = require("./utils/DataTypeUtil");
var PromiseUtil_1 = require("./utils/PromiseUtil");
var log_messages_1 = require("./enums/log-messages");
var LogMessageUtil_1 = require("./utils/LogMessageUtil");
var PlatformEnum_1 = require("./enums/PlatformEnum");
var ApiEnum_1 = require("./enums/ApiEnum");
var FunctionUtil_1 = require("./utils/FunctionUtil");
var constants_1 = require("./constants");
var SdkStatus_1 = require("./models/SdkStatus");
var SDKMetaUtil_1 = require("./utils/SDKMetaUtil");
var SdkStatusCodeEnum_1 = require("./enums/SdkStatusCodeEnum");
var Wingify = /** @class */ (function () {
    /**
     * Constructor for the Wingify class.
     * Initializes a new instance of Wingify with the provided options.
     * @param {Record<string, dynamic>} options - Configuration options for the Wingify instance.
     * @returns The instance of Wingify.
     */
    function Wingify(options) {
        return Wingify.setInstance(options);
    }
    /**
     * Sets the singleton instance of Wingify.
     * Configures and builds the Wingify instance using the provided options.
     * @param {Record<string, dynamic>} options - Configuration options for setting up Wingify.
     * @returns A Promise resolving to the configured Wingify instance.
     */
    Wingify.setInstance = function (options) {
        var startTimeForInit = Date.now();
        // Set sn/sv before settings or init events. Wrappers can pass sdkMeta; Node/JS keep their own defaults.
        new SDKMetaUtil_1.SDKMetaUtil(options);
        var optionsWingifyBuilder = (options === null || options === void 0 ? void 0 : options.wingifyBuilder) || (options === null || options === void 0 ? void 0 : options.vwoBuilder);
        // Keep this builder in a local var so a second init() cannot swap it while we wait for settings.
        var builder = optionsWingifyBuilder || new WingifyBuilder_1.WingifyBuilder(options);
        this.wingifyBuilder = builder;
        this.instance = builder
            .setLogger() // Sets up logging for debugging and monitoring.
            .setSettingsService() // Sets the settings service for configuration management.
            .setStorage() // Configures storage for data persistence.
            .setNetworkManager() // Configures network management for API communication.
            // .initBatching()        // Initializes batching for bulk data processing.
            .initPolling() // Starts polling mechanism for regular updates.
            .initBatching(); // Initializes usage statistics for the SDK.
        // .setAnalyticsCallback() // Sets up analytics callback for data analysis.
        builder.getSettingsService().startTimeForInit = startTimeForInit;
        if (options === null || options === void 0 ? void 0 : options.settings) {
            builder.getSettingsService().isSettingsProvidedInInit = true;
            return Promise.resolve(builder.build(options.settings));
        }
        return builder.getSettings().then(function (settings) {
            return builder.build(settings); // Builds the Wingify instance with the fetched settings.
        });
    };
    Object.defineProperty(Wingify, "Instance", {
        /**
         * Gets the singleton instance of Wingify.
         * @returns The singleton instance of Wingify.
         */
        get: function () {
            return this.instance;
        },
        enumerable: false,
        configurable: true
    });
    return Wingify;
}());
exports.Wingify = Wingify;
var _global = {};
/**
 * Starts the SDK and returns the client.
 * If you pass onStatus, it is called for init, panic, and shutdown lifecycle updates, including SDK_INITIALIZING, SDK_INITIALIZED, SDK_INIT_FAILED, SDK_TURNED_OFF, SDK_SHUTTING_DOWN, SDK_SHUTDOWN, and SDK_SHUTDOWN_FAILED.
 * @param options Configuration options for the Wingify instance.
 * @property {string} sdkKey - The SDK key for the Wingify account.
 * @property {string} accountId - The account ID for the Wingify account.
 * @property {GatewayServiceModel} gatewayService - The gateway service configuration.
 * @property {string} proxyUrl - (Browser only) Custom proxy URL to redirect all API calls. If provided, all GET and POST calls will be made to this URL instead of the default HOST_NAME.
 * @property {StorageService} storage - The storage configuration.
 * @returns
 */
function init(options) {
    return __awaiter(this, void 0, void 0, function () {
        var apiName, date, onStatus, invalidErrorPrefix, msg, msg, msg, msg, instance, msg;
        var _this = this;
        return __generator(this, function (_a) {
            apiName = ApiEnum_1.ApiEnum.INIT;
            date = new Date().toISOString();
            onStatus = options === null || options === void 0 ? void 0 : options.onStatus;
            // Start has begun
            (0, SdkStatus_1.notifySdkStatus)(onStatus, SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_INITIALIZING);
            try {
                invalidErrorPrefix = "[ERROR]: ".concat(constants_1.Constants.LOG_PREFIX, " ").concat(date, " ");
                if (!(0, DataTypeUtil_1.isObject)(options)) {
                    msg = invalidErrorPrefix + (0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.INVALID_OPTIONS);
                    console.error(msg); // Ensures options is an object.
                }
                if (!(options === null || options === void 0 ? void 0 : options.sdkKey) || !(0, DataTypeUtil_1.isString)(options === null || options === void 0 ? void 0 : options.sdkKey)) {
                    msg = invalidErrorPrefix + (0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.INVALID_SDK_KEY_IN_OPTIONS);
                    console.error(msg); // Validates sdkKey presence and type.
                }
                if (!options.accountId) {
                    msg = invalidErrorPrefix + (0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.INVALID_ACCOUNT_ID_IN_OPTIONS);
                    console.error(msg); // Validates accountId presence and type.
                }
                if (options.isAliasingEnabled && !options.gatewayService) {
                    msg = invalidErrorPrefix +
                        (0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.INVALID_GATEWAY_URL, {
                            date: date,
                        });
                    console.error(msg); // Validates gatewayService presence and type.
                }
                if (typeof process === 'undefined') {
                    options.platform = PlatformEnum_1.PlatformEnum.CLIENT;
                }
                else {
                    options.platform = PlatformEnum_1.PlatformEnum.SERVER;
                }
                instance = new Wingify(options);
                _global = {
                    vwoInitDeferred: new PromiseUtil_1.Deferred(),
                    isSettingsFetched: false,
                    instance: null,
                };
                return [2 /*return*/, instance
                        .then(function (_wingifyInstance) { return __awaiter(_this, void 0, void 0, function () {
                        var sdkStatus, _a, statusName;
                        return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0:
                                    if (!(_wingifyInstance && typeof _wingifyInstance.getStatus === 'function')) return [3 /*break*/, 2];
                                    return [4 /*yield*/, _wingifyInstance.getStatus()];
                                case 1:
                                    _a = _b.sent();
                                    return [3 /*break*/, 3];
                                case 2:
                                    _a = null;
                                    _b.label = 3;
                                case 3:
                                    sdkStatus = _a;
                                    statusName = sdkStatus === null || sdkStatus === void 0 ? void 0 : sdkStatus.getStatus();
                                    if (statusName === SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_INITIALIZED) {
                                        (0, SdkStatus_1.notifySdkStatus)(onStatus, SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_INITIALIZED);
                                    }
                                    else if (statusName === SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_INIT_FAILED) {
                                        (0, SdkStatus_1.notifySdkStatus)(onStatus, SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_INIT_FAILED);
                                    }
                                    // SDK_TURNED_OFF is reported when panic latches. Do not map it to SDK_INIT_FAILED.
                                    _global.isSettingsFetched = true;
                                    _global.instance = _wingifyInstance;
                                    _global.vwoInitDeferred.resolve(_wingifyInstance);
                                    return [2 /*return*/, _wingifyInstance];
                            }
                        });
                    }); })
                        .catch(function () {
                        // Settings fetch or build failed. Report the failure and keep init from rejecting.
                        (0, SdkStatus_1.notifySdkStatus)(onStatus, SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_INIT_FAILED);
                    })];
            }
            catch (err) {
                // Threw before we got a client (for example logger setup)
                (0, SdkStatus_1.notifySdkStatus)(onStatus, SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_INIT_FAILED);
                msg = (0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.EXECUTION_FAILED, {
                    apiName: apiName,
                    err: (0, FunctionUtil_1.getFormattedErrorMessage)(err),
                });
                console.info("[INFO]: ".concat(constants_1.Constants.LOG_PREFIX, " ").concat(new Date().toISOString(), " ").concat(msg));
            }
            return [2 /*return*/];
        });
    });
}
function onInit() {
    return __awaiter(this, void 0, void 0, function () {
        var apiName, date_1, msg, msg;
        return __generator(this, function (_a) {
            apiName = ApiEnum_1.ApiEnum.ON_INIT;
            try {
                _global.vwoInitDeferred = new PromiseUtil_1.Deferred();
                date_1 = new Date().toISOString();
                // If settings are already fetched, resolve the promise
                if (_global.isSettingsFetched) {
                    msg = (0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.ON_INIT_ALREADY_RESOLVED, {
                        date: date_1,
                        apiName: apiName,
                    });
                    console.info(msg);
                    _global.vwoInitDeferred.resolve(_global.instance);
                }
                else {
                    // wait for five seconds, else reject the promise
                    setTimeout(function () {
                        if (_global.isSettingsFetched) {
                            return;
                        }
                        var msg = (0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.ON_INIT_SETTINGS_FAILED, {
                            date: date_1,
                        });
                        console.error(msg);
                        _global.vwoInitDeferred.reject(new Error(constants_1.Constants.SETTINGS_FETCH_ERROR));
                    }, 5000);
                }
                return [2 /*return*/, _global.vwoInitDeferred.promise];
            }
            catch (err) {
                msg = (0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.EXECUTION_FAILED, {
                    apiName: apiName,
                    err: (0, FunctionUtil_1.getFormattedErrorMessage)(err),
                });
                console.info("[INFO]: ".concat(constants_1.Constants.LOG_PREFIX, " ").concat(new Date().toISOString(), " ").concat(msg));
            }
            return [2 /*return*/];
        });
    });
}
//# sourceMappingURL=Wingify.js.map