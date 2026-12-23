import { RequestModel } from '../packages/network-layer/index.js';
import { Deferred } from '../utils/PromiseUtil.js';
import { Constants } from '../constants/index.js';
import { HTTPS_PROTOCOL, HTTP_PROTOCOL } from '../constants/Url.js';
import { HttpMethodEnum } from '../enums/HttpMethodEnum.js';
import { DebugLogMessagesEnum, InfoLogMessagesEnum } from '../enums/log-messages/index.js';
import { SettingsSchema } from '../models/schemas/SettingsSchemaValidation.js';
import { buildMessage } from '../utils/LogMessageUtil.js';
import { createNetWorkAndRetryDebugEvent, getSettingsPath } from '../utils/NetworkUtil.js';
import { sendDebugEventToWingify } from '../utils/DebuggerServiceUtil.js';
import { getFormattedErrorMessage } from '../utils/FunctionUtil.js';
import { ApiEnum } from '../enums/ApiEnum.js';
import { StorageService } from './StorageService.js';
import { isEmptyObject } from '../utils/DataTypeUtil.js';
import { SDKMetaUtil } from '../utils/SDKMetaUtil.js';
export class SettingsService {
    constructor(options, logManager) {
        this.isGatewayServiceProvided = false;
        this.settingsFetchTime = undefined; //time taken to fetch the settings
        this.isSettingsValid = false;
        this.proxyProvided = false;
        this.isStorageServiceProvided = false;
        this.isEdgeEnvironment = false;
        this.isSettingsProvidedInInit = false;
        this.startTimeForInit = undefined;
        this.gatewayServiceConfig = {
            hostname: null,
            protocol: null,
            port: null,
        };
        this.logManager = logManager;
        this.sdkKey = options.sdkKey;
        this.accountId = options.accountId;
        this.expiry = options?.settings?.expiry || Constants.SETTINGS_EXPIRY;
        this.networkTimeout = options?.settings?.timeout || Constants.SETTINGS_TIMEOUT;
        this.isStorageServiceProvided = options?.isStorageServiceProvided || false;
        if (options?.edgeConfig && Object.keys(options?.edgeConfig).length > 0) {
            this.isEdgeEnvironment = true;
        }
        // if sdk is running in browser environment then set isGatewayServiceProvided to true
        // when gatewayService is not provided then we dont update the url and let it point to dacdn by default
        // Check if sdk running in browser and not in edge/serverless environment
        if (typeof process === 'undefined' && typeof XMLHttpRequest !== 'undefined') {
            this.isGatewayServiceProvided = true;
        }
        // Handle proxyUrl config
        if (options?.proxyUrl) {
            this.proxyProvided = true;
            let parsedUrl;
            if (options.proxyUrl.startsWith(HTTP_PROTOCOL) || options.proxyUrl.startsWith(HTTPS_PROTOCOL)) {
                parsedUrl = new URL(`${options.proxyUrl}`);
            }
            else {
                parsedUrl = new URL(`${HTTPS_PROTOCOL}${options.proxyUrl}`);
            }
            this.hostname = parsedUrl.hostname;
            this.protocol = parsedUrl.protocol.replace(':', '');
            if (parsedUrl.port) {
                this.port = parseInt(parsedUrl.port);
            }
        }
        //if gateway is provided and proxy is not provided then only we will replace the hostname, protocol and port
        if (options?.gatewayService?.url) {
            let parsedUrl;
            this.isGatewayServiceProvided = true;
            if (options.gatewayService.url.startsWith(HTTP_PROTOCOL) ||
                options.gatewayService.url.startsWith(HTTPS_PROTOCOL)) {
                parsedUrl = new URL(`${options.gatewayService.url}`);
            }
            else if (options.gatewayService?.protocol) {
                parsedUrl = new URL(`${options.gatewayService.protocol}://${options.gatewayService.url}`);
            }
            else {
                parsedUrl = new URL(`${HTTPS_PROTOCOL}${options.gatewayService.url}`);
            }
            // dont replace the hostname, protocol and port if proxy is provided
            if (!this.proxyProvided) {
                this.hostname = parsedUrl.hostname;
                this.protocol = parsedUrl.protocol.replace(':', '');
                if (parsedUrl.port) {
                    this.port = parseInt(parsedUrl.port);
                }
                else if (options.gatewayService?.port) {
                    this.port = options.gatewayService.port;
                }
            }
            else {
                this.gatewayServiceConfig.hostname = parsedUrl.hostname;
                this.gatewayServiceConfig.protocol = parsedUrl.protocol.replace(':', '');
                if (parsedUrl.port) {
                    this.gatewayServiceConfig.port = parseInt(parsedUrl.port);
                }
                else if (options.gatewayService?.port) {
                    this.gatewayServiceConfig.port = options.gatewayService.port;
                }
            }
        }
        else {
            if (!this.proxyProvided) {
                this.hostname = Constants.HOST_NAME;
            }
        }
        if (this.proxyProvided || options?.gatewayService?.url) {
            // Proxy and gateway route all traffic through a single host
            this.collectionHostname = this.hostname;
        }
        else {
            this.collectionHostname = Constants.COLLECTION_HOST_NAME;
            if (!this.hostname) {
                this.hostname = Constants.HOST_NAME;
            }
        }
        // if (this.expiry > 0) {
        //   this.setSettingsExpiry();
        // }
        this.logManager.debug(buildMessage(DebugLogMessagesEnum.SERVICE_INITIALIZED, {
            service: Constants.SETTINGS_MANAGER_NAME,
        }));
    }
    /**
     * Injects the service container into the settings service.
     * @param {ServiceContainer} serviceContainer - The service container to inject.
     */
    injectServiceContainer(serviceContainer) {
        this.serviceContainer = serviceContainer;
    }
    /**
     * Check if proxy is provided
     * @returns {boolean} - True if proxy is provided, false otherwise
     */
    isProxyProvided() {
        return this.proxyProvided;
    }
    /**
     * Host used for event collection POST calls (track, impressions, batch, debugger).
     * Defaults to collect.wingify.net for Wingify SDK; same as serving host for VWO SDK.
     */
    getCollectionHostname() {
        return this.collectionHostname;
    }
    /**
     * Normalize the settings
     * @param settings - The settings to normalize
     * @returns {Record<any, any>} - The normalized settings
     */
    normalizeSettings(settings) {
        const normalizedSettings = { ...settings };
        if (!normalizedSettings.features || Object.keys(normalizedSettings.features).length === 0) {
            normalizedSettings.features = [];
        }
        if (!normalizedSettings.campaigns || Object.keys(normalizedSettings.campaigns).length === 0) {
            normalizedSettings.campaigns = [];
        }
        return normalizedSettings;
    }
    fetchSettings(isViaWebhook = false, apiName = ApiEnum.INIT) {
        const deferredObject = new Deferred();
        if (!this.sdkKey || !this.accountId) {
            deferredObject.reject(new Error('sdkKey is required for fetching account settings. Aborting!'));
            return deferredObject.promise;
        }
        const options = getSettingsPath(this.sdkKey, this.accountId);
        const retryConfig = this.serviceContainer.getNetworkManager().getRetryConfig();
        options.platform = Constants.PLATFORM;
        options.sn = SDKMetaUtil.getInstance().getSdkName();
        options.sv = SDKMetaUtil.getInstance().getVersion();
        options['api-version'] = Constants.API_VERSION;
        if (!this.serviceContainer.getNetworkManager().getConfig().getDevelopmentMode()) {
            options.s = 'prod';
        }
        let path = Constants.SETTINGS_ENDPOINT;
        if (isViaWebhook) {
            path = Constants.WEBHOOK_SETTINGS_ENDPOINT;
        }
        try {
            //record the current timestamp
            const startTime = Date.now();
            const request = new RequestModel(this.hostname, HttpMethodEnum.GET, path, options, null, null, this.protocol, this.port, retryConfig);
            request.setTimeout(this.networkTimeout);
            this.serviceContainer
                .getNetworkManager()
                .get(request)
                .then((response) => {
                //record the timestamp when the response is received
                this.settingsFetchTime = Date.now() - startTime;
                // if attempt is more than 0
                if (response.getTotalAttempts() > 0) {
                    const debugEventProps = createNetWorkAndRetryDebugEvent(response, '', isViaWebhook ? ApiEnum.UPDATE_SETTINGS : apiName, path);
                    // send debug event
                    sendDebugEventToWingify(this.serviceContainer, debugEventProps);
                }
                deferredObject.resolve(response.getData());
            })
                .catch((err) => {
                const debugEventProps = createNetWorkAndRetryDebugEvent(err, '', isViaWebhook ? ApiEnum.UPDATE_SETTINGS : apiName, path);
                // send debug event
                sendDebugEventToWingify(this.serviceContainer, debugEventProps);
                deferredObject.reject(err);
            });
            return deferredObject.promise;
        }
        catch (err) {
            this.logManager.errorLog('ERROR_FETCHING_SETTINGS', {
                err: getFormattedErrorMessage(err),
            }, { an: isViaWebhook ? ApiEnum.UPDATE_SETTINGS : apiName });
            deferredObject.reject(err);
            return deferredObject.promise;
        }
    }
    /**
     * Gets the settings, fetching them if not cached from storage or server.
     * Resolves to an empty object when settings cannot be fetched or fail schema validation.
     * @returns {Promise<Record<any, any>>} A promise that resolves to the settings.
     */
    async getSettings() {
        const deferredObject = new Deferred();
        try {
            // check if the storage service is provided
            if (this.isStorageServiceProvided) {
                const storageService = new StorageService(this.serviceContainer);
                // get the cached settings from storage
                const cachedSettings = await storageService.getSettingsFromStorage(this.accountId, this.sdkKey, !this.isEdgeEnvironment);
                // if cached settings are found, return the cached settings
                if (cachedSettings && !isEmptyObject(cachedSettings)) {
                    this.logManager.info(buildMessage(InfoLogMessagesEnum.SETTINGS_FETCH_FROM_CACHE));
                    deferredObject.resolve(cachedSettings);
                }
                else {
                    // if no cached settings are found, fetch fresh settings from server
                    this.logManager.info(buildMessage(InfoLogMessagesEnum.SETTINGS_CACHE_MISS));
                    const freshSettings = await this.fetchSettings();
                    const normalizedSettings = await this.normalizeSettings(freshSettings);
                    // check if the settings are valid
                    this.isSettingsValid = new SettingsSchema().isSettingsValid(normalizedSettings);
                    if (this.isSettingsValid) {
                        // if settings are valid, set the settings in storage
                        this.logManager.info(buildMessage(InfoLogMessagesEnum.SETTINGS_FETCH_SUCCESS));
                        await storageService.setSettingsInStorage(this.accountId, this.sdkKey, normalizedSettings);
                        deferredObject.resolve(normalizedSettings);
                    }
                    else {
                        this.logManager.errorLog('INVALID_SETTINGS_SCHEMA', {}, { an: ApiEnum.INIT });
                        deferredObject.resolve({});
                    }
                }
            }
            else {
                // if the storage service is not provided, fetch fresh settings from server
                const freshSettings = await this.fetchSettings();
                const normalizedSettings = await this.normalizeSettings(freshSettings);
                this.isSettingsValid = new SettingsSchema().isSettingsValid(normalizedSettings);
                if (this.isSettingsValid) {
                    this.logManager.info(buildMessage(InfoLogMessagesEnum.SETTINGS_FETCH_SUCCESS));
                    deferredObject.resolve(normalizedSettings);
                }
                else {
                    this.logManager.errorLog('INVALID_SETTINGS_SCHEMA', {}, { an: ApiEnum.INIT });
                    deferredObject.resolve({});
                }
            }
        }
        catch (error) {
            this.logManager.errorLog('ERROR_FETCHING_SETTINGS', {
                err: getFormattedErrorMessage(error),
            }, { an: ApiEnum.INIT });
            deferredObject.resolve({});
        }
        return deferredObject.promise;
    }
}
//# sourceMappingURL=SettingsService.js.map