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
import { Constants } from '../../../constants';
import { Deferred } from '../../../utils/PromiseUtil';
import { LogManager } from '../../logger';
import { isNumber, isBoolean, isNull, isUndefined, isString } from '../../../utils/DataTypeUtil';
import { getFormattedErrorMessage } from '../../../utils/FunctionUtil';
import { Connector, ISettingsData } from '../Connector';

/**
 * Interface representing the structure of data to be stored
 * @interface StorageData
 */
export interface StorageData {
  rolloutId?: string;
  rolloutKey?: string;
  rolloutVariationId?: string;
  experimentKey?: string;
  experimentId?: string;
  experimentVariationId?: string;
  isInHoldoutId?: string[];
  notInHoldoutId?: string[];
  [key: string]: any;
}

/**
 * Interface for configuring the storage connector
 * @interface ClientStorageOptions
 */
export interface ClientStorageOptions {
  key?: string;
  provider?: Storage;
  isDisabled?: boolean;
  alwaysUseCachedSettings?: boolean;
  ttl?: number; // Custom TTL in milliseconds
}

/**
 * A class that provides browser storage functionality for managing feature flags and experiments data
 * @class BrowserStorageConnector
 */
export class BrowserStorageConnector extends Connector {
  private storage: Storage;
  private readonly storageKey: string;
  private readonly isDisabled: boolean;
  protected alwaysUseCachedSettings: boolean;
  protected ttl: number;
  private readonly SETTINGS_KEY: string = Constants.DEFAULT_SETTINGS_STORAGE_KEY;
  private logManager: LogManager;

  /**
   * Creates an instance of BrowserStorageConnector
   * @param {ClientStorageOptions} [options] - Configuration options for the storage connector
   * @param {string} defaultStorageKey - Default key for storage
   * @param {Storage} [options.provider] - Storage provider (defaults to window.localStorage)
   * @param {boolean} [options.isDisabled] - Whether storage operations should be disabled
   * @param {boolean} [options.alwaysUseCachedSettings] - Whether to always use cached settings
   * @param {number} [options.ttl] - Custom TTL in milliseconds (defaults to Constants.SETTINGS_TTL)
   */
  constructor(options: ClientStorageOptions, defaultStorageKey: string, logManager: LogManager) {
    super();
    this.storageKey = options?.key || defaultStorageKey;
    this.logManager = logManager;
    this.storage = options?.provider || window.localStorage;
    this.isDisabled = options?.isDisabled || false;
    this.alwaysUseCachedSettings = options?.alwaysUseCachedSettings || false;

    //options.ttl should be greater than 1 minute
    if (!isNumber(options?.ttl) || options.ttl < Constants.MIN_TTL_MS) {
      this.logManager.debugLog('INVALID_TTL_USING_DEFAULT', {}, {});
      this.ttl = Constants.SETTINGS_TTL;
    } else {
      this.ttl = options?.ttl || Constants.SETTINGS_TTL;
    }

    if (!isBoolean(options?.alwaysUseCachedSettings)) {
      this.logManager.debugLog('INVALID_ALWAYS_USE_CACHED_SETTINGS', {}, {});
      this.alwaysUseCachedSettings = false;
    } else {
      this.alwaysUseCachedSettings = options?.alwaysUseCachedSettings || false;
    }
  }

  /**
   * Builds log metadata for a storage read or write.
   * The uuid is included only when the caller resolved one.
   *
   * @param userUuid - The uuid of the user whose decision was stored or read.
   * @returns Metadata with uuid when present, otherwise an empty object.
   */
  private buildStorageLogMetadata(userUuid?: string): Record<string, string> {
    // A missing uuid keeps the old account-level log shape.
    if (!isString(userUuid) || userUuid.length === 0) {
      return {};
    }

    // The troubleshooting filter reads uuid from this metadata.
    return { uuid: userUuid };
  }

  /**
   * Retrieves all stored data from the storage
   * @private
   * @returns {Record<string, StorageData>} Object containing all stored data
   */
  private getStoredData(): Record<string, StorageData> {
    if (this.isDisabled) return {};
    try {
      const data = this.storage.getItem(this.storageKey);
      return data ? JSON.parse(data) : {};
    } catch (error) {
      this.logManager.errorLog(
        'ERROR_READING_DATA_FROM_BROWSER_STORAGE',
        {
          err: getFormattedErrorMessage(error),
        },
        { an: Constants.STORAGE },
      );
      return {};
    }
  }

  /**
   * Saves data to the storage
   * @private
   * @param {Record<string, StorageData>} data - The data object to be stored
   */
  private storeData(data: Record<string, StorageData>): void {
    if (this.isDisabled) return;
    try {
      const serializedData = JSON.stringify(data);
      this.storage.setItem(this.storageKey, serializedData);
    } catch (error) {
      this.logManager.errorLog(
        'ERROR_STORING_DATA_IN_BROWSER_STORAGE',
        {
          err: getFormattedErrorMessage(error),
        },
        { an: Constants.STORAGE },
      );
    }
  }

  /**
   * Stores feature flag or experiment data for a specific user
   * @public
   * @param {StorageData} data - The data to be stored, containing feature flag or experiment information
   * @returns {Promise<void>} A promise that resolves when the data is successfully stored
   */
  public set(data: StorageData, userUuid?: string): Promise<void> {
    const deferredObject = new Deferred();
    if (this.isDisabled) {
      deferredObject.resolve();
    } else {
      try {
        const storedData = this.getStoredData();
        const key = `${data.featureKey}_${data.userId}`;
        storedData[key] = data;
        this.storeData(storedData);
        // Attach the user uuid so troubleshooting can filter this log. The stored row stays unchanged.
        this.logManager.infoLog('STORED_DATA_IN_STORAGE', { key }, this.buildStorageLogMetadata(userUuid));
        deferredObject.resolve();
      } catch (error) {
        this.logManager.errorLog(
          'ERROR_STORING_DATA_IN_BROWSER_STORAGE',
          {
            err: getFormattedErrorMessage(error),
          },
          { an: Constants.STORAGE },
        );
        deferredObject.reject(error);
      }
    }

    return deferredObject.promise;
  }

