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

import { SettingsModel } from '../models/settings/SettingsModel';
import { SegmentationManager } from '../packages/segmentation-evaluator/core/SegmentationManger';
import { BatchEventsQueue } from './BatchEventsQueue';
import { IWingifyOptions } from '../models/WingifyOptionsModel';
import { SettingsService } from './SettingsService';
import HooksService from './HooksService';
import { isString } from '../utils/DataTypeUtil';
import { NetworkManager } from '../packages/network-layer/manager/NetworkManager';
import { LogManager } from '../packages/logger';
import { Storage } from '../packages/storage';
import PanicModeForcedRefreshControlService from './PanicModeForcedRefreshControlService';
import { getBatchScopedSegmentationManager } from './GetFlagsBatchContext';
import { InternalEventsThrottleService } from './InternalEventsThrottleService';
import { DEFAULT_EVENT_DISPATCH_POLICY, EventDispatchPolicy } from '../utils/EventDispatchPolicyUtil';
import { InfoLogMessagesEnum } from '../enums/log-messages';
import { buildMessage } from '../utils/LogMessageUtil';

/**
 * ServiceContainer is a class that contains all the services that are used in the SDK.
 */
export class ServiceContainer {
  private logManager: LogManager;
  private SettingsService: SettingsService;
  private HooksService: HooksService;
  private vwoOptions: IWingifyOptions;
  private BatchEventsQueue: BatchEventsQueue | null = null;
  private SegmentationManager: SegmentationManager;
  private SettingsModel: SettingsModel;
  private NetworkManager: NetworkManager;
  private Storage: Storage;
  private shouldWaitForTrackingCalls: boolean;
  private eventDispatchPolicy: EventDispatchPolicy = DEFAULT_EVENT_DISPATCH_POLICY;
  private suppressTrackingCalls: boolean = false;
  private suppressMAU: boolean = false;
  private pollingStopCallback: (() => void) | null = null;
  private qaMode: boolean = false; // True while QA mode is on.
  private forceRefreshHandler: ((isRefreshFromPanicClear?: boolean) => Promise<void>) | null = null;
  private panicModeForcedRefreshControlService: PanicModeForcedRefreshControlService;
  /** Function from WingifyClient that sets the status to SDK_TURNED_OFF when panic turns on. */
  private onPanicActivatedStatus: (() => void) | null = null;
  private internalEventsThrottleService: InternalEventsThrottleService | null = null;
  private originalSettingsDocument: Record<string, any> = {};

  constructor(options: IWingifyOptions) {
    this.vwoOptions = options;
    this.HooksService = new HooksService(this.vwoOptions);
    this.SegmentationManager = new SegmentationManager();
    this.panicModeForcedRefreshControlService = new PanicModeForcedRefreshControlService();
    this.panicModeForcedRefreshControlService.setOnPanicActivated(() => {
      if (this.BatchEventsQueue) {
        const discardedCount = this.BatchEventsQueue.discardQueuedEvents();
        if (discardedCount > 0 && this.logManager) {
          this.logManager.info(
            buildMessage(InfoLogMessagesEnum.EVENTS_DISCARDED_DUE_TO_PANIC_MODE, { count: discardedCount }),
          );
        }
      }
      // Same panic-on listener also updates the client status to SDK_TURNED_OFF.
      this.onPanicActivatedStatus?.();
    });
  }

  /** Registers the client status update that runs when panic turns on. */
  public setOnPanicActivatedStatus(handler: (() => void) | null): void {
    this.onPanicActivatedStatus = handler;
  }

  /**
   *
   * @returns ILogManager
   */
  public getLogManager(): LogManager {
    return this.logManager;
  }

  /**
   * Sets the log manager.
   * @param logManager - The log manager to set.
   */
  public setLogManager(logManager: LogManager): void {
    this.logManager = logManager;
    if (this.panicModeForcedRefreshControlService) {
      this.panicModeForcedRefreshControlService.setLogManager(logManager);
    }
  }

