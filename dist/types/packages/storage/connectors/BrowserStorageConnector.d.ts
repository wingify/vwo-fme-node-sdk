import { LogManager } from '../../logger';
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
  ttl?: number;
}
/**
 * A class that provides browser storage functionality for managing feature flags and experiments data
 * @class BrowserStorageConnector
 */
export declare class BrowserStorageConnector extends Connector {
  private storage;
  private readonly storageKey;
  private readonly isDisabled;
  protected alwaysUseCachedSettings: boolean;
  protected ttl: number;
  private readonly SETTINGS_KEY;
  private logManager;
  /**
   * Creates an instance of BrowserStorageConnector
   * @param {ClientStorageOptions} [options] - Configuration options for the storage connector
   * @param {string} defaultStorageKey - Default key for storage
   * @param {Storage} [options.provider] - Storage provider (defaults to window.localStorage)
   * @param {boolean} [options.isDisabled] - Whether storage operations should be disabled
   * @param {boolean} [options.alwaysUseCachedSettings] - Whether to always use cached settings
   * @param {number} [options.ttl] - Custom TTL in milliseconds (defaults to Constants.SETTINGS_TTL)
   */
  constructor(options: ClientStorageOptions, defaultStorageKey: string, logManager: LogManager);
  /**
   * Builds log metadata for a storage read or write.
   * The uuid is included only when the caller resolved one.
   *
   * @param userUuid - The uuid of the user whose decision was stored or read.
   * @returns Metadata with uuid when present, otherwise an empty object.
   */
  private buildStorageLogMetadata;
  /**
   * Retrieves all stored data from the storage
   * @private
   * @returns {Record<string, StorageData>} Object containing all stored data
   */
  private getStoredData;
  /**
   * Saves data to the storage
   * @private
   * @param {Record<string, StorageData>} data - The data object to be stored
   */
  private storeData;
  /**
   * Stores feature flag or experiment data for a specific user
   * @public
   * @param {StorageData} data - The data to be stored, containing feature flag or experiment information
   * @returns {Promise<void>} A promise that resolves when the data is successfully stored
   */
  set(data: StorageData, userUuid?: string): Promise<void>;
  /**
   * Retrieves stored feature flag or experiment data for a specific user
   * @public
   * @param {string} featureKey - The key of the feature flag or experiment
   * @param {string} userId - The ID of the user
   * @returns {Promise<StorageData | Record<string, any>>} A promise that resolves to the stored data or {} if not found
   */
  get(featureKey: string, userId: string, userUuid?: string): Promise<StorageData | Record<string, any>>;
  /**
   * Gets the settings from storage with TTL check and validates sdkKey and accountId
   * @public
   * @param {string} sdkKey - The sdkKey to match
   * @param {number|string} accountId - The accountId to match
   * @returns {Promise<ISettingsData>} A promise that resolves to the ISettingsData or empty object if not found
   */
  getSettings(accountId: number, sdkKey: string): Promise<ISettingsData>;
  /**
   * Sets the settings in storage with current timestamp
   * @public
   * @param {ISettingsData} data - The settings data to be stored
   * @returns {Promise<void>} A promise that resolves when the settings are successfully stored
   */
  setSettings(data: ISettingsData): Promise<void>;
  /**
   * Removes stored flag decision data for a user from browser storage.
   *
   * @param featureKey - Feature to delete, or null to delete all features for the user.
   * @param userId - User id whose stored decisions should be removed.
   * @returns {Promise<void>} Resolves when removal completes.
   */
  removeStoredDecisionData(featureKey: string | null, userId: string): Promise<void>;
}
