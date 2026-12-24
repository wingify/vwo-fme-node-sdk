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
import { v4 as uuidv4 } from 'uuid';
import { Logger } from '../Logger.js';
import { LogTransportManager } from './TransportManager.js';
import { isObject, isArray, isNull, isString, isUndefined } from '../../../utils/DataTypeUtil.js';
import { getUUID, isWebUuid } from '../../../utils/UuidUtil.js';
import { LogLevelEnum } from '../enums/LogLevelEnum.js';
import { buildMessage } from '../../../utils/LogMessageUtil.js';
import { DebugLogMessagesEnum, ErrorLogMessagesEnum, InfoLogMessagesEnum } from '../../../enums/log-messages/index.js';
import { DebuggerCategoryEnum } from '../../../enums/DebuggerCategoryEnum.js';
import { sendDebugEventToWingify } from '../../../utils/DebuggerServiceUtil.js';
import { getFormattedErrorMessage } from '../../../utils/FunctionUtil.js';
import { Constants } from '../../../constants/index.js';
// Queue and network logs are written while an event is being sent.
// Sending those again calls the same path and overflows the stack.
const troubleshootingFeedbackLogKeys = new Set([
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
export class LogManager extends Logger {
    dateTimeFormat() {
        return new Date().toISOString(); // Default date-time format for log messages
    }
    /**
     * Constructor for LogManager.
     * @param {Record<string, any>} config - Configuration object for LogManager.
     */
    constructor(config) {
        super();
        this.name = Constants.LOGGER_NAME; // Default logger name
        this.requestId = uuidv4(); // Unique request ID generated for each instance
        this.level = LogLevelEnum.ERROR; // Default logging level
        this.prefix = Constants.LOG_PREFIX; // Default prefix for log messages
        this.shouldLogToStandardOutput = false;
        // Counts an in-progress troubleshooting send so a log inside that send stays local.
        this.troubleshootingSendDepth = 0;
        this.config = config;
        // Initialize configuration with defaults or provided values
        this.config.name = config.name || this.name;
        this.config.requestId = config.requestId || this.requestId;
        this.config.level = config.level || this.level;
        this.config.prefix = config.prefix || this.prefix;
        this.config.dateTimeFormat = config.dateTimeFormat || this.dateTimeFormat;
        this.config.shouldLogToStandardOutput = config.shouldLogToStandardOutput || this.shouldLogToStandardOutput;
        this.transportManager = new LogTransportManager(this.config);
        this.handleTransports();
    }
    injectServiceContainer(serviceContainer) {
        this.serviceContainer = serviceContainer;
    }
    /**
     * Handles the initialization and setup of transports based on configuration.
     */
    handleTransports() {
        const transports = this.config.transports;
        if (transports?.length) {
            this.addTransports(this.config.transports);
        }
        else if (this.config.transport && isObject(this.config.transport)) {
            this.addTransport(this.config.transport);
        }
    }
    /**
     * Adds a single transport to the LogManager.
     * @param {Record<any, any>} transport - The transport object to add.
     */
    addTransport(transport) {
        this.transportManager.addTransport(transport);
    }
    /**
     * Adds multiple transports to the LogManager.
     * @param {Array<Record<any, any>>} transports - The list of transport objects to add.
     */
    addTransports(transports) {
        for (let i = 0; i < transports.length; i++) {
            this.addTransport(transports[i]);
        }
    }
    /**
     * Logs a trace message.
     * @param {string} message - The message to log at trace level.
     */
    trace(message) {
        this.transportManager.log(LogLevelEnum.TRACE, message);
    }
    /**
     * Logs a debug message.
     * @param {string} message - The message to log at debug level.
     */
    debug(message) {
        this.transportManager.log(LogLevelEnum.DEBUG, message);
    }
    /**
     * Logs an informational message.
     * @param {string} message - The message to log at info level.
     */
    info(message) {
        this.transportManager.log(LogLevelEnum.INFO, message);
    }
    /**
     * Logs a warning message.
     * @param {string} message - The message to log at warn level.
     */
    warn(message) {
        this.transportManager.log(LogLevelEnum.WARN, message);
    }
    /**
     * Logs an error message.
     * @param {string} message - The message to log at error level.
     */
    error(message) {
        this.transportManager.log(LogLevelEnum.ERROR, message);
    }
    /**
     * Checks if troubleshooting mode is active and the log should be sent to DaCDN.
     * The server turns the mode on with isEnabled. enabledAt is when that happened
     * and does not expire the mode. A userIds list, when present, limits who is uploaded.
     *
     * @param messageTemplateKey - The shared log template key
     * @param userUuid - The UUID of the user for filtering (optional for non-user logs)
     * @returns {boolean} True if the log should be sent, false otherwise
     */
    shouldSendTroubleshootingLog(messageTemplateKey, userUuid) {
        // A log written while another troubleshooting event is being built must stay local.
        if (this.troubleshootingSendDepth > 0) {
            return false;
        }
        // Queue and network success logs are produced by the send itself.
        if (troubleshootingFeedbackLogKeys.has(messageTemplateKey)) {
            return false;
        }
        const troubleshootingConfiguration = this.serviceContainer?.getSettings()?.getTroubleshootingConfig();
        // Absent config, or isEnabled other than true, means the mode is off.
        if (!troubleshootingConfiguration || troubleshootingConfiguration.isEnabled !== true) {
            return false;
        }
        const userIds = troubleshootingConfiguration.userIds;
        // Omitted, null, or empty userIds means send for every user.
        if (!isArray(userIds) || userIds.length === 0) {
            return true;
        }
        // Logs with no user uuid are account-level. Send them without checking the list.
        // Their uuid is created later from the account id and SDK key.
        if (!userUuid) {
            return true;
        }
        // Only send user logs when that uuid, or its rollout-style hash, is in the filter list.
        return this.doesUserMatchTroubleshootingFilter(userUuid, userIds);
    }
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
    doesUserMatchTroubleshootingFilter(userUuid, userIds) {
        // Settings may already contain the same uuid the log is using.
        if (userIds.includes(userUuid)) {
            return true;
        }
        // A valid D/J web visitor id is hashed again for this comparison only.
        if (!isWebUuid(userUuid)) {
            return false;
        }
        const accountId = this.serviceContainer?.getSettings()?.getAccountId();
        // Without an account id the web visitor id cannot be hashed.
        if (isUndefined(accountId) || isNull(accountId) || (isString(accountId) && accountId.length === 0)) {
            return false;
        }
        const hashedWebVisitorUuid = getUUID(userUuid, String(accountId));
        // Rollout force lists store this hash, and troubleshooting settings may too.
        return userIds.includes(hashedWebVisitorUuid);
    }
    /**
     * Middleware method that stores error in DebuggerService and logs it.
     * @param {boolean} shouldSendToWingify - Whether to send the error to Wingify.
     * @param {string} category - The category of the error.
     */
    errorLog(template, data = {}, debugData = {}, shouldSendToWingify = true) {
        try {
            const message = buildMessage(ErrorLogMessagesEnum[template], data);
            this.error(message);
            if (shouldSendToWingify && this.serviceContainer) {
                const debugEventProps = {
                    ...debugData,
                    ...data,
                    msg_t: template,
                    msg: message,
                    lt: LogLevelEnum.ERROR.toString(),
                    cg: DebuggerCategoryEnum.ERROR,
                };
                // send debug event to Wingify
                sendDebugEventToWingify(this.serviceContainer, debugEventProps);
            }
        }
        catch (err) {
            console.error('Got error while logging error' + getFormattedErrorMessage(err));
        }
    }
    /**
     * Logs a debug-level message locally and optionally sends it to DaCDN for troubleshooting.
     * The message is always printed to local console regardless of troubleshooting mode.
     * Sends to DaCDN only when troubleshooting mode is active and applicable to the user.
     *
     * @param messageTemplateKey - The message template key from shared log messages
     * @param templateData - Data to populate the message template variables
     * @param eventMetadata - Event metadata including API name, user UUID, session ID, etc.
     */
    debugLog(messageTemplateKey, templateData = {}, eventMetadata = {}) {
        try {
            // Resolve the shared template the same way errorLog does, then fill placeholders.
            // Fall back to the other level so a debug key logged at info still prints the sentence.
            const resolvedMessageTemplate = DebugLogMessagesEnum[messageTemplateKey] || InfoLogMessagesEnum[messageTemplateKey] || messageTemplateKey;
            const formattedMessage = buildMessage(resolvedMessageTemplate, templateData);
            // Always print debug message locally
            this.debug(formattedMessage);
            // Prefer explicit metadata, then a uuid already present in the log data
            const userUuid = eventMetadata.uuid || templateData.uuid;
            const shouldSendToServer = this.shouldSendTroubleshootingLog(messageTemplateKey, userUuid);
            // Send to DaCDN only if troubleshooting mode allows it
            if (shouldSendToServer && this.serviceContainer) {
                this.sendTroubleshootingLogToWingify(messageTemplateKey, formattedMessage, templateData, eventMetadata, LogLevelEnum.DEBUG);
            }
        }
        catch (err) {
            console.error('Got error while logging debug message: ' + getFormattedErrorMessage(err));
        }
    }
    /**
     * Logs an info-level message locally and optionally sends it to DaCDN for troubleshooting.
     * The message is always printed to local console regardless of troubleshooting mode.
     * Sends to DaCDN only when troubleshooting mode is active and applicable to the user.
     *
     * @param messageTemplateKey - The message template key from shared log messages
     * @param templateData - Data to populate the message template variables
     * @param eventMetadata - Event metadata including API name, user UUID, session ID, etc.
     */
    infoLog(messageTemplateKey, templateData = {}, eventMetadata = {}) {
        try {
            // Resolve the shared template the same way errorLog does, then fill placeholders.
            // Fall back to the other level so an info key logged at debug still prints the sentence.
            const resolvedMessageTemplate = InfoLogMessagesEnum[messageTemplateKey] || DebugLogMessagesEnum[messageTemplateKey] || messageTemplateKey;
            const formattedMessage = buildMessage(resolvedMessageTemplate, templateData);
            // Always print info message locally
            this.info(formattedMessage);
            // Prefer explicit metadata, then a uuid already present in the log data
            const userUuid = eventMetadata.uuid || templateData.uuid;
            const shouldSendToServer = this.shouldSendTroubleshootingLog(messageTemplateKey, userUuid);
            // Send to DaCDN only if troubleshooting mode allows it
            if (shouldSendToServer && this.serviceContainer) {
                this.sendTroubleshootingLogToWingify(messageTemplateKey, formattedMessage, templateData, eventMetadata, LogLevelEnum.INFO);
            }
        }
        catch (err) {
            console.error('Got error while logging info message: ' + getFormattedErrorMessage(err));
        }
    }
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
    sendTroubleshootingLogToWingify(messageTemplateKey, formattedMessage, templateData, eventMetadata, logLevel) {
        // Construct the event payload with troubleshooting category
        const eventPayload = {
            ...eventMetadata,
            ...templateData,
            msg_t: messageTemplateKey,
            msg: formattedMessage,
            lt: logLevel.toString(),
            cg: DebuggerCategoryEnum.TROUBLESHOOTING,
        };
        // Hold the guard across the synchronous enqueue so nested logs are not sent.
        this.troubleshootingSendDepth += 1;
        try {
            sendDebugEventToWingify(this.serviceContainer, eventPayload);
        }
        finally {
            this.troubleshootingSendDepth -= 1;
        }
    }
}
//# sourceMappingURL=LogManager.js.map