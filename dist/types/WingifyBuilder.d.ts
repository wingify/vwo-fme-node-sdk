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
import { dynamic } from './types/Common';
import { LogManager } from './packages/logger';
import { NetworkManager } from './packages/network-layer';
import { Storage } from './packages/storage';
import { IWingifyClient } from './WingifyClient';
import { SettingsService } from './services/SettingsService';
import { IWingifyOptions } from './models/WingifyOptionsModel';
import { BatchEventsQueue } from './services/BatchEventsQueue';
import { ServiceContainer } from './services/ServiceContainer';
export interface IWingifyBuilder {
  settings: Record<any, any>;
  storage: Storage;
  logManager: LogManager;
  isSettingsFetchInProgress: boolean;
  wingifyInstance: IWingifyClient;
  build(settings: Record<any, any>): IWingifyClient;
  fetchSettings(): Promise<Record<any, any>>;
  setSettingsService(): this;
  getSettings(force: boolean): Promise<Record<any, any>>;
  setStorage(): this;
  setNetworkManager(): this;
  initPolling(): this;
  setLogger(): this;
}
export declare class WingifyBuilder implements IWingifyBuilder {
  readonly sdkKey: string;
  readonly options: IWingifyOptions;
  private settingFileManager;
  settings: Record<any, any>;
  storage: Storage;
  logManager: LogManager;
  originalSettings: dynamic;
  isSettingsFetchInProgress: boolean;
  wingifyInstance: IWingifyClient;
  batchEventsQueue: BatchEventsQueue;
  private isValidPollIntervalPassedFromInit;
  private pollTimerId;
  private isPollingStopped;
  isSettingsValid: boolean;
  settingsFetchTime: number | undefined;
  networkManager: NetworkManager;
  defaultServiceContainer: ServiceContainer;
  constructor(options: IWingifyOptions);
  /**
   * Sets the network manager with the provided client and development mode options.
   * @returns {this} The instance of this builder.
   */
  setNetworkManager(): this;
  initBatching(): this;
  /**
   * Fetches settings asynchronously, ensuring no parallel fetches.
   * @returns {Promise<SettingsModel>} A promise that resolves to the fetched settings.
   */
  fetchSettings(): Promise<Record<any, any>>;
  /**
   * Gets the settings, fetching them if not cached or if forced.
   * @returns {Promise<SettingsModel>} A promise that resolves to the settings.
   */
  getSettings(): Promise<Record<any, any>>;
  /**
   * Sets the storage connector based on the provided storage options.
   * @returns {this} The instance of this builder.
   */
  setStorage(): this;
  /**
   * Sets the settings manager with the provided options.
   * @returns {this} The instance of this builder.
   */
  setSettingsService(): this;
  /**
   * Returns the logger.
   * @returns {LogManager} The logger.
   */
  getLogger(): LogManager;
  /**
   * Returns the settings manager.
   * @returns {SettingsService} The settings manager.
   */
  getSettingsService(): SettingsService;
  /**
   * Returns the storage.
   * @returns {Storage} The storage.
   */
  getStorage(): Storage;
  /**
   * Sets the logger with the provided logger options.
   * @returns {this} The instance of this builder.
   */
  setLogger(): this;
  /**
   * Sets the analytics callback with the provided analytics options.
   * @returns {this} The instance of this builder.
   */
  /**
   * Generates a random user ID based on the provided API key.
   * @returns {string} The generated random user ID.
   */
  getRandomUserId(): string;
  /**
   * Initializes the batching with the provided batch events options.
   * @returns {this} The instance of this builder.
   */
  /**
   * Registers the function that stops settings polling, then starts the settings poll timer.
   *
   * When QA mode is turned on, setQaMode(true) stops polling.
   * If QA mode is already on, this method records the interval but does not start the timer.
   * @returns {this} The instance of this builder.
   */
  initPolling(): this;
  /**
   * Builds a new WingifyClient instance with the provided settings.
   * @param {SettingsModel} settings - The settings for the WingifyClient.
   * @returns {WingifyClient} The new WingifyClient instance.
   */
  build(settings: Record<any, any>): IWingifyClient;
  /**
   * Starts the poll loop. If qaMode is on, stop any timer and return —
   * polling must stay off for the whole QA session.
   */
  checkAndPoll(): void;
  /**
   * Stops the settings polling timer. No further polls will be scheduled.
   */
  stopPolling(): void;
  /**
   * After settings load, pick pollInterval from settings if init did not set one,
   * then maybe start polling. If qaMode is on, only stop polling.
   */
  private updatePollIntervalAndCheckAndPoll;
}
