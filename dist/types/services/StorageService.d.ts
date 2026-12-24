import { ContextModel } from '../models/user/ContextModel';
import { ServiceContainer } from './ServiceContainer';
export interface IStorageService {
  getDataInStorage(
    featureKey: any,
    context: ContextModel,
    serviceContainer: ServiceContainer,
  ): Promise<Record<any, any>>;
  setDataInStorage(data: Record<any, any>, serviceContainer: ServiceContainer): Promise<void>;
}
export declare class StorageService implements IStorageService {
  private storageData;
  private serviceContainer;
  constructor(serviceContainer: ServiceContainer);
  /**
   * Resolves the uuid for a storage log.
   * Uses the same rule as getFlag: a web visitor id stays as-is, any other id is hashed.
   *
   * @param userId - The raw user id stored with the decision.
   * @returns The user uuid, or undefined when the id or account id is missing.
   */
  private resolveStorageUserUuid;
  /**
   * Retrieves data from storage based on the feature key and user ID.
   * @param featureKey The key to identify the feature data.
   * @param user The user object containing at least an ID.
   * @returns A promise that resolves to the data retrieved or an error/storage status enum.
   */
  getDataInStorage(featureKey: any, context: ContextModel): Promise<Record<any, any>>;
  /**
   * Stores data in the storage.
   * @param data The data to be stored as a record.
   * @returns A promise that resolves to true if data is successfully stored, otherwise false.
   */
  setDataInStorage(data: Record<any, any>): Promise<void>;
  /**
   * Gets the settings from storage.
   * @param accountId The account ID.
   * @param sdkKey The SDK key.
   * @returns {Promise<Record<string, any>>} A promise that resolves to the settings or empty object if not found.
   */
  getSettingsFromStorage(
    accountId: number,
    sdkKey: string,
    shouldFetchFreshSettings?: boolean,
  ): Promise<Record<string, any>>;
  /**
   * Sets the settings in storage.
   * @param accountId The account ID.
   * @param sdkKey The SDK key.
   * @param settings The settings to be stored.
   * @returns {Promise<void>} A promise that resolves when the settings are successfully stored.
   */
  setSettingsInStorage(accountId: number, sdkKey: string, settings: Record<string, any>): Promise<void>;
  /**
   * Fetches fresh settings and updates the storage with a new timestamp
   */
  setFreshSettingsInStorage(accountId: number, sdkKey: string): Promise<void>;
  /**
   * Removes stored flag decision data for a user from the configured storage connector.
   *
   * @param featureKey - Feature to delete, or null to delete every feature for the user.
   * @param userId - User id whose stored decisions should be removed.
   * @returns {boolean} True when remove completed without throwing; false when connector has no remove.
   */
  removeDataInStorage(featureKey: string | null, userId: string): Promise<boolean>;
}
