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
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.LogManager = void 0;
var uuid_1 = require("uuid");
var Logger_1 = require("../Logger");
var TransportManager_1 = require("./TransportManager");
var DataTypeUtil_1 = require("../../../utils/DataTypeUtil");
var UuidUtil_1 = require("../../../utils/UuidUtil");
var LogLevelEnum_1 = require("../enums/LogLevelEnum");
var LogMessageUtil_1 = require("../../../utils/LogMessageUtil");
var log_messages_1 = require("../../../enums/log-messages");
var DebuggerCategoryEnum_1 = require("../../../enums/DebuggerCategoryEnum");
var DebuggerServiceUtil_1 = require("../../../utils/DebuggerServiceUtil");
var FunctionUtil_1 = require("../../../utils/FunctionUtil");
var constants_1 = require("../../../constants");
// Queue and network logs are written while an event is being sent.
// Sending those again calls the same path and overflows the stack.
var troubleshootingFeedbackLogKeys = new Set([
    'EVENT_QUEUE',
    'EVENT_BATCH_BEFORE_FLUSHING',
    'EVENT_BATCH_After_FLUSHING',
    'BATCH_QUEUE_EMPTY',
    'NETWORK_CALL_SUCCESS',
    'IMPRESSION_BATCH_SUCCESS',
    'IMPRESSION_BATCH_FAILED',
]);
/**
 * LogManager class provides logging functionality with support for multiple transports.
 * It is designed as a singleton to ensure a single instance throughout the application.
 */