  /**
   * Retrieves stored feature flag or experiment data for a specific user
   * @public
   * @param {string} featureKey - The key of the feature flag or experiment
   * @param {string} userId - The ID of the user
   * @returns {Promise<StorageData | Record<string, any>>} A promise that resolves to the stored data or {} if not found
   */
  public get(featureKey: string, userId: string, userUuid?: string): Promise<StorageData | Record<string, any>> {
    const deferredObject = new Deferred();
    if (this.isDisabled) {
      deferredObject.resolve({});
    } else {
      try {
        const storedData = this.getStoredData();
        const key = `${featureKey}_${userId}`;
        const dataToReturn = storedData[key] ?? {};
        // Attach the user uuid so troubleshooting can filter this log.
        this.logManager.infoLog('RETRIEVED_DATA_FROM_STORAGE', { key }, this.buildStorageLogMetadata(userUuid));
        deferredObject.resolve(dataToReturn);
      } catch (error) {
        this.logManager.errorLog(
          'ERROR_READING_DATA_FROM_BROWSER_STORAGE',
          {
            err: getFormattedErrorMessage(error),
          },
          { an: Constants.STORAGE },
        );
        deferredObject.resolve({});
      }
    }

    return deferredObject.promise;
  }

  /**
   * Gets the settings from storage with TTL check and validates sdkKey and accountId
   * @public
   * @param {string} sdkKey - The sdkKey to match
   * @param {number|string} accountId - The accountId to match
   * @returns {Promise<ISettingsData>} A promise that resolves to the ISettingsData or empty object if not found
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public getSettings(accountId: number, sdkKey: string): Promise<ISettingsData> {
    const deferredObject = new Deferred();
    if (this.isDisabled) {
      deferredObject.resolve({});
    } else {
      try {
        const storedData = this.getStoredData();
        const settingsData = storedData[this.SETTINGS_KEY];
        // Decode sdkKey if present
        if (settingsData && settingsData.settings && settingsData.settings.sdkKey) {
          try {
            settingsData.settings.sdkKey = atob(settingsData.settings.sdkKey);
          } catch (e) {
            this.logManager.errorLog(
              'ERROR_DECODING_SDK_KEY_FROM_STORAGE',
              {
                err: getFormattedErrorMessage(e),
              },
              { an: Constants.STORAGE },
            );
          }
        }
        deferredObject.resolve(settingsData);
      } catch (error) {
        deferredObject.resolve({});
      }
    }

    return deferredObject.promise;
  }

  /**
   * Sets the settings in storage with current timestamp
   * @public
   * @param {ISettingsData} data - The settings data to be stored
   * @returns {Promise<void>} A promise that resolves when the settings are successfully stored
   */
  public setSettings(data: ISettingsData): Promise<void> {
    const deferredObject = new Deferred();
    if (this.isDisabled) {
      deferredObject.resolve();
    } else {
      try {
        const storedData = this.getStoredData();
        if (data.settings && data.settings.sdkKey) {
          data.settings.sdkKey = btoa(data.settings.sdkKey);
        }
        storedData[this.SETTINGS_KEY] = data;
        this.storeData(storedData);
        deferredObject.resolve();
      } catch (error) {
        deferredObject.reject(error);
      }
    }

    return deferredObject.promise;
  }

  /**
   * Removes stored flag decision data for a user from browser storage.
   *
   * @param featureKey - Feature to delete, or null to delete all features for the user.
   * @param userId - User id whose stored decisions should be removed.
   * @returns {Promise<void>} Resolves when removal completes.
   */
  public removeStoredDecisionData(featureKey: string | null, userId: string): Promise<void> {
    const deferredObject = new Deferred();
    // Disabled storage and calls without a user id are a successful no-op.
    if (this.isDisabled || !userId) {
      deferredObject.resolve();
      return deferredObject.promise;
    }
    try {
      const storedData = this.getStoredData();
      // A specific feature is stored under featureKey_userId. Null means wipe every feature.
      if (!isNull(featureKey) && !isUndefined(featureKey)) {
        const storageEntryKey = `${featureKey}_${userId}`;
        delete storedData[storageEntryKey];
      } else {
        // Keep cached settings and other users. Only this user's decision rows are removed.
        Object.keys(storedData).forEach((storageEntryKey) => {
          if (storageEntryKey === this.SETTINGS_KEY) {
            return;
          }
          const storageEntry = storedData[storageEntryKey];
          // Match on the stored user id, because the map key also contains the feature name.
          if (storageEntry && String(storageEntry.userId) === String(userId)) {
            delete storedData[storageEntryKey];
          }
        });
      }
      this.storeData(storedData);
      deferredObject.resolve();
    } catch (error) {
      // StorageService logs this rejection and turns it into a false result.
      this.logManager.errorLog(
        'ERROR_STORING_DATA_IN_BROWSER_STORAGE',
        {
          err: getFormattedErrorMessage(error),
        },
        { an: Constants.STORAGE },
      );
      deferredObject.reject(error);
    }
    return deferredObject.promise;
  }
}
