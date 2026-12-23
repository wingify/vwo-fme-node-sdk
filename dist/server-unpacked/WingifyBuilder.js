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
exports.WingifyBuilder = void 0;
var logger_1 = require("./packages/logger");
var network_layer_1 = require("./packages/network-layer");
var storage_1 = require("./packages/storage");
var WingifyClient_1 = require("./WingifyClient");
var SettingsService_1 = require("./services/SettingsService");
var log_messages_1 = require("./enums/log-messages");
var DataTypeUtil_1 = require("./utils/DataTypeUtil");
var FunctionUtil_1 = require("./utils/FunctionUtil");
var LogMessageUtil_1 = require("./utils/LogMessageUtil");
var PromiseUtil_1 = require("./utils/PromiseUtil");
var UuidUtil_1 = require("./utils/UuidUtil");
var BatchEventsQueue_1 = require("./services/BatchEventsQueue");
var constants_1 = require("./constants");
var ApiEnum_1 = require("./enums/ApiEnum");
var EdgeConfigModel_1 = require("./models/edge/EdgeConfigModel");
var ServiceContainer_1 = require("./services/ServiceContainer");
var NetworkTransportModeEnum_1 = require("./enums/NetworkTransportModeEnum");
var PanicModeForcedRefreshControlService_1 = require("./services/PanicModeForcedRefreshControlService");
var QaPanelUtil_1 = require("./utils/QaPanelUtil");
var WingifyBuilder = /** @class */ (function () {
    function WingifyBuilder(options) {
        this.originalSettings = {};
        this.isValidPollIntervalPassedFromInit = false;
        this.pollTimerId = null;
        this.isPollingStopped = false;
        this.isSettingsValid = false;
        this.settingsFetchTime = undefined;
        this.options = options;
        this.defaultServiceContainer = new ServiceContainer_1.ServiceContainer(this.options);
        // URL already says QA is on (shortcut open + reload, or a bookmarked link).
        // Turn qaMode on here, before initPolling, so the poll timer never starts
        // and cannot overwrite a live QA force with fresh server settings.
        if ((0, QaPanelUtil_1.isQaAssistantQueryEnabled)()) {
            this.defaultServiceContainer.setQaMode(true);
        }
    }
    /**
     * Sets the network manager with the provided client and development mode options.
     * @returns {this} The instance of this builder.
     */
    WingifyBuilder.prototype.setNetworkManager = function () {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        if (this.options.edgeConfig && !(0, DataTypeUtil_1.isEmptyObject)((_a = this.options) === null || _a === void 0 ? void 0 : _a.edgeConfig)) {
            this.options.shouldWaitForTrackingCalls = true;
        }
        // check if it is browser environment and network transport mode is provided
        if (typeof window !== 'undefined' && ((_c = (_b = this.options) === null || _b === void 0 ? void 0 : _b.browserConfig) === null || _c === void 0 ? void 0 : _c.networkTransportMode)) {
            var mode = (_e = (_d = this.options) === null || _d === void 0 ? void 0 : _d.browserConfig) === null || _e === void 0 ? void 0 : _e.networkTransportMode;
            // check if network transport mode is invalid and use default mode
            if (!(0, DataTypeUtil_1.isString)(mode) ||
                (mode.toLowerCase() !== NetworkTransportModeEnum_1.NetworkTransportModeEnum.XHR.toLowerCase() &&
                    mode.toLowerCase() !== NetworkTransportModeEnum_1.NetworkTransportModeEnum.SEND_BEACON.toLowerCase())) {
                this.logManager.error((0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.INVALID_NETWORK_TRANSPORT_MODE, {
                    validModes: [NetworkTransportModeEnum_1.NetworkTransportModeEnum.XHR, NetworkTransportModeEnum_1.NetworkTransportModeEnum.SEND_BEACON].join(', '),
                    networkTransportMode: mode,
                    defaultMode: NetworkTransportModeEnum_1.NetworkTransportModeEnum.SEND_BEACON,
                }));
                // use default mode
                this.options.browserConfig.networkTransportMode = NetworkTransportModeEnum_1.NetworkTransportModeEnum.SEND_BEACON;
            }
        }
        this.networkManager = new network_layer_1.NetworkManager(this.logManager, (_g = (_f = this.options) === null || _f === void 0 ? void 0 : _f.network) === null || _g === void 0 ? void 0 : _g.client, (_h = this.options) === null || _h === void 0 ? void 0 : _h.retryConfig, (_k = (_j = this.options) === null || _j === void 0 ? void 0 : _j.shouldWaitForTrackingCalls) !== null && _k !== void 0 ? _k : false, (_l = this.options) === null || _l === void 0 ? void 0 : _l.httpsAgentConfig, (_p = (_o = (_m = this.options) === null || _m === void 0 ? void 0 : _m.browserConfig) === null || _o === void 0 ? void 0 : _o.networkTransportMode) !== null && _p !== void 0 ? _p : NetworkTransportModeEnum_1.NetworkTransportModeEnum.SEND_BEACON);
        this.logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.SERVICE_INITIALIZED, {
            service: constants_1.Constants.NETWORK_LAYER_NAME,
        }));
        this.defaultServiceContainer.setNetworkManager(this.networkManager);
        // Inject before initPolling so early init errorLogs (e.g. INVALID_POLLING_CONFIGURATION)
        // can POST vwo_sdkDebug. Re-injected in initBatching once the batch queue exists.
        this.defaultServiceContainer.injectServiceContainer(this.defaultServiceContainer);
        return this;
    };
    WingifyBuilder.prototype.initBatching = function () {
        var _a, _b;
        // If edge config is provided, set the batch event data to the default values
        if (this.options.edgeConfig && !(0, DataTypeUtil_1.isEmptyObject)((_a = this.options) === null || _a === void 0 ? void 0 : _a.edgeConfig)) {
            var edgeConfigModel = new EdgeConfigModel_1.EdgeConfigModel().modelFromDictionary(this.options.edgeConfig);
            this.options.batchEventData = {
                eventsPerRequest: edgeConfigModel.getMaxEventsToBatch(),
                isEdgeEnvironment: true,
            };
        }
        // merge the options.batchEventData with the default batch event data
        // this will enable batching by default if isBatchingDisabled is not true
        if (((_b = this.options) === null || _b === void 0 ? void 0 : _b.isBatchingDisabled) !== true) {
            this.options.batchEventData = __assign({ eventsPerRequest: constants_1.Constants.DEFAULT_EVENTS_PER_REQUEST, requestTimeInterval: constants_1.Constants.DEFAULT_REQUEST_TIME_INTERVAL }, (this.options.batchEventData || {}));
        }
        if (this.options.batchEventData) {
            if (this.settingFileManager.isGatewayServiceProvided) {
                this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.GATEWAY_AND_BATCH_EVENTS_CONFIG_MISMATCH));
            }
            else {
                if ((!(0, DataTypeUtil_1.isNumber)(this.options.batchEventData.eventsPerRequest) ||
                    this.options.batchEventData.eventsPerRequest <= 0) &&
                    (!(0, DataTypeUtil_1.isNumber)(this.options.batchEventData.requestTimeInterval) ||
                        this.options.batchEventData.requestTimeInterval <= 0)) {
                    this.logManager.errorLog('INVALID_BATCH_EVENTS_CONFIG', {}, { an: ApiEnum_1.ApiEnum.INIT });
                }
                else {
                    this.options.batchEventData.accountId = parseInt(this.options.accountId);
                    this.batchEventsQueue = new BatchEventsQueue_1.BatchEventsQueue(Object.assign({}, this.options.batchEventData), this.logManager);
                }
            }
        }
        this.defaultServiceContainer.setBatchEventsQueue(this.batchEventsQueue);
        this.defaultServiceContainer.injectServiceContainer(this.defaultServiceContainer);
        return this;
    };
    /**
     * Fetches settings asynchronously, ensuring no parallel fetches.
     * @returns {Promise<SettingsModel>} A promise that resolves to the fetched settings.
     */
    WingifyBuilder.prototype.fetchSettings = function () {
        var _this = this;
        var deferredObject = new PromiseUtil_1.Deferred();
        // Check if a fetch operation is already in progress
        if (!this.isSettingsFetchInProgress) {
            this.isSettingsFetchInProgress = true;
            this.settingFileManager.getSettings().then(function (settings) {
                _this.isSettingsValid = _this.settingFileManager.isSettingsValid;
                _this.settingsFetchTime = _this.settingFileManager.settingsFetchTime;
                _this.isSettingsFetchInProgress = false;
                deferredObject.resolve(settings);
            });
            return deferredObject.promise;
        }
        else {
            deferredObject.resolve(this.originalSettings);
            return deferredObject.promise;
        }
    };
    /**
     * Gets the settings, fetching them if not cached or if forced.
     * @returns {Promise<SettingsModel>} A promise that resolves to the settings.
     */
    WingifyBuilder.prototype.getSettings = function () {
        var deferredObject = new PromiseUtil_1.Deferred();
        try {
            // Use cached settings if available and not forced to fetch
            if (this.settings) {
                this.logManager.info('Using already fetched and cached settings');
                deferredObject.resolve(this.settings);
            }
            else {
                // Fetch settings if not cached
                this.fetchSettings().then(function (settings) {
                    deferredObject.resolve(settings);
                });
            }
        }
        catch (err) {
            this.logManager.errorLog('ERROR_FETCHING_SETTINGS', {
                err: (0, FunctionUtil_1.getFormattedErrorMessage)(err),
            }, { an: ApiEnum_1.ApiEnum.INIT });
            deferredObject.resolve({});
        }
        return deferredObject.promise;
    };
    /**
     * Sets the storage connector based on the provided storage options.
     * @returns {this} The instance of this builder.
     */
    WingifyBuilder.prototype.setStorage = function () {
        var _a, _b, _c, _d, _e;
        if (this.options.storage) {
            // Attach the storage connector from options
            this.storage = new storage_1.Storage(this.options.storage);
            this.settingFileManager.isStorageServiceProvided = true;
        }
        else if (typeof process === 'undefined' && typeof window !== 'undefined' && window.localStorage) {
            var browserStorageConfig = (_c = (_b = (_a = this.options.browserConfig) === null || _a === void 0 ? void 0 : _a.clientStorage) !== null && _b !== void 0 ? _b : this.options.clientStorage) !== null && _c !== void 0 ? _c : {};
            // eslint-disable-next-line @typescript-eslint/no-var-requires
            var BrowserStorageConnector = require('./packages/storage/connectors/BrowserStorageConnector').BrowserStorageConnector;
            // create accountId and sdkKey hash and use it as key for storage
            var encodedSdkKey = btoa(this.options.sdkKey);
            var defaultStorageKey = "".concat(constants_1.Constants.PRODUCT_NAME, "_").concat(this.options.accountId, "_").concat(encodedSdkKey);
            // Pass clientStorage config to BrowserStorageConnector
            this.storage = new storage_1.Storage(new BrowserStorageConnector(__assign(__assign({}, browserStorageConfig), { alwaysUseCachedSettings: browserStorageConfig === null || browserStorageConfig === void 0 ? void 0 : browserStorageConfig.alwaysUseCachedSettings, ttl: browserStorageConfig === null || browserStorageConfig === void 0 ? void 0 : browserStorageConfig.ttl }), defaultStorageKey, this.logManager));
            this.logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.SERVICE_INITIALIZED, {
                service: ((_e = (_d = this.options) === null || _d === void 0 ? void 0 : _d.clientStorage) === null || _e === void 0 ? void 0 : _e.provider) === sessionStorage
                    ? constants_1.Constants.SESSION_STORAGE_NAME
                    : constants_1.Constants.LOCAL_STORAGE_NAME,
            }));
            this.settingFileManager.isStorageServiceProvided = true;
        }
        else {
            // Set storage to null if no storage options provided
            this.storage = null;
        }
        this.defaultServiceContainer.setStorage(this.storage);
        return this;
    };
    /**
     * Sets the settings manager with the provided options.
     * @returns {this} The instance of this builder.
     */
    WingifyBuilder.prototype.setSettingsService = function () {
        this.settingFileManager = new SettingsService_1.SettingsService(this.options, this.logManager);
        this.defaultServiceContainer.setSettingsService(this.settingFileManager);
        return this;
    };
    /**
     * Returns the logger.
     * @returns {LogManager} The logger.
     */
    WingifyBuilder.prototype.getLogger = function () {
        return this.logManager;
    };
    /**
     * Returns the settings manager.
     * @returns {SettingsService} The settings manager.
     */
    WingifyBuilder.prototype.getSettingsService = function () {
        return this.settingFileManager;
    };
    /**
     * Returns the storage.
     * @returns {Storage} The storage.
     */
    WingifyBuilder.prototype.getStorage = function () {
        return this.storage;
    };
    /**
     * Sets the logger with the provided logger options.
     * @returns {this} The instance of this builder.
     */
    WingifyBuilder.prototype.setLogger = function () {
        this.logManager = new logger_1.LogManager(this.options.logger || {});
        this.logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.SERVICE_INITIALIZED, {
            service: constants_1.Constants.LOGGER_NAME,
        }));
        this.defaultServiceContainer.setLogManager(this.logManager);
        return this;
    };
    /**
     * Sets the analytics callback with the provided analytics options.
     * @returns {this} The instance of this builder.
     */
    /* setAnalyticsCallback(): this {
      if (!isObject(this.options.analyticsEvent)) {
        // TODO: add logging here
        return this;
      }
  
      if (!isFunction(this.options.analyticsEvent.eventCallback)) {
        // TODO: add logging here
        return this;
      }
  
      if (
        this.options.analyticsEvent.isBatchingSupported &&
        !isBoolean(this.options.analyticsEvent.isBatchingSupported)
      ) {
        // TODO:- add logging here
        return this;
      }
  
      // AnalyticsEvent.Instance.attachCallback(
      //   this.options.analyticsEvent.eventCallback,
      //   this.options.analyticsEvent.isBatchingSupported
      // );
      return this;
    } */
    /**
     * Generates a random user ID based on the provided API key.
     * @returns {string} The generated random user ID.
     */
    WingifyBuilder.prototype.getRandomUserId = function () {
        var apiName = 'getRandomUserId';
        try {
            this.logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.API_CALLED, {
                apiName: apiName,
            }));
            return (0, UuidUtil_1.getRandomUUID)(this.options.sdkKey);
        }
        catch (err) {
            this.logManager.errorLog('EXECUTION_FAILED', {
                apiName: apiName,
                err: (0, FunctionUtil_1.getFormattedErrorMessage)(err),
            });
        }
    };
    /**
     * Initializes the batching with the provided batch events options.
     * @returns {this} The instance of this builder.
     */
    /* initBatching(): this {
      if (!isObject(this.options.batchEvents)) {
        // TODO:- add logging here
        return this;
      }
  
      if (
        isObject(this.options.batchEvents) &&
        (!(
          (isNumber(this.options.batchEvents.eventsPerRequest) &&
            this.options.batchEvents.eventsPerRequest > 0 &&
            this.options.batchEvents.eventsPerRequest <= Constants.MAX_EVENTS_PER_REQUEST) ||
          (isNumber(this.options.batchEvents.requestTimeInterval) && this.options.batchEvents.requestTimeInterval >= 1)
        ) ||
          !isFunction(this.options.batchEvents.flushCallback))
      ) {
        LogManager.Instance.error('Invalid batchEvents config');
        // throw new Error('Invalid batchEvents config');
        return this;
      }
  
      // BatchEventsQueue.Instance.setBatchConfig(this.options.batchEvents, this.options.sdkKey); // TODO
  
      return this;
    } */
    /**
     * Registers the function that stops settings polling, then starts the settings poll timer.
     *
     * When QA mode is turned on, setQaMode(true) stops polling.
     * If QA mode is already on, this method records the interval but does not start the timer.
     * @returns {this} The instance of this builder.
     */
    WingifyBuilder.prototype.initPolling = function () {
        var _this = this;
        this.defaultServiceContainer.setPollingStopCallback(function () { return _this.stopPolling(); });
        var pollInterval = this.options.pollInterval;
        if (pollInterval != null && (0, DataTypeUtil_1.isNumber)(pollInterval) && pollInterval >= 1000) {
            // Keep the interval passed during init, even when QA mode skips starting the timer.
            this.isValidPollIntervalPassedFromInit = true;
        }
        else if (pollInterval != null) {
            this.logManager.errorLog('INVALID_POLLING_CONFIGURATION', {
                key: 'pollInterval',
                correctType: 'number >= 1000',
            }, { an: ApiEnum_1.ApiEnum.INIT });
        }
        // qaMode on: do not poll. A poll would fetch server settings and can wipe a QA force.
        if (this.defaultServiceContainer.isQaMode()) {
            this.stopPolling();
            return this;
        }
        if (this.isValidPollIntervalPassedFromInit) {
            this.checkAndPoll();
        }
        return this;
    };
    /**
     * Builds a new WingifyClient instance with the provided settings.
     * @param {SettingsModel} settings - The settings for the WingifyClient.
     * @returns {WingifyClient} The new WingifyClient instance.
     */
    WingifyBuilder.prototype.build = function (settings) {
        this.originalSettings = settings;
        this.wingifyInstance = new WingifyClient_1.WingifyClient(settings, this.options, this.defaultServiceContainer);
        if (!this.wingifyInstance.isSettingsValid) {
            // Init failed. Stop polling started from initPolling and do not start it here.
            this.stopPolling();
            return this.wingifyInstance;
        }
        this.updatePollIntervalAndCheckAndPoll(settings, true);
        return this.wingifyInstance;
    };
    /**
     * Starts the poll loop. If qaMode is on, stop any timer and return —
     * polling must stay off for the whole QA session.
     */
    WingifyBuilder.prototype.checkAndPoll = function () {
        var _this = this;
        var _a;
        if (this.defaultServiceContainer.isQaMode()) {
            this.stopPolling();
            return;
        }
        this.defaultServiceContainer.setPollingStopCallback(function () { return _this.stopPolling(); });
        var poll = function () { return __awaiter(_this, void 0, void 0, function () {
            var latestSettings, panicService, clonedSettings, ex_1, interval_1;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _c.trys.push([0, 2, 3, 4]);
                        return [4 /*yield*/, this.getSettings()];
                    case 1:
                        latestSettings = _c.sent();
                        if (latestSettings &&
                            Object.keys(latestSettings).length > 0 &&
                            JSON.stringify(latestSettings) !== JSON.stringify(this.originalSettings)) {
                            panicService = this.defaultServiceContainer.getPanicModeForcedRefreshControlService();
                            if (!panicService.shouldApplySettingsSnapshot(latestSettings)) {
                                this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.POLLING_SETTINGS_STALE, {
                                    timestamp: (_a = latestSettings === null || latestSettings === void 0 ? void 0 : latestSettings.lastUpdatedOn) !== null && _a !== void 0 ? _a : latestSettings === null || latestSettings === void 0 ? void 0 : latestSettings.version,
                                }));
                                return [2 /*return*/]; // Skip stale polling result
                            }
                            this.originalSettings = latestSettings;
                            clonedSettings = (0, FunctionUtil_1.cloneObject)(latestSettings);
                            this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.POLLING_SET_SETTINGS));
                            this.wingifyInstance.updateSettings(clonedSettings, false, false, PanicModeForcedRefreshControlService_1.SettingsControlApplyMode.POLLING);
                            // Reinitialize the poll_interval value if there is a change in settings
                            this.updatePollIntervalAndCheckAndPoll(latestSettings, false);
                        }
                        else if (latestSettings) {
                            this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.POLLING_NO_CHANGE_IN_SETTINGS));
                        }
                        return [3 /*break*/, 4];
                    case 2:
                        ex_1 = _c.sent();
                        this.logManager.errorLog('ERROR_FETCHING_SETTINGS_WITH_POLLING', {
                            err: (0, FunctionUtil_1.getFormattedErrorMessage)(ex_1),
                        }, { an: constants_1.Constants.POLLING });
                        return [3 /*break*/, 4];
                    case 3:
                        if (!this.isPollingStopped) {
                            interval_1 = (_b = this.options.pollInterval) !== null && _b !== void 0 ? _b : constants_1.Constants.POLLING_INTERVAL;
                            this.pollTimerId = setTimeout(poll, interval_1);
                        }
                        return [7 /*endfinally*/];
                    case 4: return [2 /*return*/];
                }
            });
        }); };
        var interval = (_a = this.options.pollInterval) !== null && _a !== void 0 ? _a : constants_1.Constants.POLLING_INTERVAL;
        this.pollTimerId = setTimeout(poll, interval);
    };
    /**
     * Stops the settings polling timer. No further polls will be scheduled.
     */
    WingifyBuilder.prototype.stopPolling = function () {
        this.isPollingStopped = true;
        if (this.pollTimerId != null) {
            clearTimeout(this.pollTimerId);
            this.pollTimerId = null;
        }
    };
    /**
     * After settings load, pick pollInterval from settings if init did not set one,
     * then maybe start polling. If qaMode is on, only stop polling.
     */
    WingifyBuilder.prototype.updatePollIntervalAndCheckAndPoll = function (settings, shouldCheckAndPoll) {
        var _a;
        if (this.defaultServiceContainer.isQaMode()) {
            this.stopPolling();
            return;
        }
        if (!this.isValidPollIntervalPassedFromInit) {
            var pollInterval = (_a = settings === null || settings === void 0 ? void 0 : settings.pollInterval) !== null && _a !== void 0 ? _a : constants_1.Constants.POLLING_INTERVAL;
            this.logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.USING_POLL_INTERVAL_FROM_SETTINGS, {
                source: (settings === null || settings === void 0 ? void 0 : settings.pollInterval) ? 'settings' : 'default',
                pollInterval: pollInterval.toString(),
            }));
            this.options.pollInterval = pollInterval;
        }
        if (shouldCheckAndPoll && !this.isValidPollIntervalPassedFromInit) {
            this.checkAndPoll();
        }
    };
    return WingifyBuilder;
}());
exports.WingifyBuilder = WingifyBuilder;
//# sourceMappingURL=WingifyBuilder.js.map