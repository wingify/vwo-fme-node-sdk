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
import { WingifyBuilder } from './WingifyBuilder.js';
import { isObject, isString } from './utils/DataTypeUtil.js';
import { Deferred } from './utils/PromiseUtil.js';
import { InfoLogMessagesEnum, ErrorLogMessagesEnum } from './enums/log-messages/index.js';
import { buildMessage } from './utils/LogMessageUtil.js';
import { PlatformEnum } from './enums/PlatformEnum.js';
import { ApiEnum } from './enums/ApiEnum.js';
import { getFormattedErrorMessage } from './utils/FunctionUtil.js';
import { Constants } from './constants/index.js';
import { notifySdkStatus } from './models/SdkStatus.js';
import { SDKMetaUtil } from './utils/SDKMetaUtil.js';
import { SdkStatusCodeEnum } from './enums/SdkStatusCodeEnum.js';
export class Wingify {
    /**
     * Constructor for the Wingify class.
     * Initializes a new instance of Wingify with the provided options.
     * @param {Record<string, dynamic>} options - Configuration options for the Wingify instance.
     * @returns The instance of Wingify.
     */
    constructor(options) {
        return Wingify.setInstance(options);
    }
    /**
     * Sets the singleton instance of Wingify.
     * Configures and builds the Wingify instance using the provided options.
     * @param {Record<string, dynamic>} options - Configuration options for setting up Wingify.
     * @returns A Promise resolving to the configured Wingify instance.
     */
    static setInstance(options) {
        const startTimeForInit = Date.now();
        // Set sn/sv before settings or init events. Wrappers can pass sdkMeta; Node/JS keep their own defaults.
        new SDKMetaUtil(options);
        const optionsWingifyBuilder = options?.wingifyBuilder || options?.vwoBuilder;
        // Keep this builder in a local var so a second init() cannot swap it while we wait for settings.
        const builder = optionsWingifyBuilder || new WingifyBuilder(options);
        this.wingifyBuilder = builder;
        this.instance = builder
            .setLogger() // Sets up logging for debugging and monitoring.
            .setSettingsService() // Sets the settings service for configuration management.
            .setStorage() // Configures storage for data persistence.
            .setNetworkManager() // Configures network management for API communication.
            // .initBatching()        // Initializes batching for bulk data processing.
            .initPolling() // Starts polling mechanism for regular updates.
            .initBatching(); // Initializes usage statistics for the SDK.
        // .setAnalyticsCallback() // Sets up analytics callback for data analysis.
        builder.getSettingsService().startTimeForInit = startTimeForInit;
        if (options?.settings) {
            builder.getSettingsService().isSettingsProvidedInInit = true;
            return Promise.resolve(builder.build(options.settings));
        }
        return builder.getSettings().then((settings) => {
            return builder.build(settings); // Builds the Wingify instance with the fetched settings.
        });
    }
    /**
     * Gets the singleton instance of Wingify.
     * @returns The singleton instance of Wingify.
     */
    static get Instance() {
        return this.instance;
    }
}
let _global = {};
/**
 * Starts the SDK and returns the client.
 * If you pass onStatus, it is called for init, panic, and shutdown lifecycle updates, including SDK_INITIALIZING, SDK_INITIALIZED, SDK_INIT_FAILED, SDK_TURNED_OFF, SDK_SHUTTING_DOWN, SDK_SHUTDOWN, and SDK_SHUTDOWN_FAILED.
 * @param options Configuration options for the Wingify instance.
 * @property {string} sdkKey - The SDK key for the Wingify account.
 * @property {string} accountId - The account ID for the Wingify account.
 * @property {GatewayServiceModel} gatewayService - The gateway service configuration.
 * @property {string} proxyUrl - (Browser only) Custom proxy URL to redirect all API calls. If provided, all GET and POST calls will be made to this URL instead of the default HOST_NAME.
 * @property {StorageService} storage - The storage configuration.
 * @returns
 */