  /**
   *
   * @returns SettingsService
   */
  public getSettingsService(): SettingsService {
    return this.SettingsService;
  }

  /**
   * Sets the settings service.
   * @param settingsService - The settings service to set.
   */
  public setSettingsService(settingsService: SettingsService): void {
    this.SettingsService = settingsService;
  }

  /**
   *
   * @returns HooksService
   */
  public getHooksService(): HooksService {
    return this.HooksService;
  }

  /**
   *
   * @returns IWingifyOptions
   */
  public getWingifyOptions(): IWingifyOptions {
    return this.vwoOptions;
  }

  /**
   *
   * @returns BatchEventsQueue or null if cleared (e.g. after shutdown)
   */
  public getBatchEventsQueue(): BatchEventsQueue | null {
    return this.BatchEventsQueue;
  }

  /**
   * Sets the batch events queue. Pass null to clear (e.g. on shutdown).
   * @param batchEventsQueue - The batch events queue to set, or null to clear.
   */
  public setBatchEventsQueue(batchEventsQueue: BatchEventsQueue | null): void {
    this.BatchEventsQueue = batchEventsQueue;
  }

  /**
   *
   * @returns SegmentationManager
   */
  public getSegmentationManager(): SegmentationManager {
    // Outside getFlags batch workers ALS is unset, so getFlag/trackEvent keep the shared manager.
    return getBatchScopedSegmentationManager() ?? this.SegmentationManager;
  }

  /**
   *
   * @returns SettingsModel
   */
  public getSettings(): SettingsModel {
    return this.SettingsModel;
  }

  /**
   * Sets the settings model.
   * @param settings - The settings model to set.
   */
  public setSettings(settings: SettingsModel): void {
    this.SettingsModel = settings;
  }

  /**
   * Updates the endpoint with the collection prefix.
   * @param endpoint - The endpoint to update.
   * @param isGatewayPassed - If gateway is configured, return endpoint as-is.
   * @returns The updated endpoint with the collection prefix.
   */
  public getUpdatedEndpointWithCollectionPrefix(endpoint: string, isGatewayPassed: boolean = false): string {
    if (isGatewayPassed) {
      return endpoint;
    }
    if (this.SettingsModel) {
      if (endpoint && this.SettingsModel.getCollectionPrefix() && isString(this.SettingsModel.getCollectionPrefix())) {
        return `/${this.SettingsModel.getCollectionPrefix()}${endpoint}`;
      }
    }
    return endpoint;
  }

  /**
   *
   * @returns NetworkManager
   */
  public getNetworkManager(): NetworkManager {
    return this.NetworkManager;
  }

  /**
   * Sets the network manager.
   * @param networkManager - The network manager to set.
   */
  public setNetworkManager(networkManager: NetworkManager): void {
    this.NetworkManager = networkManager;
  }

  /**
   *
   * @returns Storage
   */
  public getStorageConnector(): any {
    if (this.Storage) {
      return this.Storage.getConnector();
    }
    return null;
  }

  /**
   * Sets the storage.
   * @param storage - The storage to set.
   */
  public setStorage(storage: Storage): void {
    this.Storage = storage;
  }

  /**
   * Returns the service that applies panic-mode and forced settings refresh from settings and DaCDN payloads.
   * @returns The panic / forced-refresh coordination service instance.
   */
  public getPanicModeForcedRefreshControlService(): PanicModeForcedRefreshControlService {
    return this.panicModeForcedRefreshControlService;
  }

  /**
   * Injects the service container into the services.
   * @param serviceContainer - The service container to inject.
   */
  public injectServiceContainer(serviceContainer: ServiceContainer): void {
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
  }

  /**
   * Sets the value to determine if the SDK should wait for a network response.
   * @param value - The value to set.
   */
  public setShouldWaitForTrackingCalls(value: boolean): void {
    this.shouldWaitForTrackingCalls = value;
  }

  /**
   * Gets the value to determine if the SDK should wait for a network response.
   * @returns The value to determine if the SDK should wait for a network response.
   */
  public getShouldWaitForTrackingCalls(): boolean {
    return this.shouldWaitForTrackingCalls;
  }

