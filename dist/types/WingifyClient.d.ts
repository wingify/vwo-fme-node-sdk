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
import { Storage } from './packages/storage';
import { Flag } from './api/GetFlag';
import { SettingsModel } from './models/settings/SettingsModel';
import { dynamic } from './types/Common';
import { IWingifyOptions } from './models/WingifyOptionsModel';
import { ServiceContainer } from './services/ServiceContainer';
import { SettingsControlApplyMode } from './services/PanicModeForcedRefreshControlService';
import { SdkStatusCodeEnum } from './enums/SdkStatusCodeEnum';
export interface IWingifyClient {
  readonly options?: IWingifyOptions;
  settings: SettingsModel;
  originalSettings: Record<any, any>;
  isSettingsValid: boolean;
  settingsFetchTime: number | undefined;
  isAliasingEnabled: boolean;
  getFlag(featureKey: string, context: Record<string, any>): Promise<Flag>;
  getFlags(flagNames: string[] | null | undefined, context: Record<string, any>): Promise<Record<string, Flag>>;
  fetchFlags(flagNames: string[] | null | undefined, context: Record<string, any>): Promise<Record<string, Flag>>;
  trackEvent(
    eventName: string,
    context: Record<string, any>,
    eventProperties?: Record<string, dynamic>,
  ): Promise<Record<string, boolean>>;
  setAttribute(
    attributeKey: string,
    attributeValue: boolean | string | number,
    context: Record<string, any>,
  ): Promise<void>;
  setAttribute(attributes: Record<string, boolean | string | number>, context: Record<string, any>): Promise<void>;
  updateSettings(
    settings?: Record<string, any>,
    isViaWebhook?: boolean,
    isRefreshFromPanicClear?: boolean,
    controlApplyMode?: SettingsControlApplyMode,
  ): Promise<void>;
  flushEvents(): Promise<Record<string, any>>;
  shutdown(): Promise<void>;
  setAlias(context: Record<string, any> | string, aliasId: string): Promise<boolean>;
  getStatus(): Promise<SdkStatusCodeEnum>;
}
export declare class WingifyClient implements IWingifyClient {
  settings: SettingsModel;
  originalSettings: Record<any, any>;
  storage: Storage;
  wingifyClientInstance: WingifyClient;
  isSettingsValid: boolean;
  settingsFetchTime: number | undefined;
  isAliasingEnabled: boolean;
  serviceContainer: ServiceContainer;
  options?: IWingifyOptions;
  private isShutdown;
  /** Saved while shutdown is running. Later calls wait on this. */
  private shutdownPromise;
  /** Current status of this client. A new init() does not change it. */
  private lifecycleStatus;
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
  constructor(settings: Record<any, any>, options: IWingifyOptions, serviceContainer: ServiceContainer);
  /**
   * Sends the SDK init event and usage stats event
   * @param usageStatsUtil - The usage stats util to use for sending the usage stats event
   */
  private sendSdkInitAndUsageStatsEvents;
  /**
   * Retrieves the value of a feature flag for a given feature key and context.
   * This method validates the feature key and context, ensures the settings are valid, and then uses the FlagApi to get the flag value.
   *
   * @param {string} featureKey - The key of the feature to retrieve.
   * @param {ContextModel} context - The context in which the feature flag is being retrieved, must include a valid user ID.
   * @returns {Promise<Flag>} - A promise that resolves to the feature flag value.
   */
  getFlag(featureKey: string, context: Record<string, any>): Promise<Flag>;
  /**
   * Evaluates multiple feature flags for a user and returns them keyed by feature key.
   * Impression and debugger calls are always sent, matching getFlag.
   *
   * @param flagNames - Feature keys to evaluate, or null/empty to evaluate all settings features.
   * @param context - User context; must include a valid user id.
   * @returns {Promise<Record<string, Flag>>} Evaluated flags keyed by feature key.
   */
  getFlags(flagNames: string[] | null | undefined, context: Record<string, any>): Promise<Record<string, Flag>>;
  /**
   * Evaluates multiple feature flags without sending impression or debugger calls.
   * MAU usage tracking (`vwo_feTrackUsage`) is still sent when enabled for the account.
   * Call `Flag.exposeResult()` later to send deferred `vwo_variationShown` impressions.
   *
   * @param flagNames - Feature keys to evaluate, or null/empty to evaluate all settings features.
   * @param context - User context; must include a valid user id.
   * @returns {Promise<Record<string, Flag>>} Evaluated flags keyed by feature key.
   */
  fetchFlags(flagNames: string[] | null | undefined, context: Record<string, any>): Promise<Record<string, Flag>>;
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
  private evaluateFlags;
  /**
   * Builds disabled flags for the requested keys after validation or execution failure.
   *
   * @param flagNames - Requested feature keys from the caller.
   * @param context - Raw caller context used to populate flag metadata.
   * @returns {Record<string, Flag>} Disabled flags keyed by requested feature key.
   */
  private buildDisabledFlags;
  /**
   * Tracks an event with specified properties and context.
   * This method validates the types of the inputs and ensures the settings and user context are valid before proceeding.
   *
   * @param {string} eventName - The name of the event to track.
   * @param {ContextModel} context - The context in which the event is being tracked, must include a valid user ID.
   * @param {Record<string, dynamic>} eventProperties - The properties associated with the event.
   * @returns {Promise<Record<string, boolean>>} - A promise that resolves to the result of the tracking operation.
   */
  trackEvent(
    eventName: string,
    context: Record<string, any>,
    eventProperties?: Record<string, dynamic>,
  ): Promise<Record<string, boolean>>;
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
  setAttribute(
    attributeOrAttributes: string | Record<string, boolean | string | number>,
    attributeValueOrContext?: boolean | string | number | Record<string, any>,
    context?: Record<string, any>,
  ): Promise<void>;
  /**
   * Updates the settings by fetching the latest settings from the Wingify server.
   * @param settings - The settings to update.
   * @param isViaWebhook - Whether to fetch the settings from the webhook endpoint.
   * @returns Promise<void>
   */
  updateSettings(
    settings?: Record<string, any>,
    isViaWebhook?: boolean,
    isRefreshFromPanicClear?: boolean,
    controlApplyMode?: SettingsControlApplyMode,
  ): Promise<void>;
  /**
   * Apply a QA-mutated settings object to live settings only.
   *
   * `preserveOriginalSettings=true` so the server snapshot is not overwritten.
   * Returns false if the schema is invalid — the panel must not treat that as
   * a successful force. Never throws.
   */
  applyQaMutatedSettings(settings: Record<string, any>): boolean;
  /**
   * True while the QA assistant is open (qaMode on ServiceContainer).
   */
  isQaMode(): boolean;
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
  setQaMode(enabled: boolean): void;
  /**
   * Flushes the events manually from the batch events queue
   */
  flushEvents(): Promise<Record<string, any>>;
  /**
   * Sets alias for a given user ID
   * @param contextOrUserId - The context containing user ID or the user ID directly
   * @param aliasId - The alias identifier to set
   * @returns Promise<boolean> - Returns true if successful, false otherwise
   */
  setAlias(contextOrUserId: Record<string, any> | string, aliasId: string): Promise<boolean>;
  /**
   * Applies the Pulse identity rules when Pulse pre-seg is enabled and the feature uses survey segments.
   * @param featureKey - Feature being evaluated.
   * @param context - Original getFlag context.
   * @param apiName - Calling API name for UUID derivation logs.
   * @returns {Record<string, any>} Context to continue evaluation with (may use `_vwo_uuid` as id).
   */
  private applyPulsePreSegmentationIdentity;
  /**
   * Applies SmartCode `_vwo_uuid` cookie identity when Pulse pre-segmentation is enabled at init.
   * Shared by getFlag (after feature gate), trackEvent, and setAttribute.
   *
   * @param context - Caller context; may omit `id` when the cookie should identify the visitor.
   * @param apiName - Calling API name for UUID derivation when comparing ids.
   * @returns {Record<string, any>} Context to evaluate with (may set `id` from the cookie).
   */
  private applyPulseCookieIdentity;
  /**
   * Generates a UUID from the context.id
   * @param context - The context to generate the UUID from
   * @param apiName - The name of the API calling this method
   * @returns The UUID generated from the context.id
   */
  private getUUIDFromContext;
  /** Returns this client's current status. A new init() does not change it. */
  getStatus(): Promise<SdkStatusCodeEnum>;
  /** Drops queued events and cancels the batch timer so a failed init does not keep flushing. */
  private stopBatchingAfterInitFailure;
  /** Final client status after setup. Panic mode wins over SDK_INITIALIZED. */
  private resolveLifecycleStatusAfterClientSetup;
  /** Hook panic on/off into init() onStatus and getStatus(). */
  private registerPanicModeLifecycleStatusHooks;
  /** If panic is off but the status is still SDK_TURNED_OFF, set it to SDK_INITIALIZED. */
  private syncLifecycleStatusWithPanicLatch;
  /** onStatus from init() options. Shutdown updates use the same callback. */
  private getLifecycleStatusCallback;
  /**
   * Save the status, then call init()'s onStatus for the shutdown that is running.
   */
  private notifyShutdownStatus;
  /**
   * Stop this client. Send leftover events, then stop polling.
   * If panic is on, leftover events are discarded instead of flushed.
   * Init onStatus gets SDK_SHUTTING_DOWN, then SDK_SHUTDOWN or SDK_SHUTDOWN_FAILED.
   * If shutdown is already running, this call waits.
   * If that shutdown finishes, this call returns.
   * If that shutdown fails, the first waiting call tries again. The others wait for that try.
   * If shutdown already finished, a later call returns and sends SDK_SHUTDOWN to onStatus.
   */
  shutdown(): Promise<void>;
  /**
   * Wait for the shutdown that is already running.
   * If that shutdown fails, this call tries again.
   */
  private waitForRunningShutdown;
  /**
   * Applies or defers sdkMetaInfo panic / refresh. Polling confirms panic on/off via collector ping
   * (stale panic rejected; logs only after ping). Force-refresh is not confirmed via ping from polling.
   *
   * @param settings - Normalized settings JSON (must include `lastUpdatedOn` for snapshot detection).
   * @param mode - How this snapshot was obtained.
   * @returns void
   */
  private handleSettingsControlFlags;
  /**
   * Confirms panic with a control ping. DaCDN response is the source of truth.
   */
  private confirmControlViaCollectPing;
}
