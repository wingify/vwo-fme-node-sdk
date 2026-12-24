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
import { dynamic } from '../../../types/Common';
import { Logger } from '../Logger';
import { LogTransportManager } from './TransportManager';
import { LogLevelEnum } from '../enums/LogLevelEnum';
import { ServiceContainer } from '../../../services/ServiceContainer';
type LogTransport = {
  log: (level: string, message: string) => void;
};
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
export declare class LogManager extends Logger implements ILogManager {
  transportManager: LogTransportManager;
  config: Record<string, any>;
  name: string;
  requestId: any;
  level: LogLevelEnum;
  prefix: string;
  dateTimeFormat(): string;
  transport: LogTransport;
  transports: Array<LogTransport>;
  shouldLogToStandardOutput: boolean;
  serviceContainer: ServiceContainer;
  private troubleshootingSendDepth;
  /**
   * Constructor for LogManager.
   * @param {Record<string, any>} config - Configuration object for LogManager.
   */
  constructor(config?: Record<string, any>);
  injectServiceContainer(serviceContainer: ServiceContainer): void;
  /**
   * Handles the initialization and setup of transports based on configuration.
   */
  handleTransports(): void;
  /**
   * Adds a single transport to the LogManager.
   * @param {Record<any, any>} transport - The transport object to add.
   */
  addTransport(transport: Record<any, any>): void;
  /**
   * Adds multiple transports to the LogManager.
   * @param {Array<Record<any, any>>} transports - The list of transport objects to add.
   */
  addTransports(transports: Record<any, any>): void;
  /**
   * Logs a trace message.
   * @param {string} message - The message to log at trace level.
   */
  trace(message: string): void;
  /**
   * Logs a debug message.
   * @param {string} message - The message to log at debug level.
   */
  debug(message: string): void;
  /**
   * Logs an informational message.
   * @param {string} message - The message to log at info level.
   */
  info(message: string): void;
  /**
   * Logs a warning message.
   * @param {string} message - The message to log at warn level.
   */
  warn(message: string): void;
  /**
   * Logs an error message.
   * @param {string} message - The message to log at error level.
   */
  error(message: string): void;
  /**
   * Checks if troubleshooting mode is active and the log should be sent to DaCDN.
   * The server turns the mode on with isEnabled. enabledAt is when that happened
   * and does not expire the mode. A userIds list, when present, limits who is uploaded.
   *
   * @param messageTemplateKey - The shared log template key
   * @param userUuid - The UUID of the user for filtering (optional for non-user logs)
   * @returns {boolean} True if the log should be sent, false otherwise
   */
  private shouldSendTroubleshootingLog;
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
  private doesUserMatchTroubleshootingFilter;
  /**
   * Middleware method that stores error in DebuggerService and logs it.
   * @param {boolean} shouldSendToWingify - Whether to send the error to Wingify.
   * @param {string} category - The category of the error.
   */
  errorLog(
    template: string,
    data?: Record<string, any>,
    debugData?: Record<string, any>,
    shouldSendToWingify?: boolean,
  ): void;
  /**
   * Logs a debug-level message locally and optionally sends it to DaCDN for troubleshooting.
   * The message is always printed to local console regardless of troubleshooting mode.
   * Sends to DaCDN only when troubleshooting mode is active and applicable to the user.
   *
   * @param messageTemplateKey - The message template key from shared log messages
   * @param templateData - Data to populate the message template variables
   * @param eventMetadata - Event metadata including API name, user UUID, session ID, etc.
   */
  debugLog(messageTemplateKey: string, templateData?: Record<string, any>, eventMetadata?: Record<string, any>): void;
  /**
   * Logs an info-level message locally and optionally sends it to DaCDN for troubleshooting.
   * The message is always printed to local console regardless of troubleshooting mode.
   * Sends to DaCDN only when troubleshooting mode is active and applicable to the user.
   *
   * @param messageTemplateKey - The message template key from shared log messages
   * @param templateData - Data to populate the message template variables
   * @param eventMetadata - Event metadata including API name, user UUID, session ID, etc.
   */
  infoLog(messageTemplateKey: string, templateData?: Record<string, any>, eventMetadata?: Record<string, any>): void;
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
  private sendTroubleshootingLogToWingify;
}
export {};
