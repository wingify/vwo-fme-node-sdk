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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServiceContainer = void 0;
var SegmentationManger_1 = require("../packages/segmentation-evaluator/core/SegmentationManger");
var HooksService_1 = __importDefault(require("./HooksService"));
var DataTypeUtil_1 = require("../utils/DataTypeUtil");
var PanicModeForcedRefreshControlService_1 = __importDefault(require("./PanicModeForcedRefreshControlService"));
var GetFlagsBatchContext_1 = require("./GetFlagsBatchContext");
var InternalEventsThrottleService_1 = require("./InternalEventsThrottleService");
var EventDispatchPolicyUtil_1 = require("../utils/EventDispatchPolicyUtil");
var log_messages_1 = require("../enums/log-messages");
var LogMessageUtil_1 = require("../utils/LogMessageUtil");
/**
 * ServiceContainer is a class that contains all the services that are used in the SDK.
 */
var ServiceContainer = /** @class */ (function () {
    function ServiceContainer(options) {
        var _this = this;
        this.BatchEventsQueue = null;
        this.eventDispatchPolicy = EventDispatchPolicyUtil_1.DEFAULT_EVENT_DISPATCH_POLICY;
        this.suppressTrackingCalls = false;
        this.suppressMAU = false;
        this.pollingStopCallback = null;
        this.qaMode = false; // True while QA mode is on.
        this.forceRefreshHandler = null;
        /** Function from WingifyClient that sets the status to SDK_TURNED_OFF when panic turns on. */
        this.onPanicActivatedStatus = null;
        this.internalEventsThrottleService = null;
        this.originalSettingsDocument = {};
        this.vwoOptions = options;
        this.HooksService = new HooksService_1.default(this.vwoOptions);
        this.SegmentationManager = new SegmentationManger_1.SegmentationManager();
        this.panicModeForcedRefreshControlService = new PanicModeForcedRefreshControlService_1.default();
        this.panicModeForcedRefreshControlService.setOnPanicActivated(function () {
            var _a;
            if (_this.BatchEventsQueue) {
                var discardedCount = _this.BatchEventsQueue.discardQueuedEvents();
                if (discardedCount > 0 && _this.logManager) {
                    _this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.EVENTS_DISCARDED_DUE_TO_PANIC_MODE, { count: discardedCount }));
                }
            }
            // Same panic-on listener also updates the client status to SDK_TURNED_OFF.
            (_a = _this.onPanicActivatedStatus) === null || _a === void 0 ? void 0 : _a.call(_this);
        });
    }
    /** Registers the client status update that runs when panic turns on. */
    ServiceContainer.prototype.setOnPanicActivatedStatus = function (handler) {
        this.onPanicActivatedStatus = handler;
    };
    /**
     *
     * @returns ILogManager
     */
    ServiceContainer.prototype.getLogManager = function () {
        return this.logManager;
    };
    /**
     * Sets the log manager.
     * @param logManager - The log manager to set.
     */
    ServiceContainer.prototype.setLogManager = function (logManager) {
        this.logManager = logManager;
        if (this.panicModeForcedRefreshControlService) {
            this.panicModeForcedRefreshControlService.setLogManager(logManager);
        }
    };
    /**
     *
     * @returns SettingsService
     */
    ServiceContainer.prototype.getSettingsService = function () {
        return this.SettingsService;
    };
    /**
     * Sets the settings service.
     * @param settingsService - The settings service to set.
     */
    ServiceContainer.prototype.setSettingsService = function (settingsService) {
        this.SettingsService = settingsService;
    };
    /**
     *
     * @returns HooksService
     */
    ServiceContainer.prototype.getHooksService = function () {
        return this.HooksService;
    };
    /**
     *
     * @returns IWingifyOptions
     */
    ServiceContainer.prototype.getWingifyOptions = function () {
        return this.vwoOptions;
    };
    /**
     *
     * @returns BatchEventsQueue or null if cleared (e.g. after shutdown)
     */
    ServiceContainer.prototype.getBatchEventsQueue = function () {
        return this.BatchEventsQueue;
    };
    /**
     * Sets the batch events queue. Pass null to clear (e.g. on shutdown).
     * @param batchEventsQueue - The batch events queue to set, or null to clear.
     */
    ServiceContainer.prototype.setBatchEventsQueue = function (batchEventsQueue) {
        this.BatchEventsQueue = batchEventsQueue;
    };
    /**
     *
     * @returns SegmentationManager
     */
    ServiceContainer.prototype.getSegmentationManager = function () {
        var _a;
        // Outside getFlags batch workers ALS is unset, so getFlag/trackEvent keep the shared manager.
        return (_a = (0, GetFlagsBatchContext_1.getBatchScopedSegmentationManager)()) !== null && _a !== void 0 ? _a : this.SegmentationManager;
    };
    /**
     *
     * @returns SettingsModel
     */
    ServiceContainer.prototype.getSettings = function () {
        return this.SettingsModel;
    };
    /**
     * Sets the settings model.
     * @param settings - The settings model to set.
     */
    ServiceContainer.prototype.setSettings = function (settings) {
        this.SettingsModel = settings;
    };
    /**
     * Updates the endpoint with the collection prefix.
     * @param endpoint - The endpoint to update.
     * @param isGatewayPassed - If gateway is configured, return endpoint as-is.
     * @returns The updated endpoint with the collection prefix.
     */
    ServiceContainer.prototype.getUpdatedEndpointWithCollectionPrefix = function (endpoint, isGatewayPassed) {
        if (isGatewayPassed === void 0) { isGatewayPassed = false; }
        if (isGatewayPassed) {
            return endpoint;
        }
        if (this.SettingsModel) {
            if (endpoint && this.SettingsModel.getCollectionPrefix() && (0, DataTypeUtil_1.isString)(this.SettingsModel.getCollectionPrefix())) {
                return "/".concat(this.SettingsModel.getCollectionPrefix()).concat(endpoint);
            }
        }
        return endpoint;
    };
    /**
     *
     * @returns NetworkManager
     */
    ServiceContainer.prototype.getNetworkManager = function () {
        return this.NetworkManager;
    };
    /**
     * Sets the network manager.
     * @param networkManager - The network manager to set.
     */
    ServiceContainer.prototype.setNetworkManager = function (networkManager) {
        this.NetworkManager = networkManager;
    };
    /**
     *
     * @returns Storage
     */
    ServiceContainer.prototype.getStorageConnector = function () {
        if (this.Storage) {
            return this.Storage.getConnector();
        }
        return null;
    };
    /**
     * Sets the storage.
     * @param storage - The storage to set.
     */
    ServiceContainer.prototype.setStorage = function (storage) {
        this.Storage = storage;
    };
    /**
     * Returns the service that applies panic-mode and forced settings refresh from settings and DaCDN payloads.
     * @returns The panic / forced-refresh coordination service instance.
     */
    ServiceContainer.prototype.getPanicModeForcedRefreshControlService = function () {
        return this.panicModeForcedRefreshControlService;
    };
    /**
     * Injects the service container into the services.
     * @param serviceContainer - The service container to inject.
     */
    ServiceContainer.prototype.injectServiceContainer = function (serviceContainer) {
        if (this.SettingsService) {
            this.SettingsService.injectServiceContainer(serviceContainer);
        }
        if (this.NetworkManager) {
            this.NetworkManager.injectServiceContainer(serviceContainer);
        }
        if (this.BatchEventsQueue) {
            this.BatchEventsQueue.injectServiceContainer(serviceContainer);
        }
        if (this.logManager) {
            this.logManager.injectServiceContainer(serviceContainer);
        }
    };
    /**
     * Sets the value to determine if the SDK should wait for a network response.
     * @param value - The value to set.
     */
    ServiceContainer.prototype.setShouldWaitForTrackingCalls = function (value) {
        this.shouldWaitForTrackingCalls = value;
    };
    /**
     * Gets the value to determine if the SDK should wait for a network response.
     * @returns The value to determine if the SDK should wait for a network response.
     */
    ServiceContainer.prototype.getShouldWaitForTrackingCalls = function () {
        return this.shouldWaitForTrackingCalls;
    };
    ServiceContainer.prototype.setSuppressTrackingCalls = function (value) {
        this.suppressTrackingCalls = value;
    };
    ServiceContainer.prototype.getSuppressTrackingCalls = function () {
        return this.suppressTrackingCalls;
    };
    ServiceContainer.prototype.setSuppressMAU = function (value) {
        this.suppressMAU = value;
    };
    ServiceContainer.prototype.getSuppressMAU = function () {
        return this.suppressMAU;
    };
    /**
     * Sets the event dispatch policy for browser getFlags/fetchFlags evaluation.
     *
     * @param eventDispatchPolicy - Network dispatch policy for the current evaluation.
     * @returns {void}
     */
    ServiceContainer.prototype.setEventDispatchPolicy = function (eventDispatchPolicy) {
        // Browser workers share this container, so the policy lives here instead of async storage.
        this.eventDispatchPolicy = eventDispatchPolicy;
    };
    /**
     * Returns the container-level event dispatch policy (used on browser, where batch workers have no ALS scope).
     *
     * @returns {EventDispatchPolicy} Container-level event dispatch policy.
     */
    ServiceContainer.prototype.getEventDispatchPolicy = function () {
        return this.eventDispatchPolicy;
    };
    /**
     * Resets event dispatch policy to the default (all events enabled).
     *
     * @returns {void}
     */
    ServiceContainer.prototype.resetEventDispatchPolicy = function () {
        // The next call must not keep a previous fetchFlags block on impressions.
        this.eventDispatchPolicy = EventDispatchPolicyUtil_1.DEFAULT_EVENT_DISPATCH_POLICY;
    };
    /**
     * Registers a callback to stop settings polling (called from WingifyBuilder when polling is started).
     * @param callback - Callback to run when polling should stop, or null to clear.
     */
    ServiceContainer.prototype.setPollingStopCallback = function (callback) {
        this.pollingStopCallback = callback;
    };
    /**
     * Stops settings polling if it was started. No-op if polling was not active.
     */
    ServiceContainer.prototype.stopPolling = function () {
        if (this.pollingStopCallback) {
            this.pollingStopCallback();
        }
    };
    /**
     * Returns true while QA mode is on.
     * Other parts of the SDK check this to decide how to behave during QA.
     */
    ServiceContainer.prototype.isQaMode = function () {
        return this.qaMode === true;
    };
    /**
     * Turns QA mode on or off by saving true or false.
     */
    ServiceContainer.prototype.setQaMode = function (enabled) {
        this.qaMode = enabled === true;
    };
    /**
     * Registers the callback used when a successful collect/batch response signals `forceRefresh`.
     * Wired by VWOClient to `updateSettings(undefined, true)` to avoid importing VWOClient from network utilities.
     *
     * @param handler - Async function to pull latest settings, or `null` to clear.
     */
    ServiceContainer.prototype.setForceRefreshHandler = function (handler) {
        this.forceRefreshHandler = handler;
    };
    /**
     * Returns the handler registered with `setForceRefreshHandler`, if any.
     *
     * @returns The registered handler, or `null` when none is set.
     */
    ServiceContainer.prototype.getForceRefreshHandler = function () {
        return this.forceRefreshHandler;
    };
    /**
     * Returns the internal-events throttle service for the current SDK instance.
     * @returns The lazily initialized internal-events throttle service.
     */
    ServiceContainer.prototype.getInternalEventsThrottleService = function () {
        if (!this.internalEventsThrottleService) {
            this.internalEventsThrottleService = new InternalEventsThrottleService_1.InternalEventsThrottleService(this);
        }
        return this.internalEventsThrottleService;
    };
    /**
     * Stores the raw settings document used for internal-event metadata lookups.
     * @param settingsDocument - The unnormalized settings document from the server or init options.
     */
    ServiceContainer.prototype.setOriginalSettingsDocument = function (settingsDocument) {
        this.originalSettingsDocument = settingsDocument !== null && settingsDocument !== void 0 ? settingsDocument : {};
    };
    /**
     * Returns the raw settings document used for internal-event metadata lookups.
     * @returns The stored settings document.
     */
    ServiceContainer.prototype.getOriginalSettingsDocument = function () {
        return this.originalSettingsDocument;
    };
    return ServiceContainer;
}());
exports.ServiceContainer = ServiceContainer;
//# sourceMappingURL=ServiceContainer.js.map