export async function init(options) {
    const apiName = ApiEnum.INIT;
    const date = new Date().toISOString();
    const onStatus = options?.onStatus;
    // Start has begun
    notifySdkStatus(onStatus, SdkStatusCodeEnum.SDK_INITIALIZING);
    try {
        const invalidErrorPrefix = `[ERROR]: ${Constants.LOG_PREFIX} ${date} `;
        if (!isObject(options)) {
            const msg = invalidErrorPrefix + buildMessage(ErrorLogMessagesEnum.INVALID_OPTIONS);
            console.error(msg); // Ensures options is an object.
        }
        if (!options?.sdkKey || !isString(options?.sdkKey)) {
            const msg = invalidErrorPrefix + buildMessage(ErrorLogMessagesEnum.INVALID_SDK_KEY_IN_OPTIONS);
            console.error(msg); // Validates sdkKey presence and type.
        }
        if (!options.accountId) {
            const msg = invalidErrorPrefix + buildMessage(ErrorLogMessagesEnum.INVALID_ACCOUNT_ID_IN_OPTIONS);
            console.error(msg); // Validates accountId presence and type.
        }
        if (options.isAliasingEnabled && !options.gatewayService) {
            const msg = invalidErrorPrefix +
                buildMessage(ErrorLogMessagesEnum.INVALID_GATEWAY_URL, {
                    date,
                });
            console.error(msg); // Validates gatewayService presence and type.
        }
        if (typeof process === 'undefined') {
            options.platform = PlatformEnum.CLIENT;
        }
        else {
            options.platform = PlatformEnum.SERVER;
        }
        const instance = new Wingify(options); // Creates a new Wingify instance with the validated options.
        _global = {
            vwoInitDeferred: new Deferred(),
            isSettingsFetched: false,
            instance: null,
        };
        return instance
            .then(async (_wingifyInstance) => {
            const sdkStatus = _wingifyInstance && typeof _wingifyInstance.getStatus === 'function'
                ? await _wingifyInstance.getStatus()
                : null;
            const statusName = sdkStatus?.getStatus();
            if (statusName === SdkStatusCodeEnum.SDK_INITIALIZED) {
                notifySdkStatus(onStatus, SdkStatusCodeEnum.SDK_INITIALIZED);
            }
            else if (statusName === SdkStatusCodeEnum.SDK_INIT_FAILED) {
                notifySdkStatus(onStatus, SdkStatusCodeEnum.SDK_INIT_FAILED);
            }
            // SDK_TURNED_OFF is reported when panic latches. Do not map it to SDK_INIT_FAILED.
            _global.isSettingsFetched = true;
            _global.instance = _wingifyInstance;
            _global.vwoInitDeferred.resolve(_wingifyInstance);
            return _wingifyInstance;
        })
            .catch(() => {
            // Settings fetch or build failed. Report the failure and keep init from rejecting.
            notifySdkStatus(onStatus, SdkStatusCodeEnum.SDK_INIT_FAILED);
        });
    }
    catch (err) {
        // Threw before we got a client (for example logger setup)
        notifySdkStatus(onStatus, SdkStatusCodeEnum.SDK_INIT_FAILED);
        const msg = buildMessage(ErrorLogMessagesEnum.EXECUTION_FAILED, {
            apiName,
            err: getFormattedErrorMessage(err),
        });
        console.info(`[INFO]: ${Constants.LOG_PREFIX} ${new Date().toISOString()} ${msg}`);
    }
}
export async function onInit() {
    const apiName = ApiEnum.ON_INIT;
    try {
        _global.vwoInitDeferred = new Deferred();
        const date = new Date().toISOString();
        // If settings are already fetched, resolve the promise
        if (_global.isSettingsFetched) {
            const msg = buildMessage(InfoLogMessagesEnum.ON_INIT_ALREADY_RESOLVED, {
                date,
                apiName,
            });
            console.info(msg);
            _global.vwoInitDeferred.resolve(_global.instance);
        }
        else {
            // wait for five seconds, else reject the promise
            setTimeout(() => {
                if (_global.isSettingsFetched) {
                    return;
                }
                const msg = buildMessage(InfoLogMessagesEnum.ON_INIT_SETTINGS_FAILED, {
                    date,
                });
                console.error(msg);
                _global.vwoInitDeferred.reject(new Error(Constants.SETTINGS_FETCH_ERROR));
            }, 5000);
        }
        return _global.vwoInitDeferred.promise;
    }
    catch (err) {
        const msg = buildMessage(ErrorLogMessagesEnum.EXECUTION_FAILED, {
            apiName,
            err: getFormattedErrorMessage(err),
        });
        console.info(`[INFO]: ${Constants.LOG_PREFIX} ${new Date().toISOString()} ${msg}`);
    }
}
//# sourceMappingURL=Wingify.js.map