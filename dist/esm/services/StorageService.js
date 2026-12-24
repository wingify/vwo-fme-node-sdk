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
import { StorageEnum } from '../enums/StorageEnum.js';
import { isEmptyObject, isFunction, isNull, isNumber, isString, isUndefined } from '../utils/DataTypeUtil.js';
import { Deferred } from '../utils/PromiseUtil.js';
import { ApiEnum } from '../enums/ApiEnum.js';
import { getFormattedErrorMessage } from '../utils/FunctionUtil.js';
import { Constants } from '../constants/index.js';
import { SettingsSchema } from '../models/schemas/SettingsSchemaValidation.js';
import { resolveUserUuid } from '../utils/UuidUtil.js';
export class StorageService {
    constructor(serviceContainer) {
        this.storageData = {};
        this.serviceContainer = serviceContainer;
    }
    /**
     * Resolves the uuid for a storage log.
     * Uses the same rule as getFlag: a web visitor id stays as-is, any other id is hashed.
     *
     * @param userId - The raw user id stored with the decision.
     * @returns The user uuid, or undefined when the id or account id is missing.
     */
    resolveStorageUserUuid(userId) {
        // A missing user id cannot be matched against the troubleshooting list.
        if (isNull(userId) || isUndefined(userId)) {
            return undefined;
        }
        // Storage may receive a numeric id. Hashing and web-uuid checks need a string.
        const normalizedUserId = isString(userId) ? userId : isNumber(userId) ? String(userId) : undefined;
        if (!isString(normalizedUserId) || normalizedUserId.length === 0) {
            return undefined;
        }
        const settings = this.serviceContainer.getSettings();
        // Prefer the parsed settings account id, then the settings service copy.
        const accountId = settings?.getAccountId()?.toString() || this.serviceContainer.getSettingsService()?.accountId?.toString();
        if (!isString(accountId) || accountId.length === 0) {
            return undefined;
        }
        // Hashing rules come from settings. Web connectivity stays on unless it is explicitly false.
        return resolveUserUuid(normalizedUserId, accountId, settings?.getIsWebConnectivityEnabled());
    }
    /**
     * Retrieves data from storage based on the feature key and user ID.
     * @param featureKey The key to identify the feature data.
     * @param user The user object containing at least an ID.
     * @returns A promise that resolves to the data retrieved or an error/storage status enum.
     */
    async getDataInStorage(featureKey, context) {
        const deferredObject = new Deferred();
        // Check if the storage instance is available
        if (isNull(this.serviceContainer.getStorageConnector()) ||
            isUndefined(this.serviceContainer.getStorageConnector())) {
            deferredObject.resolve(StorageEnum.STORAGE_UNDEFINED);
        }
        else {
            // Resolve the same uuid getFlag uses, so the storage log can follow the userIds filter.
            const userUuid = this.resolveStorageUserUuid(context.getId());
            this.serviceContainer
                .getStorageConnector()
                .get(featureKey, context.getId(), userUuid)
                .then((data) => {
                deferredObject.resolve(data);
            })
                .catch((err) => {
                this.serviceContainer
                    .getLogManager()
                    .errorLog('ERROR_READING_STORED_DATA_IN_STORAGE', { err }, { an: ApiEnum.GET_FLAG, uuid: context.getUuid(), sId: context.getSessionId() });
                deferredObject.resolve(StorageEnum.NO_DATA_FOUND);
            });
        }
        return deferredObject.promise;
    }
    /**
     * Stores data in the storage.
     * @param data The data to be stored as a record.
     * @returns A promise that resolves to true if data is successfully stored, otherwise false.
     */
    async setDataInStorage(data) {
        const deferredObject = new Deferred();
        // Check if the storage instance is available
        if (this.serviceContainer.getStorageConnector() === null ||
            this.serviceContainer.getStorageConnector() === undefined) {
            deferredObject.resolve(false);
        }
        else {
            // Pass the uuid beside the stored data. The connector must not write it into storage.
            const userUuid = this.resolveStorageUserUuid(data?.userId);
            this.serviceContainer
                .getStorageConnector()
                .set(data, userUuid)
                .then(() => {
                deferredObject.resolve(true);
            })
                .catch(() => {
                deferredObject.resolve(false);
            });
        }
        return deferredObject.promise;
    }
    /**
     * Gets the settings from storage.
     * @param accountId The account ID.
     * @param sdkKey The SDK key.
     * @returns {Promise<Record<string, any>>} A promise that resolves to the settings or empty object if not found.
     */
    async getSettingsFromStorage(accountId, sdkKey, shouldFetchFreshSettings = true) {
        const deferredObject = new Deferred();
        try {
            // check if the storage instance is available and has the getSettings method
            if (this.serviceContainer.getStorageConnector() &&
                typeof this.serviceContainer.getStorageConnector().getSettings === 'function') {
                // get the settingsData from storage
                const settingsData = await this.serviceContainer.getStorageConnector().getSettings(accountId, sdkKey);
                if (!settingsData || isEmptyObject(settingsData)) {
                    // if no settings data is found, resolve the promise with empty object
                    deferredObject.resolve({});
                    return deferredObject.promise;
                }
                // if settings data is found, get the settings and last updated timestamp
                const { settings, timestamp } = settingsData;
                // Check for sdkKey and accountId match
                if (!settings || settings.sdkKey !== sdkKey || String(settings.accountId ?? settings.a) !== String(accountId)) {
                    this.serviceContainer.getLogManager().infoLog('SETTINGS_CACHE_MISS_KEY_ACCOUNT_ID_MISMATCH', {}, {});
                    deferredObject.resolve({});
                    return deferredObject.promise;
                }
                const shouldUseCachedSettings = this.serviceContainer.getStorageConnector().alwaysUseCachedSettings || Constants.ALWAYS_USE_CACHED_SETTINGS;
                if (shouldUseCachedSettings) {
                    this.serviceContainer.getLogManager().infoLog('SETTINGS_USING_CACHED_SETTINGS', {}, {});
                    deferredObject.resolve(settings);
                    return deferredObject.promise;
                }
                // get the current time
                const currentTime = Date.now();
                const settingsTTL = this.serviceContainer.getStorageConnector().ttl || Constants.SETTINGS_TTL;
                // check if the settings are expired based on the last updated timestamp
                if (currentTime - timestamp > settingsTTL) {
                    this.serviceContainer.getLogManager().infoLog('SETTINGS_EXPIRED', {}, {});
                    deferredObject.resolve({});
                }
                else {
                    // if settings are not expired, then return the existing settings and update the settings in storage with new timestamp
                    this.serviceContainer.getLogManager().infoLog('SETTINGS_RETRIEVED_FROM_STORAGE', {}, {});
                    if (shouldFetchFreshSettings) {
                        // if shouldFetchFreshSettings is true, then fetch fresh settings asynchronously and update the storage with new timestamp
                        this.setFreshSettingsInStorage(accountId, sdkKey);
                    }
                    // decode sdkKey if present in the settings
                    if (settings && settings.sdkKey) {
                        try {
                            settings.sdkKey = atob(settings.sdkKey);
                        }
                        catch (e) {
                            this.serviceContainer.getLogManager().errorLog('ERROR_DECODING_SDK_KEY_FROM_STORAGE', {
                                err: getFormattedErrorMessage(e),
                            }, { an: Constants.STORAGE });
                        }
                    }
                    deferredObject.resolve(settings);
                }
            }
            else {
                deferredObject.resolve({});
            }
        }
        catch (error) {
            this.serviceContainer
                .getLogManager()
                .errorLog('ERROR_READING_SETTINGS_FROM_STORAGE', { err: getFormattedErrorMessage(error) }, { an: Constants.STORAGE });
            deferredObject.resolve({});
        }
        return deferredObject.promise;
    }
    /**
     * Sets the settings in storage.
     * @param accountId The account ID.
     * @param sdkKey The SDK key.
     * @param settings The settings to be stored.
     * @returns {Promise<void>} A promise that resolves when the settings are successfully stored.
     */
    async setSettingsInStorage(accountId, sdkKey, settings) {
        const deferredObject = new Deferred();
        try {
            // check if the storage instance is available and has the setSettings method
            if (this.serviceContainer.getStorageConnector() &&
                typeof this.serviceContainer.getStorageConnector().setSettings === 'function') {
                // clone the settings to avoid mutating the original object
                const clonedSettings = { ...settings };
                // create the settings to store object with the cloned settings and the current timestamp
                const settingsToStore = { settings: clonedSettings, timestamp: Date.now() };
                // set the settings in storage
                await this.serviceContainer.getStorageConnector().setSettings(settingsToStore);
                this.serviceContainer.getLogManager().infoLog('SETTINGS_SUCCESSFULLY_STORED', {}, {});
                deferredObject.resolve();
            }
            else {
                deferredObject.resolve();
            }
        }
        catch (error) {
            this.serviceContainer
                .getLogManager()
                .errorLog('ERROR_STORING_SETTINGS_IN_STORAGE', { err: getFormattedErrorMessage(error) }, { an: Constants.STORAGE });
            deferredObject.resolve();
        }
        return deferredObject.promise;
    }
    /**
     * Fetches fresh settings and updates the storage with a new timestamp
     */
    async setFreshSettingsInStorage(accountId, sdkKey) {
        const deferredObject = new Deferred();
        // Fetch fresh settings asynchronously and update storage
        if (this.serviceContainer.getSettingsService() &&
            this.serviceContainer.getStorageConnector() &&
            typeof this.serviceContainer.getStorageConnector().setSettings === 'function') {
            this.serviceContainer
                .getSettingsService()
                .fetchSettings()
                .then(async (freshSettings) => {
                if (freshSettings) {
                    const normalizedSettings = this.serviceContainer.getSettingsService().normalizeSettings(freshSettings);
                    const isSettingsValid = new SettingsSchema().isSettingsValid(normalizedSettings);
                    if (isSettingsValid) {
                        await this.setSettingsInStorage(accountId, sdkKey, normalizedSettings);
                        this.serviceContainer.getLogManager().infoLog('SETTINGS_UPDATED_WITH_FRESH_DATA', {}, {});
                    }
                }
                deferredObject.resolve();
            })
                .catch((error) => {
                this.serviceContainer.getLogManager().errorLog('ERROR_STORING_FRESH_SETTINGS_IN_STORAGE', {
                    err: getFormattedErrorMessage(error),
                }, { an: Constants.STORAGE });
                deferredObject.resolve();
            });
            return deferredObject.promise;
        }
    }
    /**
     * Removes stored flag decision data for a user from the configured storage connector.
     *
     * @param featureKey - Feature to delete, or null to delete every feature for the user.
     * @param userId - User id whose stored decisions should be removed.
     * @returns {boolean} True when remove completed without throwing; false when connector has no remove.
     */
    async removeDataInStorage(featureKey, userId) {
        const storageConnector = this.serviceContainer.getStorageConnector();
        // Connectors that never stored decisions have no remove method, so there is nothing to delete.
        if (!storageConnector || !isFunction(storageConnector.removeStoredDecisionData)) {
            return false;
        }
        try {
            await storageConnector.removeStoredDecisionData(featureKey, userId);
            return true;
        }
        catch (error) {
            // A storage failure must not throw out of the user API that triggered the wipe.
            this.serviceContainer
                .getLogManager()
                .errorLog('ERROR_REMOVING_STORED_DATA_IN_STORAGE', { err: getFormattedErrorMessage(error) }, { an: Constants.STORAGE }, false);
            return false;
        }
    }
}
//# sourceMappingURL=StorageService.js.map