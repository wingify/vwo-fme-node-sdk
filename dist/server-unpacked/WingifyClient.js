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
exports.WingifyClient = void 0;
var GetFlag_1 = require("./api/GetFlag");
var GetFlags_1 = require("./api/GetFlags");
var SetAttribute_1 = require("./api/SetAttribute");
var TrackEvent_1 = require("./api/TrackEvent");
var log_messages_1 = require("./enums/log-messages");
var SettingsSchemaValidation_1 = require("./models/schemas/SettingsSchemaValidation");
var ContextModel_1 = require("./models/user/ContextModel");
var DataTypeUtil_1 = require("./utils/DataTypeUtil");
var LogMessageUtil_1 = require("./utils/LogMessageUtil");
var PromiseUtil_1 = require("./utils/PromiseUtil");
var SettingsUtil_1 = require("./utils/SettingsUtil");
var QaAccountFlagsUtil_1 = require("./utils/QaAccountFlagsUtil");
var QaAssistantChannel_1 = require("./utils/QaAssistantChannel");
var QaPanelUtil_1 = require("./utils/QaPanelUtil");
var QaSettingsOverrideUtil_1 = require("./utils/QaSettingsOverrideUtil");
var VariationModel_1 = require("./models/campaign/VariationModel");
var ApiEnum_1 = require("./enums/ApiEnum");
var AliasingUtil_1 = require("./utils/AliasingUtil");
var UserIdUtil_1 = require("./utils/UserIdUtil");
var DataTypeUtil_2 = require("./utils/DataTypeUtil");
var FunctionUtil_1 = require("./utils/FunctionUtil");
var SdkInitAndUsageStatsUtil_1 = require("./utils/SdkInitAndUsageStatsUtil");
var UsageStatsUtil_1 = require("./utils/UsageStatsUtil");
var StorageService_1 = require("./services/StorageService");
var UuidUtil_1 = require("./utils/UuidUtil");
var SDKMetaUtil_1 = require("./utils/SDKMetaUtil");
var PulsePreSegmentationUtil_1 = require("./utils/PulsePreSegmentationUtil");
var ConsentUtil_1 = require("./utils/ConsentUtil");
var ServiceContainerRegistry_1 = require("./services/ServiceContainerRegistry");
var NetworkUtil_1 = require("./utils/NetworkUtil");
var PanicModeForcedRefreshControlService_1 = require("./services/PanicModeForcedRefreshControlService");
var SdkStatus_1 = require("./models/SdkStatus");
var SdkStatusCodeEnum_1 = require("./enums/SdkStatusCodeEnum");
var WingifyClient = /** @class */ (function () {
    /**
     * Constructor for the WingifyClient class.
     * @param settings - The settings to initialize the client with.
     * @param options - The options to initialize the client with.
     * @param logManager - The log manager to use for logging.
     * @param settingsService - The settings service to use for fetching settings.
     * @param networkManager - The network manager to use for making network requests.
     * @param storage - The storage to use for storing data.
     * @param batchEventsQueue - The batch events queue to use for batching events.
     */
    function WingifyClient(settings, options, serviceContainer) {
        var _this = this;
        var _a, _b, _c;
        this.isShutdown = false;
        /** Saved while shutdown is running. Later calls wait on this. */
        this.shutdownPromise = null;
        /** Current status of this client. A new init() does not change it. */
        this.lifecycleStatus = SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_INITIALIZING;
        try {
            this.options = options;
            this.serviceContainer = serviceContainer;
            var normalizedSettings = this.serviceContainer.getSettingsService().normalizeSettings(settings);
            this.isSettingsValid = new SettingsSchemaValidation_1.SettingsSchema().isSettingsValid(normalizedSettings);
            this.isAliasingEnabled = options.isAliasingEnabled || false;
            if (this.isSettingsValid && !this.serviceContainer.getSettingsService().isSettingsProvidedInInit) {
                this.serviceContainer.getLogManager().infoLog('SETTINGS_FETCH_SUCCESS', {}, {});
            }
            else if (!this.isSettingsValid && this.options.settings) {
                this.serviceContainer.getLogManager().errorLog('INVALID_SETTINGS_SCHEMA', {}, { an: ApiEnum_1.ApiEnum.INIT });
            }
            (0, SettingsUtil_1.setSettingsAndAddCampaignsToRules)(normalizedSettings, this, this.serviceContainer.getLogManager());
            this.serviceContainer.setSettings(this.settings);
            this.serviceContainer.setOriginalSettingsDocument(this.originalSettings);
            this.serviceContainer.injectServiceContainer(this.serviceContainer);
            this.serviceContainer.setShouldWaitForTrackingCalls(this.options.shouldWaitForTrackingCalls || false);
            // Register so consent-denied user APIs can clear storage on every live client in this process.
            ServiceContainerRegistry_1.ServiceContainerRegistry.register(this.serviceContainer);
            this.serviceContainer.setForceRefreshHandler(function (isRefreshFromPanicClear) {
                return _this.updateSettings(undefined, true, isRefreshFromPanicClear, PanicModeForcedRefreshControlService_1.SettingsControlApplyMode.POST_PING_FETCH);
            });
            this.registerPanicModeLifecycleStatusHooks();
            this.handleSettingsControlFlags(normalizedSettings, PanicModeForcedRefreshControlService_1.SettingsControlApplyMode.APPLY);
            this.wingifyClientInstance = this;
            // Builder may already have set qaMode from the URL (to skip polling).
            // Call setQaMode(true) here so a force saved in localStorage is applied
            // onto live settings. installQaPanelShortcut then opens the panel;
            // if host-ui fails to load, openQaPanel turns qaMode back off.
            if ((0, QaPanelUtil_1.isQaAssistantQueryEnabled)()) {
                this.setQaMode(true);
            }
            // Keyboard shortcut + URL open/close. No-op on Node.
            (0, QaPanelUtil_1.installQaPanelShortcut)(this);
            var usageStatsUtil = new UsageStatsUtil_1.UsageStatsUtil(this.options);
            this.sendSdkInitAndUsageStatsEvents(usageStatsUtil);
            // initialize the sdk meta util
            new SDKMetaUtil_1.SDKMetaUtil(this.options);
            var resolvedLifecycleStatus = this.resolveLifecycleStatusAfterClientSetup();
            this.lifecycleStatus = resolvedLifecycleStatus;
            if (resolvedLifecycleStatus === SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_INIT_FAILED) {
                this.serviceContainer.stopPolling();
                this.stopBatchingAfterInitFailure();
            }
            else {
                this.serviceContainer.getLogManager().infoLog('CLIENT_INITIALIZED', {}, {});
            }
            return this;
        }
        catch (err) {
            // Setup failed. Keep the earlier behavior and record SDK_INIT_FAILED.
            this.lifecycleStatus = SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_INIT_FAILED;
            this.isSettingsValid = false;
            (_a = this.serviceContainer) === null || _a === void 0 ? void 0 : _a.stopPolling();
            this.stopBatchingAfterInitFailure();
            (_c = (_b = this.serviceContainer) === null || _b === void 0 ? void 0 : _b.getLogManager()) === null || _c === void 0 ? void 0 : _c.errorLog('EXECUTION_FAILED', {
                apiName: ApiEnum_1.ApiEnum.INIT,
                err: (0, FunctionUtil_1.getFormattedErrorMessage)(err),
            }, { an: ApiEnum_1.ApiEnum.INIT }, false);
        }
    }
    /**
     * Sends the SDK init event and usage stats event
     * @param usageStatsUtil - The usage stats util to use for sending the usage stats event
     */
    WingifyClient.prototype.sendSdkInitAndUsageStatsEvents = function (usageStatsUtil) {
        return __awaiter(this, void 0, void 0, function () {
            var settingsFetchTime, sdkInitTime, internalEventsThrottleService, isPanicModeActivated, usageStatsAccountId, err_1;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 8, , 9]);
                        settingsFetchTime = this.serviceContainer.getSettingsService().settingsFetchTime;
                        if (this.serviceContainer.getSettingsService().isSettingsProvidedInInit) {
                            // if settings are provided in init, then settings fetch time is 0
                            settingsFetchTime = 0;
                        }
                        sdkInitTime = Date.now() - this.serviceContainer.getSettingsService().startTimeForInit;
                        internalEventsThrottleService = this.serviceContainer.getInternalEventsThrottleService();
                        isPanicModeActivated = this.serviceContainer
                            .getPanicModeForcedRefreshControlService()
                            .isPanicModeActivated();
                        if (!(this.isSettingsValid && internalEventsThrottleService.shouldSendSdkInitEvent(this.originalSettings))) return [3 /*break*/, 4];
                        if (!isPanicModeActivated) return [3 /*break*/, 1];
                        this.serviceContainer
                            .getLogManager()
                            .infoLog('API_BLOCKED_BY_PANIC_MODE', { apiName: ApiEnum_1.ApiEnum.INIT }, { an: ApiEnum_1.ApiEnum.INIT });
                        return [3 /*break*/, 4];
                    case 1:
                        if (!this.options.shouldWaitForTrackingCalls) return [3 /*break*/, 3];
                        return [4 /*yield*/, (0, SdkInitAndUsageStatsUtil_1.sendSdkInitEvent)(this.serviceContainer)];
                    case 2:
                        _b.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        (0, SdkInitAndUsageStatsUtil_1.sendSdkInitEvent)(this.serviceContainer);
                        _b.label = 4;
                    case 4:
                        usageStatsAccountId = (_a = this.originalSettings) === null || _a === void 0 ? void 0 : _a.usageStatsAccountId;
                        if (!(usageStatsAccountId &&
                            internalEventsThrottleService.shouldSendUsageStatsEvent(this.originalSettings) &&
                            !isPanicModeActivated)) return [3 /*break*/, 7];
                        if (!this.options.shouldWaitForTrackingCalls) return [3 /*break*/, 6];
                        return [4 /*yield*/, (0, SdkInitAndUsageStatsUtil_1.sendSDKUsageStatsEvent)(usageStatsAccountId, this.serviceContainer, usageStatsUtil, settingsFetchTime, sdkInitTime)];
                    case 5:
                        _b.sent();
                        return [3 /*break*/, 7];
                    case 6:
                        (0, SdkInitAndUsageStatsUtil_1.sendSDKUsageStatsEvent)(usageStatsAccountId, this.serviceContainer, usageStatsUtil, settingsFetchTime, sdkInitTime);
                        _b.label = 7;
                    case 7: return [3 /*break*/, 9];
                    case 8:
                        err_1 = _b.sent();
                        this.serviceContainer
                            .getLogManager()
                            .error((0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.SDK_INIT_EVENT_FAILED, { err: (0, FunctionUtil_1.getFormattedErrorMessage)(err_1) }));
                        return [3 /*break*/, 9];
                    case 9: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Retrieves the value of a feature flag for a given feature key and context.
     * This method validates the feature key and context, ensures the settings are valid, and then uses the FlagApi to get the flag value.
     *
     * @param {string} featureKey - The key of the feature to retrieve.
     * @param {ContextModel} context - The context in which the feature flag is being retrieved, must include a valid user ID.
     * @returns {Promise<Flag>} - A promise that resolves to the feature flag value.
     */
    WingifyClient.prototype.getFlag = function (featureKey, context) {
        return __awaiter(this, void 0, void 0, function () {
            var apiName, deferredObject, uuid, errorReturnSchema, contextForEvaluation, heartbeat, userId, contextCopy, seed, contextModel, err_2;
            var _a, _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        apiName = ApiEnum_1.ApiEnum.GET_FLAG;
                        deferredObject = new PromiseUtil_1.Deferred();
                        try {
                            // Denied consent must not evaluate the flag or send troubleshooting logs for this user.
                            if ((0, ConsentUtil_1.shouldSkipUserApiDueToConsent)(context, apiName, this.serviceContainer)) {
                                // Callers still receive a flag object, with the feature turned off.
                                return [2 /*return*/, new GetFlag_1.Flag(false, (_a = context === null || context === void 0 ? void 0 : context.sessionId) !== null && _a !== void 0 ? _a : (0, FunctionUtil_1.getCurrentUnixTimestamp)(), null, new VariationModel_1.VariationModel())];
                            }
                            // Resolve uuid before API_CALLED so troubleshooting can apply the userIds filter
                            uuid = this.getUUIDFromContext(context, apiName);
                            //send debug event to Wingify if troubleshooting is enabled
                            this.serviceContainer.getLogManager().debugLog('API_CALLED', {
                                apiName: apiName,
                            }, { an: apiName, uuid: uuid, sId: (0, DataTypeUtil_1.isNumber)(context === null || context === void 0 ? void 0 : context.sessionId) ? context.sessionId : undefined });
                        }
                        catch (err) {
                            this.serviceContainer.getLogManager().errorLog('EXECUTION_FAILED', {
                                apiName: apiName,
                                err: (0, FunctionUtil_1.getFormattedErrorMessage)(err),
                            }, { an: ApiEnum_1.ApiEnum.GET_FLAG });
                            // return error return schema with null uuid
                            deferredObject.resolve(new GetFlag_1.Flag(false, (_b = context === null || context === void 0 ? void 0 : context.sessionId) !== null && _b !== void 0 ? _b : (0, FunctionUtil_1.getCurrentUnixTimestamp)(), null, new VariationModel_1.VariationModel()));
                            return [2 /*return*/, deferredObject.promise];
                        }
                        errorReturnSchema = new GetFlag_1.Flag(false, (_c = context === null || context === void 0 ? void 0 : context.sessionId) !== null && _c !== void 0 ? _c : (0, FunctionUtil_1.getCurrentUnixTimestamp)(), uuid, new VariationModel_1.VariationModel());
                        _d.label = 1;
                    case 1:
                        _d.trys.push([1, 7, , 8]);
                        // Validate featureKey is a string
                        if (!(0, DataTypeUtil_1.isString)(featureKey)) {
                            this.serviceContainer.getLogManager().errorLog('INVALID_PARAM', {
                                apiName: apiName,
                                key: 'featureKey',
                                type: (0, DataTypeUtil_1.getType)(featureKey),
                                correctType: 'string',
                            }, { an: ApiEnum_1.ApiEnum.GET_FLAG }, false);
                            throw new TypeError('TypeError: featureKey should be a string, got ' + (0, DataTypeUtil_1.getType)(featureKey));
                        }
                        // Validate settings are loaded and valid
                        if (!this.isSettingsValid) {
                            this.serviceContainer.getLogManager().errorLog('INVALID_SETTINGS_SCHEMA', {}, { an: ApiEnum_1.ApiEnum.GET_FLAG });
                            throw new Error('TypeError: Invalid Settings');
                        }
                        contextForEvaluation = this.applyPulsePreSegmentationIdentity(featureKey, context, apiName);
                        // get the uuid from the context
                        uuid = this.getUUIDFromContext(contextForEvaluation, apiName);
                        // Validate user ID is present in context
                        if (!contextForEvaluation || !contextForEvaluation.id) {
                            this.serviceContainer.getLogManager().errorLog('INVALID_CONTEXT_PASSED', {}, { an: ApiEnum_1.ApiEnum.GET_FLAG }, false);
                            throw new TypeError('TypeError: Invalid context');
                        }
                        if (!this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) return [3 /*break*/, 5];
                        this.serviceContainer
                            .getLogManager()
                            .infoLog('API_BLOCKED_BY_PANIC_MODE', { apiName: apiName }, { an: apiName, uuid: uuid, sId: (0, DataTypeUtil_1.isNumber)(context.sessionId) ? context.sessionId : undefined });
                        heartbeat = (0, NetworkUtil_1.sendPanicCollectHeartbeatRequest)(this.serviceContainer, {
                            id: String(context.id),
                            uuid: uuid,
                            sessionId: (0, DataTypeUtil_1.isNumber)(context.sessionId) ? context.sessionId : undefined,
                        });
                        if (!this.serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 3];
                        return [4 /*yield*/, heartbeat.catch(function () { return undefined; })];
                    case 2:
                        _d.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        void heartbeat.catch(function () { return undefined; });
                        _d.label = 4;
                    case 4:
                        deferredObject.resolve(errorReturnSchema);
                        return [2 /*return*/, deferredObject.promise];
                    case 5: return [4 /*yield*/, (0, UserIdUtil_1.getUserId)(contextForEvaluation.id, this.isAliasingEnabled, this.serviceContainer)];
                    case 6:
                        userId = _d.sent();
                        contextCopy = __assign({}, contextForEvaluation);
                        contextCopy.id = userId;
                        // check if the userId changed after aliasing, by comparing the original userId with the new userId
                        if (contextCopy.id !== contextForEvaluation.id) {
                            // if the userId changed, then we need to generate a new uuid
                            contextCopy.uuid = this.getUUIDFromContext(contextCopy, apiName);
                        }
                        else {
                            // if the userId didn't change, then we can use the existing uuid
                            contextCopy.uuid = uuid;
                        }
                        // Validate bucketingSeed: must be a non-empty, non-whitespace-only string
                        if ('bucketingSeed' in contextCopy) {
                            seed = contextCopy.bucketingSeed;
                            if (seed === undefined ||
                                seed === null ||
                                (0, DataTypeUtil_1.isNumber)(seed) ||
                                (0, DataTypeUtil_1.isObject)(seed) ||
                                (0, DataTypeUtil_2.isArray)(seed) ||
                                ((0, DataTypeUtil_1.isString)(seed) && seed.trim().length === 0)) {
                                this.serviceContainer.getLogManager().errorLog('INVALID_BUCKETING_SEED', {
                                    apiName: apiName,
                                    type: (0, DataTypeUtil_1.getType)(seed),
                                }, { an: ApiEnum_1.ApiEnum.GET_FLAG }, false);
                                delete contextCopy.bucketingSeed;
                            }
                        }
                        contextModel = new ContextModel_1.ContextModel().modelFromDictionary(contextCopy, this.options);
                        // QA panel needs the user who just called getFlag. No-op when qaMode is off.
                        (0, QaAssistantChannel_1.notifyQaUserContext)(this.serviceContainer, contextModel, {
                            api: ApiEnum_1.ApiEnum.GET_FLAG,
                            featureKey: featureKey,
                        });
                        GetFlag_1.FlagApi.get(featureKey, contextModel, this.serviceContainer)
                            .then(function (data) {
                            deferredObject.resolve(data);
                        })
                            .catch(function () {
                            deferredObject.resolve(errorReturnSchema);
                        });
                        return [3 /*break*/, 8];
                    case 7:
                        err_2 = _d.sent();
                        this.serviceContainer.getLogManager().errorLog('EXECUTION_FAILED', {
                            apiName: apiName,
                            err: (0, FunctionUtil_1.getFormattedErrorMessage)(err_2),
                        }, { an: ApiEnum_1.ApiEnum.GET_FLAG });
                        deferredObject.resolve(errorReturnSchema);
                        return [3 /*break*/, 8];
                    case 8: return [2 /*return*/, deferredObject.promise];
                }
            });
        });
    };
    /**
     * Evaluates multiple feature flags for a user and returns them keyed by feature key.
     * Impression and debugger calls are always sent, matching getFlag.
     *
     * @param flagNames - Feature keys to evaluate, or null/empty to evaluate all settings features.
     * @param context - User context; must include a valid user id.
     * @returns {Promise<Record<string, Flag>>} Evaluated flags keyed by feature key.
     */
    WingifyClient.prototype.getFlags = function (flagNames, context) {
        return __awaiter(this, void 0, void 0, function () {
            var shouldSendTrackingCalls, shouldSendMAU, shouldApplyLegacySuppression;
            return __generator(this, function (_a) {
                shouldSendTrackingCalls = true;
                shouldSendMAU = true;
                shouldApplyLegacySuppression = true;
                return [2 /*return*/, this.evaluateFlags(flagNames, context, ApiEnum_1.ApiEnum.GET_FLAGS, shouldSendTrackingCalls, shouldSendMAU, shouldApplyLegacySuppression)];
            });
        });
    };
    /**
     * Evaluates multiple feature flags without sending impression or debugger calls.
     * MAU usage tracking (`vwo_feTrackUsage`) is still sent when enabled for the account.
     * Call `Flag.exposeResult()` later to send deferred `vwo_variationShown` impressions.
     *
     * @param flagNames - Feature keys to evaluate, or null/empty to evaluate all settings features.
     * @param context - User context; must include a valid user id.
     * @returns {Promise<Record<string, Flag>>} Evaluated flags keyed by feature key.
     */
    WingifyClient.prototype.fetchFlags = function (flagNames, context) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                // Block live impressions, keep MAU on, and defer variationShown for exposeResult.
                return [2 /*return*/, this.evaluateFlags(flagNames, context, ApiEnum_1.ApiEnum.FETCH_FLAGS, false, true, false)];
            });
        });
    };
    /**
     * Shared validation and evaluation path for getFlags and fetchFlags.
     *
     * @param flagNames - Feature keys to evaluate, or null/empty to evaluate all settings features.
     * @param context - User context; must include a valid user id.
     * @param apiName - API name used for logging and debug metadata.
     * @param shouldSendTrackingCalls - When false, suppresses impression and debugger network calls.
     * @param shouldSendMAU - When false, suppresses MAU usage tracking calls.
     * @param shouldApplyLegacySuppression - When true, getFlags drops impressions. fetchFlags passes false so they are deferred.
     * @returns {Promise<Record<string, Flag>>} Evaluated flags keyed by feature key.
     */
    WingifyClient.prototype.evaluateFlags = function (flagNames, context, apiName, shouldSendTrackingCalls, shouldSendMAU, shouldApplyLegacySuppression) {
        return __awaiter(this, void 0, void 0, function () {
            var featureKeys, uuid, heartbeat, userId, baseContextCopy, seed, err_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 7, , 8]);
                        // Denied consent skips evaluation and must not upload troubleshooting logs for this user.
                        if ((0, ConsentUtil_1.shouldSkipUserApiDueToConsent)(context, apiName, this.serviceContainer)) {
                            featureKeys = this.isSettingsValid ? (0, GetFlags_1.resolveFlagKeys)(flagNames, this.settings) : flagNames;
                            return [2 /*return*/, this.buildDisabledFlags(featureKeys, context)];
                        }
                        uuid = this.getUUIDFromContext(context, apiName);
                        //send debug event to Wingify if troubleshooting is enabled
                        this.serviceContainer.getLogManager().debugLog('API_CALLED', {
                            apiName: apiName,
                        }, { an: apiName, uuid: uuid, sId: (0, DataTypeUtil_1.isNumber)(context === null || context === void 0 ? void 0 : context.sessionId) ? context.sessionId : undefined });
                        // Computed before later throws so error metadata can still identify the user.
                        if (!this.isSettingsValid) {
                            this.serviceContainer.getLogManager().errorLog('INVALID_SETTINGS_SCHEMA', {}, { an: apiName }, false);
                            throw new Error('TypeError: Invalid Settings');
                        }
                        if (!context || !context.id) {
                            this.serviceContainer.getLogManager().errorLog('INVALID_CONTEXT_PASSED', {}, { an: apiName }, false);
                            throw new TypeError('TypeError: Invalid context');
                        }
                        if (!this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) return [3 /*break*/, 4];
                        this.serviceContainer
                            .getLogManager()
                            .infoLog('API_BLOCKED_BY_PANIC_MODE', { apiName: apiName }, { an: apiName, uuid: uuid, sId: (0, DataTypeUtil_1.isNumber)(context.sessionId) ? context.sessionId : undefined });
                        heartbeat = (0, NetworkUtil_1.sendPanicCollectHeartbeatRequest)(this.serviceContainer, {
                            id: String(context.id),
                            uuid: uuid,
                            sessionId: (0, DataTypeUtil_1.isNumber)(context.sessionId) ? context.sessionId : undefined,
                        });
                        if (!this.serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 2];
                        return [4 /*yield*/, heartbeat.catch(function () { return undefined; })];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        void heartbeat.catch(function () { return undefined; });
                        _a.label = 3;
                    case 3: 
                    // Callers still get one disabled flag per requested key.
                    return [2 /*return*/, this.buildDisabledFlags(flagNames, context)];
                    case 4: return [4 /*yield*/, (0, UserIdUtil_1.getUserId)(context.id, this.isAliasingEnabled, this.serviceContainer)];
                    case 5:
                        userId = _a.sent();
                        baseContextCopy = __assign({}, context);
                        baseContextCopy.id = userId;
                        // A replaced id needs a new uuid. The original uuid stays when the id did not change.
                        if (baseContextCopy.id !== context.id) {
                            baseContextCopy.uuid = this.getUUIDFromContext(baseContextCopy, apiName);
                        }
                        else {
                            baseContextCopy.uuid = uuid;
                        }
                        if ('bucketingSeed' in baseContextCopy) {
                            seed = baseContextCopy.bucketingSeed;
                            if (seed === undefined ||
                                seed === null ||
                                (0, DataTypeUtil_1.isNumber)(seed) ||
                                (0, DataTypeUtil_1.isObject)(seed) ||
                                (0, DataTypeUtil_2.isArray)(seed) ||
                                ((0, DataTypeUtil_1.isString)(seed) && seed.trim().length === 0)) {
                                this.serviceContainer.getLogManager().errorLog('INVALID_BUCKETING_SEED', {
                                    apiName: apiName,
                                    type: (0, DataTypeUtil_1.getType)(seed),
                                }, { an: apiName }, false);
                                delete baseContextCopy.bucketingSeed;
                            }
                        }
                        return [4 /*yield*/, GetFlags_1.GetFlagsApi.get(flagNames, baseContextCopy, this.serviceContainer, this.options, shouldSendTrackingCalls, shouldSendMAU, shouldApplyLegacySuppression)];
                    case 6: return [2 /*return*/, _a.sent()];
                    case 7:
                        err_3 = _a.sent();
                        this.serviceContainer.getLogManager().errorLog('EXECUTION_FAILED', {
                            apiName: apiName,
                            err: (0, FunctionUtil_1.getFormattedErrorMessage)(err_3),
                        }, { an: apiName });
                        // Callers always receive a map, even when validation or evaluation throws.
                        return [2 /*return*/, this.buildDisabledFlags(flagNames, context)];
                    case 8: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Builds disabled flags for the requested keys after validation or execution failure.
     *
     * @param flagNames - Requested feature keys from the caller.
     * @param context - Raw caller context used to populate flag metadata.
     * @returns {Record<string, Flag>} Disabled flags keyed by requested feature key.
     */
    WingifyClient.prototype.buildDisabledFlags = function (flagNames, context) {
        var _a, _b, _c;
        // Drop blank keys so the map only contains flags the caller can look up.
        var featureKeys = (_a = flagNames === null || flagNames === void 0 ? void 0 : flagNames.filter(function (featureKey) { return featureKey === null || featureKey === void 0 ? void 0 : featureKey.trim(); })) !== null && _a !== void 0 ? _a : [];
        if (!featureKeys.length) {
            return {};
        }
        // One shared disabled flag is enough because nothing here is mutated per key.
        var sessionId = (_b = context === null || context === void 0 ? void 0 : context.sessionId) !== null && _b !== void 0 ? _b : (0, FunctionUtil_1.getCurrentUnixTimestamp)();
        var uuid = (_c = context === null || context === void 0 ? void 0 : context.uuid) !== null && _c !== void 0 ? _c : '';
        var disabledFlag = new GetFlag_1.Flag(false, sessionId, uuid, new VariationModel_1.VariationModel());
        return Object.fromEntries(featureKeys.map(function (featureKey) { return [featureKey, disabledFlag]; }));
    };
    /**
     * Tracks an event with specified properties and context.
     * This method validates the types of the inputs and ensures the settings and user context are valid before proceeding.
     *
     * @param {string} eventName - The name of the event to track.
     * @param {ContextModel} context - The context in which the event is being tracked, must include a valid user ID.
     * @param {Record<string, dynamic>} eventProperties - The properties associated with the event.
     * @returns {Promise<Record<string, boolean>>} - A promise that resolves to the result of the tracking operation.
     */
    WingifyClient.prototype.trackEvent = function (eventName_1, context_1) {
        return __awaiter(this, arguments, void 0, function (eventName, context, eventProperties) {
            var apiName, deferredObject, apiCalledUuid, contextForEvaluation, userUuid, heartbeat, userId, contextCopy, contextModel, err_4;
            var _a, _b, _c;
            if (eventProperties === void 0) { eventProperties = {}; }
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        apiName = ApiEnum_1.ApiEnum.TRACK_EVENT;
                        deferredObject = new PromiseUtil_1.Deferred();
                        _d.label = 1;
                    case 1:
                        _d.trys.push([1, 7, , 8]);
                        // Denied consent skips the event and must not upload troubleshooting logs for this user.
                        if ((0, ConsentUtil_1.shouldSkipUserApiDueToConsent)(context, apiName, this.serviceContainer)) {
                            return [2 /*return*/, (_a = {}, _a[eventName] = false, _a)];
                        }
                        apiCalledUuid = (context === null || context === void 0 ? void 0 : context.id) ? this.getUUIDFromContext(context, apiName) : undefined;
                        this.serviceContainer.getLogManager().debugLog('API_CALLED', {
                            apiName: apiName,
                        }, {
                            an: apiName,
                            uuid: apiCalledUuid,
                            sId: (0, DataTypeUtil_1.isNumber)(context === null || context === void 0 ? void 0 : context.sessionId) ? context.sessionId : undefined,
                        });
                        // Validate eventName is a string
                        if (!(0, DataTypeUtil_1.isString)(eventName)) {
                            this.serviceContainer.getLogManager().errorLog('INVALID_PARAM', {
                                apiName: apiName,
                                key: 'eventName',
                                type: (0, DataTypeUtil_1.getType)(eventName),
                                correctType: 'string',
                            }, { an: ApiEnum_1.ApiEnum.TRACK_EVENT }, false);
                            throw new TypeError('TypeError: Event-name should be a string, got ' + (0, DataTypeUtil_1.getType)(eventName));
                        }
                        // Validate eventProperties is an object
                        if (!(0, DataTypeUtil_1.isObject)(eventProperties)) {
                            this.serviceContainer.getLogManager().errorLog('INVALID_PARAM', {
                                apiName: apiName,
                                key: 'eventProperties',
                                type: (0, DataTypeUtil_1.getType)(eventProperties),
                                correctType: 'object',
                            }, { an: ApiEnum_1.ApiEnum.TRACK_EVENT }, false);
                            throw new TypeError('TypeError: eventProperties should be an object, got ' + (0, DataTypeUtil_1.getType)(eventProperties));
                        }
                        // Validate settings are loaded and valid
                        if (!this.isSettingsValid) {
                            this.serviceContainer.getLogManager().errorLog('INVALID_SETTINGS_SCHEMA', {}, { an: ApiEnum_1.ApiEnum.TRACK_EVENT });
                            throw new Error('TypeError: Invalid Settings');
                        }
                        contextForEvaluation = this.applyPulseCookieIdentity(context, apiName);
                        // Validate user ID is present in context
                        if (!contextForEvaluation || !contextForEvaluation.id) {
                            this.serviceContainer
                                .getLogManager()
                                .errorLog('INVALID_CONTEXT_PASSED', {}, { an: ApiEnum_1.ApiEnum.TRACK_EVENT }, false);
                            throw new TypeError('TypeError: Invalid context');
                        }
                        if (!this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) return [3 /*break*/, 5];
                        userUuid = this.getUUIDFromContext(contextForEvaluation, apiName);
                        this.serviceContainer.getLogManager().infoLog('API_BLOCKED_BY_PANIC_MODE', { apiName: apiName }, {
                            an: apiName,
                            uuid: userUuid,
                            sId: (0, DataTypeUtil_1.isNumber)(contextForEvaluation.sessionId) ? contextForEvaluation.sessionId : undefined,
                        });
                        heartbeat = (0, NetworkUtil_1.sendPanicCollectHeartbeatRequest)(this.serviceContainer, {
                            id: String(contextForEvaluation.id),
                            uuid: userUuid,
                            sessionId: (0, DataTypeUtil_1.isNumber)(contextForEvaluation.sessionId) ? contextForEvaluation.sessionId : undefined,
                        });
                        if (!this.serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 3];
                        return [4 /*yield*/, heartbeat.catch(function () { return undefined; })];
                    case 2:
                        _d.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        void heartbeat.catch(function () { return undefined; });
                        _d.label = 4;
                    case 4:
                        deferredObject.resolve((_b = {}, _b[eventName] = false, _b));
                        return [2 /*return*/, deferredObject.promise];
                    case 5: return [4 /*yield*/, (0, UserIdUtil_1.getUserId)(contextForEvaluation.id, this.isAliasingEnabled, this.serviceContainer)];
                    case 6:
                        userId = _d.sent();
                        contextCopy = __assign({}, contextForEvaluation);
                        contextCopy.id = userId;
                        // set uuid in the context copy
                        contextCopy.uuid = this.getUUIDFromContext(contextCopy, apiName);
                        contextModel = new ContextModel_1.ContextModel().modelFromDictionary(contextCopy, this.options);
                        // Proceed with tracking the event
                        new TrackEvent_1.TrackApi()
                            .track(this.serviceContainer, eventName, contextModel, eventProperties)
                            .then(function (data) {
                            deferredObject.resolve(data);
                        })
                            .catch(function () {
                            var _a;
                            deferredObject.resolve((_a = {}, _a[eventName] = false, _a));
                        });
                        return [3 /*break*/, 8];
                    case 7:
                        err_4 = _d.sent();
                        // Log any errors encountered during the operation
                        this.serviceContainer.getLogManager().errorLog('EXECUTION_FAILED', {
                            apiName: apiName,
                            err: (0, FunctionUtil_1.getFormattedErrorMessage)(err_4),
                        }, { an: ApiEnum_1.ApiEnum.TRACK_EVENT });
                        deferredObject.resolve((_c = {}, _c[eventName] = false, _c));
                        return [3 /*break*/, 8];
                    case 8: return [2 /*return*/, deferredObject.promise];
                }
            });
        });
    };
    /**
     * Sets an attribute or multiple attributes for a user in the provided context.
     * This method validates the types of the inputs before proceeding with the API call.
     * There are two cases handled:
     * 1. When attributes are passed as a map (key-value pairs).
     * 2. When a single attribute (key-value) is passed.
     *
     * @param {string | Record<string, boolean | string | number>} attributeOrAttributes - Either a single attribute key (string) and value (boolean | string | number),
     *                                                                                        or a map of attributes with keys and values (boolean | string | number).
     * @param {boolean | string | number | Record<string, any>} [attributeValueOrContext] - The value for the attribute in case of a single attribute, or the context when multiple attributes are passed.
     * @param {Record<string, any>} [context] - The context which must include a valid user ID. This is required if multiple attributes are passed.
     */
    WingifyClient.prototype.setAttribute = function (attributeOrAttributes, attributeValueOrContext, context) {
        return __awaiter(this, void 0, void 0, function () {
            var apiName, contextForConsentCheck, apiCalledUuid, attributes, contextForEvaluation, userUuid, heartbeat, userId, contextCopy, contextModel, attributeKey, attributeValue, contextForEvaluation, userUuid, heartbeat, userId, contextCopy, contextModel, attributeMap, err_5;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        apiName = ApiEnum_1.ApiEnum.SET_ATTRIBUTE;
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 16, , 17]);
                        contextForConsentCheck = (0, DataTypeUtil_1.isObject)(attributeOrAttributes)
                            ? (context !== null && context !== void 0 ? context : attributeValueOrContext)
                            : context;
                        // Denied consent skips the attribute write and clears stored decisions for this user.
                        if ((0, ConsentUtil_1.shouldSkipUserApiDueToConsent)(contextForConsentCheck, apiName, this.serviceContainer)) {
                            return [2 /*return*/];
                        }
                        if (!(0, DataTypeUtil_1.isObject)(attributeOrAttributes)) return [3 /*break*/, 8];
                        // If we have only two arguments (attributeMap and context), resolve context before API_CALLED
                        if (!context && attributeValueOrContext) {
                            context = attributeValueOrContext; // Assign context explicitly
                        }
                        apiCalledUuid = (context === null || context === void 0 ? void 0 : context.id) ? this.getUUIDFromContext(context, apiName) : undefined;
                        this.serviceContainer.getLogManager().debugLog('API_CALLED', {
                            apiName: apiName,
                        }, {
                            an: apiName,
                            uuid: apiCalledUuid,
                            sId: (0, DataTypeUtil_1.isNumber)(context === null || context === void 0 ? void 0 : context.sessionId) ? context.sessionId : undefined,
                        });
                        if (Object.entries(attributeOrAttributes).length < 1) {
                            throw new TypeError('TypeError: Attributes should be an object containing at least 1 key-value pair');
                        }
                        attributes = attributeOrAttributes;
                        // Validate attributes is an object
                        if (!(0, DataTypeUtil_1.isObject)(attributes)) {
                            throw new TypeError('TypeError: attributes should be an object containing key-value pairs');
                        }
                        // Validate that each attribute value is of a supported type
                        Object.entries(attributes).forEach(function (_a) {
                            var key = _a[0], value = _a[1];
                            if (typeof value !== 'boolean' && typeof value !== 'string' && typeof value !== 'number') {
                                throw new TypeError("Invalid attribute type for key \"".concat(key, "\". Expected boolean, string or number, but got ").concat((0, DataTypeUtil_1.getType)(value)));
                            }
                            // Reject arrays and objects explicitly
                            if (Array.isArray(value) || (typeof value === 'object' && value !== null)) {
                                throw new TypeError("Invalid attribute value for key \"".concat(key, "\". Arrays and objects are not supported."));
                            }
                        });
                        contextForEvaluation = this.applyPulseCookieIdentity(context, apiName);
                        // Validate user ID is present in context
                        if (!contextForEvaluation || !contextForEvaluation.id) {
                            this.serviceContainer
                                .getLogManager()
                                .errorLog('INVALID_CONTEXT_PASSED', {}, { an: ApiEnum_1.ApiEnum.SET_ATTRIBUTE }, false);
                            throw new TypeError('TypeError: Invalid context');
                        }
                        if (!this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) return [3 /*break*/, 5];
                        userUuid = this.getUUIDFromContext(contextForEvaluation, apiName);
                        this.serviceContainer.getLogManager().infoLog('API_BLOCKED_BY_PANIC_MODE', { apiName: apiName }, {
                            an: apiName,
                            uuid: userUuid,
                            sId: (0, DataTypeUtil_1.isNumber)(contextForEvaluation.sessionId) ? contextForEvaluation.sessionId : undefined,
                        });
                        heartbeat = (0, NetworkUtil_1.sendPanicCollectHeartbeatRequest)(this.serviceContainer, {
                            id: String(contextForEvaluation.id),
                            uuid: userUuid,
                            sessionId: (0, DataTypeUtil_1.isNumber)(contextForEvaluation.sessionId) ? contextForEvaluation.sessionId : undefined,
                        });
                        if (!this.serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 3];
                        return [4 /*yield*/, heartbeat.catch(function () { return undefined; })];
                    case 2:
                        _b.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        void heartbeat.catch(function () { return undefined; });
                        _b.label = 4;
                    case 4: return [2 /*return*/];
                    case 5: return [4 /*yield*/, (0, UserIdUtil_1.getUserId)(contextForEvaluation.id, this.isAliasingEnabled, this.serviceContainer)];
                    case 6:
                        userId = _b.sent();
                        contextCopy = __assign({}, contextForEvaluation);
                        contextCopy.id = userId;
                        // set uuid in the context copy
                        contextCopy.uuid = this.getUUIDFromContext(contextCopy, apiName);
                        contextModel = new ContextModel_1.ContextModel().modelFromDictionary(contextCopy, this.options);
                        // Proceed with setting the attributes if validation is successful
                        return [4 /*yield*/, new SetAttribute_1.SetAttributeApi().setAttribute(this.serviceContainer, attributes, contextModel)];
                    case 7:
                        // Proceed with setting the attributes if validation is successful
                        _b.sent();
                        return [3 /*break*/, 15];
                    case 8:
                        attributeKey = attributeOrAttributes;
                        attributeValue = attributeValueOrContext;
                        // Validate attributeKey is a string
                        if (!(0, DataTypeUtil_1.isString)(attributeKey)) {
                            throw new TypeError('attributeKey should be a string');
                        }
                        // Validate attributeValue is of valid type
                        if (!(0, DataTypeUtil_1.isBoolean)(attributeValue) && !(0, DataTypeUtil_1.isString)(attributeValue) && !(0, DataTypeUtil_1.isNumber)(attributeValue)) {
                            throw new TypeError('attributeValue should be a boolean, string, or number');
                        }
                        contextForEvaluation = this.applyPulseCookieIdentity(context, apiName);
                        // Validate user ID is present in context
                        if (!contextForEvaluation || !contextForEvaluation.id) {
                            throw new TypeError('Invalid context');
                        }
                        if (!this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) return [3 /*break*/, 12];
                        userUuid = this.getUUIDFromContext(contextForEvaluation, apiName);
                        this.serviceContainer.getLogManager().infoLog('API_BLOCKED_BY_PANIC_MODE', { apiName: apiName }, {
                            an: apiName,
                            uuid: userUuid,
                            sId: (0, DataTypeUtil_1.isNumber)(contextForEvaluation.sessionId) ? contextForEvaluation.sessionId : undefined,
                        });
                        heartbeat = (0, NetworkUtil_1.sendPanicCollectHeartbeatRequest)(this.serviceContainer, {
                            id: String(contextForEvaluation.id),
                            uuid: userUuid,
                            sessionId: (0, DataTypeUtil_1.isNumber)(contextForEvaluation.sessionId) ? contextForEvaluation.sessionId : undefined,
                        });
                        if (!this.serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 10];
                        return [4 /*yield*/, heartbeat.catch(function () { return undefined; })];
                    case 9:
                        _b.sent();
                        return [3 /*break*/, 11];
                    case 10:
                        void heartbeat.catch(function () { return undefined; });
                        _b.label = 11;
                    case 11: return [2 /*return*/];
                    case 12: return [4 /*yield*/, (0, UserIdUtil_1.getUserId)(contextForEvaluation.id, this.isAliasingEnabled, this.serviceContainer)];
                    case 13:
                        userId = _b.sent();
                        contextCopy = __assign({}, contextForEvaluation);
                        contextCopy.id = userId;
                        // Keep web uuid aligned with trackEvent and bulk setAttribute when id is a SmartCode visitor
                        contextCopy.uuid = this.getUUIDFromContext(contextCopy, apiName);
                        contextModel = new ContextModel_1.ContextModel().modelFromDictionary(contextCopy, this.options);
                        attributeMap = (_a = {}, _a[attributeKey] = attributeValue, _a);
                        // Proceed with setting the attribute map if validation is successful
                        return [4 /*yield*/, new SetAttribute_1.SetAttributeApi().setAttribute(this.serviceContainer, attributeMap, contextModel)];
                    case 14:
                        // Proceed with setting the attribute map if validation is successful
                        _b.sent();
                        _b.label = 15;
                    case 15: return [3 /*break*/, 17];
                    case 16:
                        err_5 = _b.sent();
                        this.serviceContainer.getLogManager().errorLog('EXECUTION_FAILED', {
                            apiName: apiName,
                            err: (0, FunctionUtil_1.getFormattedErrorMessage)(err_5),
                        }, { an: ApiEnum_1.ApiEnum.SET_ATTRIBUTE });
                        return [3 /*break*/, 17];
                    case 17: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Updates the settings by fetching the latest settings from the Wingify server.
     * @param settings - The settings to update.
     * @param isViaWebhook - Whether to fetch the settings from the webhook endpoint.
     * @returns Promise<void>
     */
    WingifyClient.prototype.updateSettings = function (settings_1) {
        return __awaiter(this, arguments, void 0, function (settings, isViaWebhook, isRefreshFromPanicClear, controlApplyMode) {
            var apiName, settingsToUpdate, _a, normalizedSettings, panicService, serverSettings, qaOverride, settingsToApply, resolvedControlApplyMode, err_6;
            var _b;
            if (isViaWebhook === void 0) { isViaWebhook = true; }
            if (isRefreshFromPanicClear === void 0) { isRefreshFromPanicClear = false; }
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        apiName = ApiEnum_1.ApiEnum.UPDATE_SETTINGS;
                        _c.label = 1;
                    case 1:
                        _c.trys.push([1, 5, , 6]);
                        this.serviceContainer.getLogManager().debugLog('API_CALLED', { apiName: apiName }, { an: apiName });
                        if (!(!settings || Object.keys(settings).length === 0)) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.serviceContainer.getSettingsService().fetchSettings(isViaWebhook, apiName)];
                    case 2:
                        _a = _c.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        _a = settings;
                        _c.label = 4;
                    case 4:
                        settingsToUpdate = _a;
                        normalizedSettings = this.serviceContainer.getSettingsService().normalizeSettings(settingsToUpdate);
                        // validate settings schema
                        if (!new SettingsSchemaValidation_1.SettingsSchema().isSettingsValid(normalizedSettings)) {
                            throw new Error('TypeError: Invalid Settings schema');
                        }
                        panicService = this.serviceContainer.getPanicModeForcedRefreshControlService();
                        if (!panicService.shouldApplySettingsSnapshot(normalizedSettings)) {
                            this.serviceContainer.getLogManager().infoLog('SETTINGS_UPDATE_SKIPPED_STALE', {
                                timestamp: (_b = normalizedSettings === null || normalizedSettings === void 0 ? void 0 : normalizedSettings.lastUpdatedOn) !== null && _b !== void 0 ? _b : normalizedSettings === null || normalizedSettings === void 0 ? void 0 : normalizedSettings.version,
                            }, {});
                            return [2 /*return*/]; // Skip applying stale settings
                        }
                        serverSettings = (0, FunctionUtil_1.cloneObject)(normalizedSettings);
                        qaOverride = this.serviceContainer.isQaMode() ? (0, QaSettingsOverrideUtil_1.getLastQaOverride)() : undefined;
                        settingsToApply = qaOverride != null ? (0, QaSettingsOverrideUtil_1.applyQaSettingsOverride)(serverSettings, qaOverride) || serverSettings : serverSettings;
                        // set the settings on the client instance
                        (0, SettingsUtil_1.setSettingsAndAddCampaignsToRules)(settingsToApply, this.wingifyClientInstance, this.serviceContainer.getLogManager(), qaOverride != null);
                        if (qaOverride != null) {
                            this.wingifyClientInstance.originalSettings = serverSettings;
                        }
                        this.serviceContainer.setSettings(this.wingifyClientInstance.settings);
                        this.serviceContainer.setOriginalSettingsDocument(this.wingifyClientInstance.originalSettings);
                        this.serviceContainer.injectServiceContainer(this.serviceContainer);
                        resolvedControlApplyMode = controlApplyMode !== null && controlApplyMode !== void 0 ? controlApplyMode : (settings && Object.keys(settings).length > 0 && !isViaWebhook
                            ? PanicModeForcedRefreshControlService_1.SettingsControlApplyMode.POLLING
                            : PanicModeForcedRefreshControlService_1.SettingsControlApplyMode.APPLY);
                        this.handleSettingsControlFlags(normalizedSettings, resolvedControlApplyMode);
                        if (!isRefreshFromPanicClear) {
                            this.serviceContainer.getLogManager().infoLog('SETTINGS_UPDATED', { apiName: apiName, isViaWebhook: isViaWebhook }, { an: apiName });
                        }
                        // Refresh the QA panel catalog after settings change. No-op if QA is closed.
                        (0, QaAccountFlagsUtil_1.sendQaAccountFlags)(this.serviceContainer.getLogManager(), this.wingifyClientInstance.settings, this.wingifyClientInstance.originalSettings);
                        return [3 /*break*/, 6];
                    case 5:
                        err_6 = _c.sent();
                        this.serviceContainer.getLogManager().errorLog('UPDATING_CLIENT_INSTANCE_FAILED_WHEN_WEBHOOK_TRIGGERED', {
                            apiName: apiName,
                            isViaWebhook: isViaWebhook,
                            err: (0, FunctionUtil_1.getFormattedErrorMessage)(err_6),
                        }, { an: ApiEnum_1.ApiEnum.UPDATE_SETTINGS });
                        return [3 /*break*/, 6];
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Apply a QA-mutated settings object to live settings only.
     *
     * `preserveOriginalSettings=true` so the server snapshot is not overwritten.
     * Returns false if the schema is invalid — the panel must not treat that as
     * a successful force. Never throws.
     */
    WingifyClient.prototype.applyQaMutatedSettings = function (settings) {
        try {
            var normalizedSettings = this.serviceContainer.getSettingsService().normalizeSettings(settings);
            if (!new SettingsSchemaValidation_1.SettingsSchema().isSettingsValid(normalizedSettings)) {
                this.serviceContainer.getLogManager().errorLog('INVALID_SETTINGS_SCHEMA', {}, { an: ApiEnum_1.ApiEnum.UPDATE_SETTINGS });
                return false;
            }
            var client = this.wingifyClientInstance || this;
            (0, SettingsUtil_1.setSettingsAndAddCampaignsToRules)(normalizedSettings, client, this.serviceContainer.getLogManager(), true);
            this.serviceContainer.setSettings(client.settings);
            this.serviceContainer.setOriginalSettingsDocument(client.originalSettings);
            this.serviceContainer.injectServiceContainer(this.serviceContainer);
            (0, QaAccountFlagsUtil_1.sendQaAccountFlags)(this.serviceContainer.getLogManager(), client.settings, client.originalSettings);
            return true;
        }
        catch (_a) {
            // QA changes must not crash the SDK.
            return false;
        }
    };
    /**
     * True while the QA assistant is open (qaMode on ServiceContainer).
     */
    WingifyClient.prototype.isQaMode = function () {
        return this.serviceContainer.isQaMode();
    };
    /**
     * Turn QA mode on or off. QaPanelUtil calls this when the panel opens or closes.
     *
     * On:
     * 1. Stop settings polling.
     * 2. If a force is saved (memory or localStorage), re-apply it on originalSettings.
     * 3. Send the flag catalog to the panel.
     *
     * Off:
     * 1. Clear QA event buffers.
     * 2. Deactivate the force, but keep a one-shot "skip stored decision" so a
     *    QA-era cached variation cannot win if close happens without reload.
     * 3. Put originalSettings back on live settings.
     *
     * Never throws.
     */
    WingifyClient.prototype.setQaMode = function (enabled) {
        try {
            if (!enabled && !this.serviceContainer.isQaMode()) {
                return;
            }
            this.serviceContainer.setQaMode(enabled);
            if (enabled) {
                this.serviceContainer.stopPolling();
                // Reload after a force: localStorage still has the payload. Apply it again.
                var storedOverride = (0, QaSettingsOverrideUtil_1.getLastQaOverride)();
                if (storedOverride) {
                    var mutated = (0, QaSettingsOverrideUtil_1.applyQaSettingsOverride)(this.originalSettings, storedOverride);
                    if (mutated) {
                        if (this.applyQaMutatedSettings(mutated) === false) {
                            (0, QaSettingsOverrideUtil_1.discardFailedQaOverride)();
                            (0, QaAccountFlagsUtil_1.sendQaAccountFlags)(this.serviceContainer.getLogManager(), this.settings, this.originalSettings);
                            return;
                        }
                        (0, QaSettingsOverrideUtil_1.notifyQaHostSettingsUpdated)(storedOverride);
                        return;
                    }
                }
                (0, QaAccountFlagsUtil_1.sendQaAccountFlags)(this.serviceContainer.getLogManager(), this.settings, this.originalSettings);
                return;
            }
            // Close: drop panel buffers and restore server settings.
            (0, QaAssistantChannel_1.clearQaEventBuffer)();
            (0, QaSettingsOverrideUtil_1.deactivateQaSettingsOverride)();
            if (this.originalSettings) {
                this.applyQaMutatedSettings((0, FunctionUtil_1.cloneObject)(this.originalSettings));
            }
            else {
                (0, QaAccountFlagsUtil_1.sendQaAccountFlags)(this.serviceContainer.getLogManager(), this.settings, this.originalSettings);
            }
            (0, QaSettingsOverrideUtil_1.notifyQaHostSettingsUpdated)();
        }
        catch (_a) {
            // Turning QA mode on or off must not break the page.
        }
    };
    /**
     * Flushes the events manually from the batch events queue
     */
    WingifyClient.prototype.flushEvents = function () {
        return __awaiter(this, void 0, void 0, function () {
            var apiName, promises, storageService, flushResult, err_7;
            var _this = this;
            var _a, _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        apiName = ApiEnum_1.ApiEnum.FLUSH_EVENTS;
                        _d.label = 1;
                    case 1:
                        _d.trys.push([1, 3, , 4]);
                        this.serviceContainer.getLogManager().debugLog('API_CALLED', { apiName: apiName }, { an: apiName });
                        if (this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) {
                            this.serviceContainer.getLogManager().infoLog('API_BLOCKED_BY_PANIC_MODE', { apiName: apiName }, { an: apiName });
                            return [2 /*return*/, { status: 'error', events: [] }];
                        }
                        if (!this.serviceContainer.getBatchEventsQueue()) {
                            this.serviceContainer.getLogManager().errorLog('BATCHING_NOT_ENABLED', {}, { an: ApiEnum_1.ApiEnum.FLUSH_EVENTS });
                            return [2 /*return*/, { status: 'error', events: [] }];
                        }
                        promises = [this.serviceContainer.getBatchEventsQueue().flushAndClearTimer()];
                        if (((_a = this.options) === null || _a === void 0 ? void 0 : _a.edgeConfig) &&
                            Object.keys(this.options.edgeConfig).length > 0 &&
                            ((_b = this.options) === null || _b === void 0 ? void 0 : _b.accountId) &&
                            ((_c = this.options) === null || _c === void 0 ? void 0 : _c.sdkKey)) {
                            storageService = new StorageService_1.StorageService(this.serviceContainer);
                            promises.push(storageService
                                .setFreshSettingsInStorage(parseInt(this.options.accountId), this.options.sdkKey)
                                .catch(function (error) {
                                _this.serviceContainer
                                    .getLogManager()
                                    .errorLog('ERROR_STORING_SETTINGS_IN_STORAGE', { err: (0, FunctionUtil_1.getFormattedErrorMessage)(error) }, { an: ApiEnum_1.ApiEnum.FLUSH_EVENTS });
                                // by returning undefined, we are swallowing the error intentionally to avoid the promise from rejecting
                                return undefined;
                            }));
                        }
                        return [4 /*yield*/, Promise.all(promises)];
                    case 2:
                        flushResult = (_d.sent())[0];
                        return [2 /*return*/, flushResult];
                    case 3:
                        err_7 = _d.sent();
                        this.serviceContainer
                            .getLogManager()
                            .errorLog('EXECUTION_FAILED', { apiName: apiName, err: (0, FunctionUtil_1.getFormattedErrorMessage)(err_7) }, { an: ApiEnum_1.ApiEnum.FLUSH_EVENTS });
                        return [2 /*return*/, { status: 'error', events: [] }];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Sets alias for a given user ID
     * @param contextOrUserId - The context containing user ID or the user ID directly
     * @param aliasId - The alias identifier to set
     * @returns Promise<boolean> - Returns true if successful, false otherwise
     */
    WingifyClient.prototype.setAlias = function (contextOrUserId, aliasId) {
        return __awaiter(this, void 0, void 0, function () {
            var apiName, aliasContextForLog, apiCalledUuid, userId, rawUserId, aliasContext, userUuid, sessionId, heartbeat, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        apiName = ApiEnum_1.ApiEnum.SET_ALIAS;
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 7, , 8]);
                        // A raw user id string has no consent field. Only a context object can deny consent.
                        if (!(0, DataTypeUtil_1.isString)(contextOrUserId) &&
                            (0, ConsentUtil_1.shouldSkipUserApiDueToConsent)(contextOrUserId, apiName, this.serviceContainer)) {
                            return [2 /*return*/, false];
                        }
                        aliasContextForLog = (0, DataTypeUtil_1.isString)(contextOrUserId) ? { id: contextOrUserId.trim() } : contextOrUserId;
                        apiCalledUuid = (aliasContextForLog === null || aliasContextForLog === void 0 ? void 0 : aliasContextForLog.id) ? this.getUUIDFromContext(aliasContextForLog, apiName) : undefined;
                        this.serviceContainer.getLogManager().debugLog('API_CALLED', {
                            apiName: apiName,
                        }, {
                            an: apiName,
                            uuid: apiCalledUuid,
                            sId: !(0, DataTypeUtil_1.isString)(contextOrUserId) && (0, DataTypeUtil_1.isNumber)(contextOrUserId === null || contextOrUserId === void 0 ? void 0 : contextOrUserId.sessionId) ? contextOrUserId.sessionId : undefined,
                        });
                        if (!this.isAliasingEnabled) {
                            this.serviceContainer.getLogManager().errorLog('ALIAS_CALLED_BUT_NOT_PASSED', {}, { an: ApiEnum_1.ApiEnum.SET_ALIAS });
                            return [2 /*return*/, false];
                        }
                        if (!this.serviceContainer.getSettingsService().isGatewayServiceProvided) {
                            this.serviceContainer.getLogManager().errorLog('INVALID_GATEWAY_URL', {}, { an: ApiEnum_1.ApiEnum.SET_ALIAS });
                            return [2 /*return*/, false];
                        }
                        if (!aliasId) {
                            throw new TypeError('TypeError: Invalid aliasId');
                        }
                        if ((0, DataTypeUtil_2.isArray)(aliasId)) {
                            throw new TypeError('TypeError: aliasId cannot be an array');
                        }
                        // trim aliasId before going forward
                        aliasId = aliasId.trim();
                        userId = void 0;
                        rawUserId = typeof contextOrUserId === 'string' ? contextOrUserId.trim() : contextOrUserId.id.trim();
                        if (!this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) return [3 /*break*/, 5];
                        aliasContext = (0, DataTypeUtil_1.isString)(contextOrUserId) ? { id: rawUserId } : contextOrUserId;
                        userUuid = this.getUUIDFromContext(aliasContext, apiName);
                        sessionId = !(0, DataTypeUtil_1.isString)(contextOrUserId) && (0, DataTypeUtil_1.isNumber)(contextOrUserId.sessionId) ? contextOrUserId.sessionId : undefined;
                        this.serviceContainer
                            .getLogManager()
                            .infoLog('API_BLOCKED_BY_PANIC_MODE', { apiName: apiName }, { an: apiName, uuid: userUuid, sId: sessionId });
                        heartbeat = (0, NetworkUtil_1.sendPanicCollectHeartbeatRequest)(this.serviceContainer, {
                            id: rawUserId,
                            uuid: userUuid,
                            sessionId: sessionId,
                        });
                        if (!this.serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 3];
                        return [4 /*yield*/, heartbeat.catch(function () { return undefined; })];
                    case 2:
                        _a.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        void heartbeat.catch(function () { return undefined; });
                        _a.label = 4;
                    case 4: return [2 /*return*/, false];
                    case 5:
                        if (typeof contextOrUserId === 'string') {
                            // trim contextOrUserId before going forward
                            contextOrUserId = contextOrUserId.trim();
                            // Direct userId provided
                            if (contextOrUserId === aliasId) {
                                throw new TypeError('UserId and aliasId cannot be the same.');
                            }
                            if (!contextOrUserId) {
                                throw new TypeError('TypeError: Invalid userId');
                            }
                            if ((0, DataTypeUtil_2.isArray)(contextOrUserId)) {
                                throw new TypeError('TypeError: userId cannot be an array');
                            }
                            userId = contextOrUserId;
                        }
                        else {
                            // Context object provided
                            if (!contextOrUserId || !contextOrUserId.id) {
                                throw new TypeError('TypeError: Invalid context');
                            }
                            if ((0, DataTypeUtil_2.isArray)(contextOrUserId.id)) {
                                throw new TypeError('TypeError: context.id cannot be an array');
                            }
                            // trim contextOrUserId.id before going forward
                            contextOrUserId.id = contextOrUserId.id.trim();
                            if (contextOrUserId.id === aliasId) {
                                throw new TypeError('UserId and aliasId cannot be the same.');
                            }
                            userId = contextOrUserId.id;
                        }
                        return [4 /*yield*/, AliasingUtil_1.AliasingUtil.setAlias(userId, aliasId, this.serviceContainer)];
                    case 6:
                        _a.sent();
                        return [2 /*return*/, true];
                    case 7:
                        error_1 = _a.sent();
                        this.serviceContainer
                            .getLogManager()
                            .errorLog('EXECUTION_FAILED', { apiName: apiName, err: (0, FunctionUtil_1.getFormattedErrorMessage)(error_1) }, { an: ApiEnum_1.ApiEnum.SET_ALIAS });
                        return [2 /*return*/, false];
                    case 8: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Applies the Pulse identity rules when Pulse pre-seg is enabled and the feature uses survey segments.
     * @param featureKey - Feature being evaluated.
     * @param context - Original getFlag context.
     * @param apiName - Calling API name for UUID derivation logs.
     * @returns {Record<string, any>} Context to continue evaluation with (may use `_vwo_uuid` as id).
     */
    WingifyClient.prototype.applyPulsePreSegmentationIdentity = function (featureKey, context, apiName) {
        var _a;
        // Pulse identity is inactive unless the init flag is on
        var isPulsePreSegmentEnabled = ((_a = this.serviceContainer.getWingifyOptions()) === null || _a === void 0 ? void 0 : _a.isPulsePreSegmentEnabled) === true;
        if (!isPulsePreSegmentEnabled) {
            return (0, DataTypeUtil_1.isObject)(context) ? __assign({}, context) : {};
        }
        // getFlag only adopts the cookie when this feature's rules use Pulse survey segments
        var feature = (0, FunctionUtil_1.getFeatureFromKey)(this.serviceContainer.getSettings(), featureKey);
        var hasPulseSurveyPreSegmentation = (0, PulsePreSegmentationUtil_1.featureHasPulseSurveyPreSegmentation)(feature, this.serviceContainer.getSettings());
        if (!hasPulseSurveyPreSegmentation) {
            return (0, DataTypeUtil_1.isObject)(context) ? __assign({}, context) : {};
        }
        return this.applyPulseCookieIdentity(context, apiName);
    };
    /**
     * Applies SmartCode `_vwo_uuid` cookie identity when Pulse pre-segmentation is enabled at init.
     * Shared by getFlag (after feature gate), trackEvent, and setAttribute.
     *
     * @param context - Caller context; may omit `id` when the cookie should identify the visitor.
     * @param apiName - Calling API name for UUID derivation when comparing ids.
     * @returns {Record<string, any>} Context to evaluate with (may set `id` from the cookie).
     */
    WingifyClient.prototype.applyPulseCookieIdentity = function (context, apiName) {
        var _this = this;
        var _a;
        var isPulsePreSegmentEnabled = ((_a = this.serviceContainer.getWingifyOptions()) === null || _a === void 0 ? void 0 : _a.isPulsePreSegmentEnabled) === true;
        // Leave context unchanged when Pulse pre-seg is disabled at init
        if (!isPulsePreSegmentEnabled) {
            return (0, DataTypeUtil_1.isObject)(context) ? __assign({}, context) : {};
        }
        var pulseVisitorUuid = (0, PulsePreSegmentationUtil_1.getVwoUuidFromCookie)();
        var convertedUserUuid = null;
        if (context === null || context === void 0 ? void 0 : context.id) {
            try {
                // Compare the caller's id to the cookie using the same uuid rules as getFlag
                convertedUserUuid = this.getUUIDFromContext(context, apiName);
            }
            catch (_b) {
                convertedUserUuid = null;
            }
        }
        return (0, PulsePreSegmentationUtil_1.resolvePulsePreSegmentationIdentity)(context, pulseVisitorUuid, convertedUserUuid, function (message) {
            return _this.serviceContainer.getLogManager().error(message);
        });
    };
    /**
     * Generates a UUID from the context.id
     * @param context - The context to generate the UUID from
     * @param apiName - The name of the API calling this method
     * @returns The UUID generated from the context.id
     */
    WingifyClient.prototype.getUUIDFromContext = function (context, apiName) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
        if (this.settings.getIsWebConnectivityEnabled() !== false) {
            // if web connectivity is enabled, check if context.id is a valid web UUID
            if ((0, UuidUtil_1.isWebUuid)(context === null || context === void 0 ? void 0 : context.id)) {
                // if context.id is a valid web UUID, set it as uuid
                this.serviceContainer.getLogManager().debugLog('WEB_UUID_FOUND', {
                    apiName: apiName,
                    uuid: context.id,
                }, { an: apiName, uuid: context.id, sId: (0, DataTypeUtil_1.isNumber)(context.sessionId) ? context.sessionId : undefined });
                return context.id;
            }
            else {
                // if context?.useIdForWeb is true and context.id is not a valid web UUID, throw error
                if ((context === null || context === void 0 ? void 0 : context.useIdForWeb) === true) {
                    throw new Error('UUID passed in context.id is not a valid UUID');
                }
                // if context?.useIdForWeb is false, fallback to server‑side UUID derivation
                return (0, UuidUtil_1.getUUID)((_b = (_a = context === null || context === void 0 ? void 0 : context.id) === null || _a === void 0 ? void 0 : _a.toString()) !== null && _b !== void 0 ? _b : "".concat((_c = this.options) === null || _c === void 0 ? void 0 : _c.accountId, "_").concat((_d = this.options) === null || _d === void 0 ? void 0 : _d.sdkKey), (_f = (_e = this.options) === null || _e === void 0 ? void 0 : _e.accountId) === null || _f === void 0 ? void 0 : _f.toString());
            }
        }
        else {
            // if web connectivity is disabled, fallback to server‑side UUID derivation
            return (0, UuidUtil_1.getUUID)((_h = (_g = context === null || context === void 0 ? void 0 : context.id) === null || _g === void 0 ? void 0 : _g.toString()) !== null && _h !== void 0 ? _h : "".concat((_j = this.options) === null || _j === void 0 ? void 0 : _j.accountId, "_").concat((_k = this.options) === null || _k === void 0 ? void 0 : _k.sdkKey), (_m = (_l = this.options) === null || _l === void 0 ? void 0 : _l.accountId) === null || _m === void 0 ? void 0 : _m.toString());
        }
    };
    /** Returns this client's current status. A new init() does not change it. */
    WingifyClient.prototype.getStatus = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a, _b;
            return __generator(this, function (_c) {
                (_b = (_a = this.serviceContainer) === null || _a === void 0 ? void 0 : _a.getLogManager()) === null || _b === void 0 ? void 0 : _b.debugLog('API_CALLED', { apiName: ApiEnum_1.ApiEnum.GET_STATUS }, { an: ApiEnum_1.ApiEnum.GET_STATUS });
                return [2 /*return*/, this.lifecycleStatus];
            });
        });
    };
    /** Drops queued events and cancels the batch timer so a failed init does not keep flushing. */
    WingifyClient.prototype.stopBatchingAfterInitFailure = function () {
        var _a, _b;
        (_b = (_a = this.serviceContainer) === null || _a === void 0 ? void 0 : _a.getBatchEventsQueue()) === null || _b === void 0 ? void 0 : _b.discardQueuedEvents();
    };
    /** Final client status after setup. Panic mode wins over SDK_INITIALIZED. */
    WingifyClient.prototype.resolveLifecycleStatusAfterClientSetup = function () {
        if (!this.isSettingsValid) {
            return SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_INIT_FAILED;
        }
        if (this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) {
            return SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_TURNED_OFF;
        }
        return SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_INITIALIZED;
    };
    /** Hook panic on/off into init() onStatus and getStatus(). */
    WingifyClient.prototype.registerPanicModeLifecycleStatusHooks = function () {
        var _this = this;
        var panicService = this.serviceContainer.getPanicModeForcedRefreshControlService();
        this.serviceContainer.setOnPanicActivatedStatus(function () {
            if (_this.isShutdown) {
                return;
            }
            _this.lifecycleStatus = SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_TURNED_OFF;
            (0, SdkStatus_1.notifySdkStatus)(_this.getLifecycleStatusCallback(), SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_TURNED_OFF);
        });
        panicService.setOnPanicDeactivated(function () {
            if (_this.isShutdown || !_this.isSettingsValid) {
                return;
            }
            _this.lifecycleStatus = SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_INITIALIZED;
            (0, SdkStatus_1.notifySdkStatus)(_this.getLifecycleStatusCallback(), SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_INITIALIZED);
        });
    };
    /** If panic is off but the status is still SDK_TURNED_OFF, set it to SDK_INITIALIZED. */
    WingifyClient.prototype.syncLifecycleStatusWithPanicLatch = function () {
        if (this.isShutdown || !this.isSettingsValid) {
            return;
        }
        if (!this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated() &&
            this.lifecycleStatus === SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_TURNED_OFF) {
            this.lifecycleStatus = SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_INITIALIZED;
            (0, SdkStatus_1.notifySdkStatus)(this.getLifecycleStatusCallback(), SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_INITIALIZED);
        }
    };
    /** onStatus from init() options. Shutdown updates use the same callback. */
    WingifyClient.prototype.getLifecycleStatusCallback = function () {
        var _a;
        return (_a = this.options) === null || _a === void 0 ? void 0 : _a.onStatus;
    };
    /**
     * Save the status, then call init()'s onStatus for the shutdown that is running.
     */
    WingifyClient.prototype.notifyShutdownStatus = function (statusCode) {
        this.lifecycleStatus = statusCode;
        (0, SdkStatus_1.notifySdkStatus)(this.getLifecycleStatusCallback(), statusCode);
    };
    /**
     * Stop this client. Send leftover events, then stop polling.
     * If panic is on, leftover events are discarded instead of flushed.
     * Init onStatus gets SDK_SHUTTING_DOWN, then SDK_SHUTDOWN or SDK_SHUTDOWN_FAILED.
     * If shutdown is already running, this call waits.
     * If that shutdown finishes, this call returns.
     * If that shutdown fails, the first waiting call tries again. The others wait for that try.
     * If shutdown already finished, a later call returns and sends SDK_SHUTDOWN to onStatus.
     */
    WingifyClient.prototype.shutdown = function () {
        return __awaiter(this, void 0, void 0, function () {
            var deferred, batchEventsQueue, flushResult, err_8;
            var _a, _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        this.serviceContainer
                            .getLogManager()
                            .debugLog('API_CALLED', { apiName: ApiEnum_1.ApiEnum.SHUTDOWN }, { an: ApiEnum_1.ApiEnum.SHUTDOWN });
                        if (this.isShutdown) {
                            this.serviceContainer.getLogManager().infoLog('SHUTDOWN_ALREADY_COMPLETED', {}, {});
                            (0, SdkStatus_1.notifySdkStatus)(this.getLifecycleStatusCallback(), SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_SHUTDOWN);
                            return [2 /*return*/];
                        }
                        if (this.shutdownPromise) {
                            return [2 /*return*/, this.waitForRunningShutdown()];
                        }
                        deferred = new PromiseUtil_1.Deferred();
                        this.shutdownPromise = deferred.promise;
                        _d.label = 1;
                    case 1:
                        _d.trys.push([1, 7, 8, 9]);
                        // Tell the caller shutdown has started.
                        this.notifyShutdownStatus(SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_SHUTTING_DOWN);
                        batchEventsQueue = this.serviceContainer.getBatchEventsQueue();
                        if (!batchEventsQueue) return [3 /*break*/, 5];
                        if (!this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) return [3 /*break*/, 2];
                        batchEventsQueue.discardQueuedEvents();
                        return [3 /*break*/, 4];
                    case 2: return [4 /*yield*/, this.flushEvents()];
                    case 3:
                        flushResult = _d.sent();
                        if (!flushResult || flushResult.status !== 'success') {
                            throw new Error('Failed to flush events during shutdown');
                        }
                        this.serviceContainer.getLogManager().infoLog('SHUTDOWN_COMPLETED_WITH_FLUSH', {}, {});
                        _d.label = 4;
                    case 4:
                        this.serviceContainer.setBatchEventsQueue(null);
                        return [3 /*break*/, 6];
                    case 5:
                        this.serviceContainer.getLogManager().infoLog('SHUTDOWN_COMPLETED_WITHOUT_FLUSH', {}, {});
                        _d.label = 6;
                    case 6:
                        this.serviceContainer.stopPolling();
                        ServiceContainerRegistry_1.ServiceContainerRegistry.unregister(this.serviceContainer);
                        this.isShutdown = true;
                        // Tell the caller shutdown is done.
                        this.notifyShutdownStatus(SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_SHUTDOWN);
                        return [3 /*break*/, 9];
                    case 7:
                        err_8 = _d.sent();
                        // Shutdown failed. Stop polling anyway. Leave isShutdown false so shutdown() can be tried again.
                        this.notifyShutdownStatus(SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_SHUTDOWN_FAILED);
                        try {
                            (_a = this.serviceContainer) === null || _a === void 0 ? void 0 : _a.stopPolling();
                            ServiceContainerRegistry_1.ServiceContainerRegistry.unregister(this.serviceContainer);
                        }
                        catch (_e) {
                            // Ignore this error. Keep the shutdown error above.
                        }
                        (_c = (_b = this.serviceContainer) === null || _b === void 0 ? void 0 : _b.getLogManager()) === null || _c === void 0 ? void 0 : _c.errorLog('EXECUTION_FAILED', { apiName: ApiEnum_1.ApiEnum.SHUTDOWN, err: (0, FunctionUtil_1.getFormattedErrorMessage)(err_8) }, { an: ApiEnum_1.ApiEnum.SHUTDOWN });
                        return [3 /*break*/, 9];
                    case 8:
                        this.shutdownPromise = null;
                        return [7 /*endfinally*/];
                    case 9:
                        // Clear the saved promise first. Then a waiting call can start the next try.
                        // Shutdown failure is reported as SDK_SHUTDOWN_FAILED. This promise still resolves.
                        deferred.resolve();
                        return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Wait for the shutdown that is already running.
     * If that shutdown fails, this call tries again.
     */
    WingifyClient.prototype.waitForRunningShutdown = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.shutdownPromise];
                    case 1:
                        _a.sent();
                        if (this.isShutdown) {
                            return [2 /*return*/];
                        }
                        if (this.lifecycleStatus === SdkStatusCodeEnum_1.SdkStatusCodeEnum.SDK_SHUTDOWN_FAILED) {
                            return [2 /*return*/, this.shutdown()];
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Applies or defers sdkMetaInfo panic / refresh. Polling confirms panic on/off via collector ping
     * (stale panic rejected; logs only after ping). Force-refresh is not confirmed via ping from polling.
     *
     * @param settings - Normalized settings JSON (must include `lastUpdatedOn` for snapshot detection).
     * @param mode - How this snapshot was obtained.
     * @returns void
     */
    WingifyClient.prototype.handleSettingsControlFlags = function (settings, mode) {
        if (mode === void 0) { mode = PanicModeForcedRefreshControlService_1.SettingsControlApplyMode.APPLY; }
        var panicModeForcedRefreshControl = this.serviceContainer.getPanicModeForcedRefreshControlService();
        var settingsSnapshotControlOutcome = panicModeForcedRefreshControl.applySettingsControl(settings, mode);
        if (settingsSnapshotControlOutcome.needsCollectPingConfirmation) {
            void this.confirmControlViaCollectPing();
        }
        if (!settingsSnapshotControlOutcome.shouldTriggerForceRefresh || !panicModeForcedRefreshControl.tryStartRefresh()) {
            return;
        }
        this.updateSettings(undefined, true, settingsSnapshotControlOutcome.isRefreshFromPanicClear, PanicModeForcedRefreshControlService_1.SettingsControlApplyMode.POST_PING_FETCH).finally(function () {
            panicModeForcedRefreshControl.finishRefresh(settingsSnapshotControlOutcome.isRefreshFromPanicClear);
        });
    };
    /**
     * Confirms panic with a control ping. DaCDN response is the source of truth.
     */
    WingifyClient.prototype.confirmControlViaCollectPing = function () {
        return __awaiter(this, void 0, void 0, function () {
            var panicModeForcedRefreshControl, settingsService, userId, uuid, _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        panicModeForcedRefreshControl = this.serviceContainer.getPanicModeForcedRefreshControlService();
                        if (!panicModeForcedRefreshControl.tryStartPanicClearConfirmation()) {
                            return [2 /*return*/];
                        }
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, 4, 5]);
                        settingsService = this.serviceContainer.getSettingsService();
                        userId = "".concat(settingsService.accountId, "_").concat(settingsService.sdkKey);
                        uuid = (0, UuidUtil_1.getUUID)("".concat(settingsService.accountId, "_").concat(settingsService.sdkKey), String(settingsService.accountId));
                        return [4 /*yield*/, (0, NetworkUtil_1.sendPanicCollectHeartbeatRequest)(this.serviceContainer, { id: userId, uuid: uuid })];
                    case 2:
                        _b.sent();
                        // If the ping cleared panic, update the status from SDK_TURNED_OFF to SDK_INITIALIZED.
                        this.syncLifecycleStatusWithPanicLatch();
                        return [3 /*break*/, 5];
                    case 3:
                        _a = _b.sent();
                        return [3 /*break*/, 5];
                    case 4:
                        panicModeForcedRefreshControl.finishPanicClearConfirmation();
                        return [7 /*endfinally*/];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    return WingifyClient;
}());
exports.WingifyClient = WingifyClient;
//# sourceMappingURL=WingifyClient.js.map