var LogManager = /** @class */ (function (_super) {
    __extends(LogManager, _super);
    /**
     * Constructor for LogManager.
     * @param {Record<string, any>} config - Configuration object for LogManager.
     */
    function LogManager(config) {
        var _this = _super.call(this) || this;
        _this.name = constants_1.Constants.LOGGER_NAME; // Default logger name
        _this.requestId = (0, uuid_1.v4)(); // Unique request ID generated for each instance
        _this.level = LogLevelEnum_1.LogLevelEnum.ERROR; // Default logging level
        _this.prefix = constants_1.Constants.LOG_PREFIX; // Default prefix for log messages
        _this.shouldLogToStandardOutput = false;
        // Counts an in-progress troubleshooting send so a log inside that send stays local.
        _this.troubleshootingSendDepth = 0;
        _this.config = config;
        // Initialize configuration with defaults or provided values
        _this.config.name = config.name || _this.name;
        _this.config.requestId = config.requestId || _this.requestId;
        _this.config.level = config.level || _this.level;
        _this.config.prefix = config.prefix || _this.prefix;
        _this.config.dateTimeFormat = config.dateTimeFormat || _this.dateTimeFormat;
        _this.config.shouldLogToStandardOutput = config.shouldLogToStandardOutput || _this.shouldLogToStandardOutput;
        _this.transportManager = new TransportManager_1.LogTransportManager(_this.config);
        _this.handleTransports();
        return _this;
    }
    LogManager.prototype.dateTimeFormat = function () {
        return new Date().toISOString(); // Default date-time format for log messages
    };
    LogManager.prototype.injectServiceContainer = function (serviceContainer) {
        this.serviceContainer = serviceContainer;
    };
    /**
     * Handles the initialization and setup of transports based on configuration.
     */
    LogManager.prototype.handleTransports = function () {
        var transports = this.config.transports;
        if (transports === null || transports === void 0 ? void 0 : transports.length) {
            this.addTransports(this.config.transports);
        }
        else if (this.config.transport && (0, DataTypeUtil_1.isObject)(this.config.transport)) {
            this.addTransport(this.config.transport);
        }
    };
    /**
     * Adds a single transport to the LogManager.
     * @param {Record<any, any>} transport - The transport object to add.
     */
    LogManager.prototype.addTransport = function (transport) {
        this.transportManager.addTransport(transport);
    };
    /**
     * Adds multiple transports to the LogManager.
     * @param {Array<Record<any, any>>} transports - The list of transport objects to add.
     */
    LogManager.prototype.addTransports = function (transports) {
        for (var i = 0; i < transports.length; i++) {
            this.addTransport(transports[i]);
        }
    };
    /**
     * Logs a trace message.
     * @param {string} message - The message to log at trace level.
     */
    LogManager.prototype.trace = function (message) {
        this.transportManager.log(LogLevelEnum_1.LogLevelEnum.TRACE, message);
    };
    /**
     * Logs a debug message.
     * @param {string} message - The message to log at debug level.
     */
    LogManager.prototype.debug = function (message) {
        this.transportManager.log(LogLevelEnum_1.LogLevelEnum.DEBUG, message);
    };
    /**
     * Logs an informational message.
     * @param {string} message - The message to log at info level.
     */
    LogManager.prototype.info = function (message) {
        this.transportManager.log(LogLevelEnum_1.LogLevelEnum.INFO, message);
    };
    /**
     * Logs a warning message.
     * @param {string} message - The message to log at warn level.
     */
    LogManager.prototype.warn = function (message) {
        this.transportManager.log(LogLevelEnum_1.LogLevelEnum.WARN, message);
    };
    /**
     * Logs an error message.
     * @param {string} message - The message to log at error level.
     */
    LogManager.prototype.error = function (message) {
        this.transportManager.log(LogLevelEnum_1.LogLevelEnum.ERROR, message);
    };
    /**
     * Checks if troubleshooting mode is active and the log should be sent to DaCDN.
     * The server turns the mode on with isEnabled. enabledAt is when that happened
     * and does not expire the mode. A userIds list, when present, limits who is uploaded.
     *
     * @param messageTemplateKey - The shared log template key
     * @param userUuid - The UUID of the user for filtering (optional for non-user logs)
     * @returns {boolean} True if the log should be sent, false otherwise
     */
    LogManager.prototype.shouldSendTroubleshootingLog = function (messageTemplateKey, userUuid) {
        var _a, _b;
        // A log written while another troubleshooting event is being built must stay local.
        if (this.troubleshootingSendDepth > 0) {
            return false;
        }
        // Queue and network success logs are produced by the send itself.
        if (troubleshootingFeedbackLogKeys.has(messageTemplateKey)) {
            return false;
        }
        var troubleshootingConfiguration = (_b = (_a = this.serviceContainer) === null || _a === void 0 ? void 0 : _a.getSettings()) === null || _b === void 0 ? void 0 : _b.getTroubleshootingConfig();
        // Absent config, or isEnabled other than true, means the mode is off.
        if (!troubleshootingConfiguration || troubleshootingConfiguration.isEnabled !== true) {
            return false;
        }
        var userIds = troubleshootingConfiguration.userIds;
        // Omitted, null, or empty userIds means send for every user.
        if (!(0, DataTypeUtil_1.isArray)(userIds) || userIds.length === 0) {
            return true;
        }
        // Logs with no user uuid are account-level. Send them without checking the list.
        // Their uuid is created later from the account id and SDK key.
        if (!userUuid) {
            return true;
        }
        // Only send user logs when that uuid, or its rollout-style hash, is in the filter list.
        return this.doesUserMatchTroubleshootingFilter(userUuid, userIds);
    };
    /**
     * Checks whether a user uuid is allowed by the troubleshooting userIds list.
     * A normal uuid is compared as-is. A valid web visitor id is also hashed,
     * the same way rollout force-user lists store ids, so a re-hashed settings
     * value still matches.
     *
     * @param userUuid - The uuid on the troubleshooting log.
     * @param userIds - The hashed or raw ids from settings.
     * @returns {boolean} True when the user is in the list.
     */
    LogManager.prototype.doesUserMatchTroubleshootingFilter = function (userUuid, userIds) {
        var _a, _b;
        // Settings may already contain the same uuid the log is using.
        if (userIds.includes(userUuid)) {
            return true;
        }
        // A valid D/J web visitor id is hashed again for this comparison only.
        if (!(0, UuidUtil_1.isWebUuid)(userUuid)) {
            return false;
        }
        var accountId = (_b = (_a = this.serviceContainer) === null || _a === void 0 ? void 0 : _a.getSettings()) === null || _b === void 0 ? void 0 : _b.getAccountId();
        // Without an account id the web visitor id cannot be hashed.
        if ((0, DataTypeUtil_1.isUndefined)(accountId) || (0, DataTypeUtil_1.isNull)(accountId) || ((0, DataTypeUtil_1.isString)(accountId) && accountId.length === 0)) {
            return false;
        }
        var hashedWebVisitorUuid = (0, UuidUtil_1.getUUID)(userUuid, String(accountId));
        // Rollout force lists store this hash, and troubleshooting settings may too.
        return userIds.includes(hashedWebVisitorUuid);
    };
    /**
     * Middleware method that stores error in DebuggerService and logs it.
     * @param {boolean} shouldSendToWingify - Whether to send the error to Wingify.
     * @param {string} category - The category of the error.
     */
    LogManager.prototype.errorLog = function (template, data, debugData, shouldSendToWingify) {
        if (data === void 0) { data = {}; }
        if (debugData === void 0) { debugData = {}; }
        if (shouldSendToWingify === void 0) { shouldSendToWingify = true; }
        try {
            var message = (0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum[template], data);
            this.error(message);
            if (shouldSendToWingify && this.serviceContainer) {
                var debugEventProps = __assign(__assign(__assign({}, debugData), data), { msg_t: template, msg: message, lt: LogLevelEnum_1.LogLevelEnum.ERROR.toString(), cg: DebuggerCategoryEnum_1.DebuggerCategoryEnum.ERROR });
                // send debug event to Wingify
                (0, DebuggerServiceUtil_1.sendDebugEventToWingify)(this.serviceContainer, debugEventProps);
            }
        }
        catch (err) {
            console.error('Got error while logging error' + (0, FunctionUtil_1.getFormattedErrorMessage)(err));
        }
    };
    /**
     * Logs a debug-level message locally and optionally sends it to DaCDN for troubleshooting.
     * The message is always printed to local console regardless of troubleshooting mode.
     * Sends to DaCDN only when troubleshooting mode is active and applicable to the user.
     *
     * @param messageTemplateKey - The message template key from shared log messages
     * @param templateData - Data to populate the message template variables
     * @param eventMetadata - Event metadata including API name, user UUID, session ID, etc.
     */
    LogManager.prototype.debugLog = function (messageTemplateKey, templateData, eventMetadata) {
        if (templateData === void 0) { templateData = {}; }
        if (eventMetadata === void 0) { eventMetadata = {}; }
        try {
            // Resolve the shared template the same way errorLog does, then fill placeholders.
            // Fall back to the other level so a debug key logged at info still prints the sentence.
            var resolvedMessageTemplate = log_messages_1.DebugLogMessagesEnum[messageTemplateKey] || log_messages_1.InfoLogMessagesEnum[messageTemplateKey] || messageTemplateKey;
            var formattedMessage = (0, LogMessageUtil_1.buildMessage)(resolvedMessageTemplate, templateData);
            // Always print debug message locally
            this.debug(formattedMessage);
            // Prefer explicit metadata, then a uuid already present in the log data
            var userUuid = eventMetadata.uuid || templateData.uuid;
            var shouldSendToServer = this.shouldSendTroubleshootingLog(messageTemplateKey, userUuid);
            // Send to DaCDN only if troubleshooting mode allows it
            if (shouldSendToServer && this.serviceContainer) {
                this.sendTroubleshootingLogToWingify(messageTemplateKey, formattedMessage, templateData, eventMetadata, LogLevelEnum_1.LogLevelEnum.DEBUG);
            }
        }
        catch (err) {
            console.error('Got error while logging debug message: ' + (0, FunctionUtil_1.getFormattedErrorMessage)(err));
        }
    };
    /**
     * Logs an info-level message locally and optionally sends it to DaCDN for troubleshooting.
     * The message is always printed to local console regardless of troubleshooting mode.
     * Sends to DaCDN only when troubleshooting mode is active and applicable to the user.
     *
     * @param messageTemplateKey - The message template key from shared log messages
     * @param templateData - Data to populate the message template variables
     * @param eventMetadata - Event metadata including API name, user UUID, session ID, etc.
     */
    LogManager.prototype.infoLog = function (messageTemplateKey, templateData, eventMetadata) {
        if (templateData === void 0) { templateData = {}; }
        if (eventMetadata === void 0) { eventMetadata = {}; }
        try {
            // Resolve the shared template the same way errorLog does, then fill placeholders.
            // Fall back to the other level so an info key logged at debug still prints the sentence.
            var resolvedMessageTemplate = log_messages_1.InfoLogMessagesEnum[messageTemplateKey] || log_messages_1.DebugLogMessagesEnum[messageTemplateKey] || messageTemplateKey;
            var formattedMessage = (0, LogMessageUtil_1.buildMessage)(resolvedMessageTemplate, templateData);
            // Always print info message locally
            this.info(formattedMessage);
            // Prefer explicit metadata, then a uuid already present in the log data
            var userUuid = eventMetadata.uuid || templateData.uuid;
            var shouldSendToServer = this.shouldSendTroubleshootingLog(messageTemplateKey, userUuid);
            // Send to DaCDN only if troubleshooting mode allows it
            if (shouldSendToServer && this.serviceContainer) {
                this.sendTroubleshootingLogToWingify(messageTemplateKey, formattedMessage, templateData, eventMetadata, LogLevelEnum_1.LogLevelEnum.INFO);
            }
        }
        catch (err) {
            console.error('Got error while logging info message: ' + (0, FunctionUtil_1.getFormattedErrorMessage)(err));
        }
    };
    /**
     * Sends a troubleshooting log event to DaCDN via the vwo_sdkDebug endpoint.
     * Constructs the payload with troubleshooting category and appropriate log level.
     *
     * @param messageTemplateKey - The message template key
     * @param formattedMessage - The formatted message string
     * @param templateData - Template variable data
     * @param eventMetadata - Event metadata (API name, UUID, session ID, etc.)
     * @param logLevel - The log level (DEBUG or INFO)
     */
    LogManager.prototype.sendTroubleshootingLogToWingify = function (messageTemplateKey, formattedMessage, templateData, eventMetadata, logLevel) {
        // Construct the event payload with troubleshooting category
        var eventPayload = __assign(__assign(__assign({}, eventMetadata), templateData), { msg_t: messageTemplateKey, msg: formattedMessage, lt: logLevel.toString(), cg: DebuggerCategoryEnum_1.DebuggerCategoryEnum.TROUBLESHOOTING });
        // Hold the guard across the synchronous enqueue so nested logs are not sent.
        this.troubleshootingSendDepth += 1;
        try {
            (0, DebuggerServiceUtil_1.sendDebugEventToWingify)(this.serviceContainer, eventPayload);
        }
        finally {
            this.troubleshootingSendDepth -= 1;
        }
    };
    return LogManager;
}(Logger_1.Logger));
exports.LogManager = LogManager;
//# sourceMappingURL=LogManager.js.map