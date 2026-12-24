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
import { dynamic } from '../../../types/Common';

import { Logger } from '../Logger';
import { LogTransportManager } from './TransportManager';

import { isObject, isArray, isNull, isString, isUndefined } from '../../../utils/DataTypeUtil';
import { getUUID, isWebUuid } from '../../../utils/UuidUtil';
import { LogLevelEnum } from '../enums/LogLevelEnum';
import { buildMessage } from '../../../utils/LogMessageUtil';
import { DebugLogMessagesEnum, ErrorLogMessagesEnum, InfoLogMessagesEnum } from '../../../enums/log-messages';
import { DebuggerCategoryEnum } from '../../../enums/DebuggerCategoryEnum';
import { sendDebugEventToWingify } from '../../../utils/DebuggerServiceUtil';
import { getFormattedErrorMessage } from '../../../utils/FunctionUtil';
import { ServiceContainer } from '../../../services/ServiceContainer';
import { Constants } from '../../../constants';

type LogTransport = {
  log: (level: string, message: string) => void;
};

// Queue and network logs are written while an event is being sent.
// Sending those again calls the same path and overflows the stack.
const troubleshootingFeedbackLogKeys: ReadonlySet<string> = new Set([
  'EVENT_QUEUE',
  'EVENT_BATCH_BEFORE_FLUSHING',
  'EVENT_BATCH_After_FLUSHING',
  'BATCH_QUEUE_EMPTY',
  'NETWORK_CALL_SUCCESS',
  'IMPRESSION_BATCH_SUCCESS',
  'IMPRESSION_BATCH_FAILED',
]);

/**
 * Interface defining the structure and methods for LogManager.
 */
export interface ILogManager {
  transportManager?: LogTransportManager;
  config?: Record<string, dynamic>;
  name?: string;
  requestId?: string;
  level: string;
  prefix?: string;
  shouldLogToStandardOutput?: boolean;
  dateTimeFormat?: () => string;

  transport?: LogTransport;
  transports?: Array<LogTransport>;

  addTransport?(transportObject: LogTransport): void;
  addTransports?(transportsList: Array<LogTransport>): void;
  errorLog?(
    template: string,
    data?: Record<string, any>,
    debugData?: Record<string, any>,
    shouldSendToWingify?: boolean,
  ): void;
  debugLog?(messageTemplateKey: string, templateData?: Record<string, any>, eventMetadata?: Record<string, any>): void;
  infoLog?(messageTemplateKey: string, templateData?: Record<string, any>, eventMetadata?: Record<string, any>): void;
}

/**
 * LogManager class provides logging functionality with support for multiple transports.
 * It is designed as a singleton to ensure a single instance throughout the application.
 */