  public setSuppressTrackingCalls(value: boolean): void {
    this.suppressTrackingCalls = value;
  }

  public getSuppressTrackingCalls(): boolean {
    return this.suppressTrackingCalls;
  }

  public setSuppressMAU(value: boolean): void {
    this.suppressMAU = value;
  }

  public getSuppressMAU(): boolean {
    return this.suppressMAU;
  }

  /**
   * Sets the event dispatch policy for browser getFlags/fetchFlags evaluation.
   *
   * @param eventDispatchPolicy - Network dispatch policy for the current evaluation.
   * @returns {void}
   */
  public setEventDispatchPolicy(eventDispatchPolicy: EventDispatchPolicy): void {
    // Browser workers share this container, so the policy lives here instead of async storage.
    this.eventDispatchPolicy = eventDispatchPolicy;
  }

  /**
   * Returns the container-level event dispatch policy (used on browser, where batch workers have no ALS scope).
   *
   * @returns {EventDispatchPolicy} Container-level event dispatch policy.
   */
  public getEventDispatchPolicy(): EventDispatchPolicy {
    return this.eventDispatchPolicy;
  }

  /**
   * Resets event dispatch policy to the default (all events enabled).
   *
   * @returns {void}
   */
  public resetEventDispatchPolicy(): void {
    // The next call must not keep a previous fetchFlags block on impressions.
    this.eventDispatchPolicy = DEFAULT_EVENT_DISPATCH_POLICY;
  }

  /**
   * Registers a callback to stop settings polling (called from WingifyBuilder when polling is started).
   * @param callback - Callback to run when polling should stop, or null to clear.
   */
  public setPollingStopCallback(callback: (() => void) | null): void {
    this.pollingStopCallback = callback;
  }

  /**
   * Stops settings polling if it was started. No-op if polling was not active.
   */
  public stopPolling(): void {
    if (this.pollingStopCallback) {
      this.pollingStopCallback();
    }
  }

  /**
   * Returns true while QA mode is on.
   * Other parts of the SDK check this to decide how to behave during QA.
   */
  public isQaMode(): boolean {
    return this.qaMode === true;
  }

  /**
   * Turns QA mode on or off by saving true or false.
   */
  public setQaMode(enabled: boolean): void {
    this.qaMode = enabled === true;
  }

  /**
   * Registers the callback used when a successful collect/batch response signals `forceRefresh`.
   * Wired by VWOClient to `updateSettings(undefined, true)` to avoid importing VWOClient from network utilities.
   *
   * @param handler - Async function to pull latest settings, or `null` to clear.
   */
  public setForceRefreshHandler(handler: ((isRefreshFromPanicClear?: boolean) => Promise<void>) | null): void {
    this.forceRefreshHandler = handler;
  }

  /**
   * Returns the handler registered with `setForceRefreshHandler`, if any.
   *
   * @returns The registered handler, or `null` when none is set.
   */
  public getForceRefreshHandler(): ((isRefreshFromPanicClear?: boolean) => Promise<void>) | null {
    return this.forceRefreshHandler;
  }

  /**
   * Returns the internal-events throttle service for the current SDK instance.
   * @returns The lazily initialized internal-events throttle service.
   */
  public getInternalEventsThrottleService(): InternalEventsThrottleService {
    if (!this.internalEventsThrottleService) {
      this.internalEventsThrottleService = new InternalEventsThrottleService(this);
    }

    return this.internalEventsThrottleService;
  }

  /**
   * Stores the raw settings document used for internal-event metadata lookups.
   * @param settingsDocument - The unnormalized settings document from the server or init options.
   */
  public setOriginalSettingsDocument(settingsDocument: Record<string, any>): void {
    this.originalSettingsDocument = settingsDocument ?? {};
  }

  /**
   * Returns the raw settings document used for internal-event metadata lookups.
   * @returns The stored settings document.
   */
  public getOriginalSettingsDocument(): Record<string, any> {
    return this.originalSettingsDocument;
  }
}