export class LogManager extends Logger implements ILogManager {
  transportManager: LogTransportManager;
  config: Record<string, any>;
  name = Constants.LOGGER_NAME; // Default logger name
  requestId = uuidv4(); // Unique request ID generated for each instance
  level = LogLevelEnum.ERROR; // Default logging level
  prefix = Constants.LOG_PREFIX; // Default prefix for log messages
  public dateTimeFormat(): string {
    return new Date().toISOString(); // Default date-time format for log messages
  }
  transport: LogTransport;
  transports: Array<LogTransport>;
  shouldLogToStandardOutput: boolean = false;
  serviceContainer: ServiceContainer;
  // Counts an in-progress troubleshooting send so a log inside that send stays local.
  private troubleshootingSendDepth = 0;
  /**
   * Constructor for LogManager.
   * @param {Record<string, any>} config - Configuration object for LogManager.
   */
  constructor(config?: Record<string, any>) {
    super();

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

  injectServiceContainer(serviceContainer: ServiceContainer): void {
    this.serviceContainer = serviceContainer;
  }

  /**
   * Handles the initialization and setup of transports based on configuration.
   */
  handleTransports(): void {
    const transports = this.config.transports;

    if (transports?.length) {
      this.addTransports(this.config.transports);
    } else if (this.config.transport && isObject(this.config.transport)) {
      this.addTransport(this.config.transport);
    }
  }

  /**
   * Adds a single transport to the LogManager.
   * @param {Record<any, any>} transport - The transport object to add.
   */
  addTransport(transport: Record<any, any>): void {
    this.transportManager.addTransport(transport);
  }

  /**
   * Adds multiple transports to the LogManager.
   * @param {Array<Record<any, any>>} transports - The list of transport objects to add.
   */
  addTransports(transports: Record<any, any>): void {
    for (let i = 0; i < transports.length; i++) {
      this.addTransport(transports[i]);
    }
  }

  /**
   * Logs a trace message.
   * @param {string} message - The message to log at trace level.
   */
  trace(message: string): void {
    this.transportManager.log(LogLevelEnum.TRACE, message);
  }

  /**
   * Logs a debug message.
   * @param {string} message - The message to log at debug level.
   */
  debug(message: string): void {
    this.transportManager.log(LogLevelEnum.DEBUG, message);
  }

  /**
   * Logs an informational message.
   * @param {string} message - The message to log at info level.
   */
  info(message: string): void {
    this.transportManager.log(LogLevelEnum.INFO, message);
  }

  /**
   * Logs a warning message.
   * @param {string} message - The message to log at warn level.
   */
  warn(message: string): void {
    this.transportManager.log(LogLevelEnum.WARN, message);
  }

  /**
   * Logs an error message.
   * @param {string} message - The message to log at error level.
   */
  error(message: string): void {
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
  private shouldSendTroubleshootingLog(messageTemplateKey: string, userUuid?: string): boolean {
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
  private doesUserMatchTroubleshootingFilter(userUuid: string, userIds: string[]): boolean {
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
  errorLog(
    template: string,
    data: Record<string, any> = {},
    debugData: Record<string, any> = {},
    shouldSendToWingify: boolean = true,
  ): void {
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
    } catch (err) {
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
  public debugLog(
    messageTemplateKey: string,
    templateData: Record<string, any> = {},
    eventMetadata: Record<string, any> = {},
  ): void {
    try {
      // Resolve the shared template the same way errorLog does, then fill placeholders.
      // Fall back to the other level so a debug key logged at info still prints the sentence.
      const resolvedMessageTemplate =
        DebugLogMessagesEnum[messageTemplateKey] || InfoLogMessagesEnum[messageTemplateKey] || messageTemplateKey;
      const formattedMessage = buildMessage(resolvedMessageTemplate, templateData);

      // Always print debug message locally
      this.debug(formattedMessage);

      // Prefer explicit metadata, then a uuid already present in the log data
      const userUuid = eventMetadata.uuid || templateData.uuid;
      const shouldSendToServer = this.shouldSendTroubleshootingLog(messageTemplateKey, userUuid);

      // Send to DaCDN only if troubleshooting mode allows it
      if (shouldSendToServer && this.serviceContainer) {
        this.sendTroubleshootingLogToWingify(
          messageTemplateKey,
          formattedMessage,
          templateData,
          eventMetadata,
          LogLevelEnum.DEBUG,
        );
      }
    } catch (err) {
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
  public infoLog(
    messageTemplateKey: string,
    templateData: Record<string, any> = {},
    eventMetadata: Record<string, any> = {},
  ): void {
    try {
      // Resolve the shared template the same way errorLog does, then fill placeholders.
      // Fall back to the other level so an info key logged at debug still prints the sentence.
      const resolvedMessageTemplate =
        InfoLogMessagesEnum[messageTemplateKey] || DebugLogMessagesEnum[messageTemplateKey] || messageTemplateKey;
      const formattedMessage = buildMessage(resolvedMessageTemplate, templateData);

      // Always print info message locally
      this.info(formattedMessage);

      // Prefer explicit metadata, then a uuid already present in the log data
      const userUuid = eventMetadata.uuid || templateData.uuid;
      const shouldSendToServer = this.shouldSendTroubleshootingLog(messageTemplateKey, userUuid);

      // Send to DaCDN only if troubleshooting mode allows it
      if (shouldSendToServer && this.serviceContainer) {
        this.sendTroubleshootingLogToWingify(
          messageTemplateKey,
          formattedMessage,
          templateData,
          eventMetadata,
          LogLevelEnum.INFO,
        );
      }
    } catch (err) {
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
  private sendTroubleshootingLogToWingify(
    messageTemplateKey: string,
    formattedMessage: string,
    templateData: Record<string, any>,
    eventMetadata: Record<string, any>,
    logLevel: LogLevelEnum,
  ): void {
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
    } finally {
      this.troubleshootingSendDepth -= 1;
    }
  }
}
