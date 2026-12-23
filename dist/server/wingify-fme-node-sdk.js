/*!
 * wingify-fme-node-sdk - v1.95.0
 * URL - https://github.com/wingify/vwo-fme-node-sdk
 *
 * Copyright 2024-2026 Wingify Software Pvt. Ltd.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * Dependencies used -
 *  1. murmurhash - ^2.0.1
 *  2. superstruct - ^0.14.x
 *  3. uuid - ^9.0.1
 *  4. wingify-fme-sdk-log-messages - ^2.5.0
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./dist/VERSION.js":
/*!*************************!*\
  !*** ./dist/VERSION.js ***!
  \*************************/
/***/ ((module) => {

module.exports = {
  version: "1.95.0"
};

/***/ }),

/***/ "./dist/server-unpacked/Wingify.js":
/*!*****************************************!*\
  !*** ./dist/server-unpacked/Wingify.js ***!
  \*****************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.Wingify = void 0;
exports.init = init;
exports.onInit = onInit;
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
var WingifyBuilder_1 = __webpack_require__(/*! ./WingifyBuilder */ "./dist/server-unpacked/WingifyBuilder.js");
var DataTypeUtil_1 = __webpack_require__(/*! ./utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var PromiseUtil_1 = __webpack_require__(/*! ./utils/PromiseUtil */ "./dist/server-unpacked/utils/PromiseUtil.js");
var log_messages_1 = __webpack_require__(/*! ./enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var LogMessageUtil_1 = __webpack_require__(/*! ./utils/LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
var PlatformEnum_1 = __webpack_require__(/*! ./enums/PlatformEnum */ "./dist/server-unpacked/enums/PlatformEnum.js");
var ApiEnum_1 = __webpack_require__(/*! ./enums/ApiEnum */ "./dist/server-unpacked/enums/ApiEnum.js");
var FunctionUtil_1 = __webpack_require__(/*! ./utils/FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
var constants_1 = __webpack_require__(/*! ./constants */ "./dist/server-unpacked/constants/index.js");
var SDKMetaUtil_1 = __webpack_require__(/*! ./utils/SDKMetaUtil */ "./dist/server-unpacked/utils/SDKMetaUtil.js");
var Wingify = /** @class */function () {
  /**
   * Constructor for the Wingify class.
   * Initializes a new instance of Wingify with the provided options.
   * @param {Record<string, dynamic>} options - Configuration options for the Wingify instance.
   * @returns The instance of Wingify.
   */
  function Wingify(options) {
    return Wingify.setInstance(options);
  }
  /**
   * Sets the singleton instance of Wingify.
   * Configures and builds the Wingify instance using the provided options.
   * @param {Record<string, dynamic>} options - Configuration options for setting up Wingify.
   * @returns A Promise resolving to the configured Wingify instance.
   */
  Wingify.setInstance = function (options) {
    var _this = this;
    var startTimeForInit = Date.now();
    // Set sn/sv before settings or init events. Wrappers can pass sdkMeta; Node/JS keep their own defaults.
    new SDKMetaUtil_1.SDKMetaUtil(options);
    var optionsWingifyBuilder = (options === null || options === void 0 ? void 0 : options.wingifyBuilder) || (options === null || options === void 0 ? void 0 : options.vwoBuilder);
    this.wingifyBuilder = optionsWingifyBuilder || new WingifyBuilder_1.WingifyBuilder(options);
    this.instance = this.wingifyBuilder.setLogger() // Sets up logging for debugging and monitoring.
    .setSettingsService() // Sets the settings service for configuration management.
    .setStorage() // Configures storage for data persistence.
    .setNetworkManager() // Configures network management for API communication.
    // .initBatching()        // Initializes batching for bulk data processing.
    .initPolling() // Starts polling mechanism for regular updates.
    .initBatching(); // Initializes usage statistics for the SDK.
    // .setAnalyticsCallback() // Sets up analytics callback for data analysis.
    this.wingifyBuilder.getSettingsService().startTimeForInit = startTimeForInit;
    if (options === null || options === void 0 ? void 0 : options.settings) {
      this.wingifyBuilder.getSettingsService().isSettingsProvidedInInit = true;
      return Promise.resolve(this.wingifyBuilder.build(options.settings));
    }
    return this.wingifyBuilder.getSettings().then(function (settings) {
      return _this.wingifyBuilder.build(settings); // Builds the Wingify instance with the fetched settings.
    });
  };
  Object.defineProperty(Wingify, "Instance", {
    /**
     * Gets the singleton instance of Wingify.
     * @returns The singleton instance of Wingify.
     */
    get: function () {
      return this.instance;
    },
    enumerable: false,
    configurable: true
  });
  return Wingify;
}();
exports.Wingify = Wingify;
var _global = {};
/**
 * Initializes a new instance of Wingify with the provided options.
 * @param options Configuration options for the Wingify instance.
 * @property {string} sdkKey - The SDK key for the Wingify account.
 * @property {string} accountId - The account ID for the Wingify account.
 * @property {GatewayServiceModel} gatewayService - The gateway service configuration.
 * @property {string} proxyUrl - (Browser only) Custom proxy URL to redirect all API calls. If provided, all GET and POST calls will be made to this URL instead of the default HOST_NAME.
 * @property {StorageService} storage - The storage configuration.
 * @returns
 */
function init(options) {
  return __awaiter(this, void 0, void 0, function () {
    var apiName, date, invalidErrorPrefix, msg, msg, msg, msg, instance, msg;
    return __generator(this, function (_a) {
      apiName = ApiEnum_1.ApiEnum.INIT;
      date = new Date().toISOString();
      try {
        invalidErrorPrefix = "[ERROR]: ".concat(constants_1.Constants.LOG_PREFIX, " ").concat(date, " ");
        if (!(0, DataTypeUtil_1.isObject)(options)) {
          msg = invalidErrorPrefix + (0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.INVALID_OPTIONS);
          console.error(msg); // Ensures options is an object.
        }
        if (!(options === null || options === void 0 ? void 0 : options.sdkKey) || !(0, DataTypeUtil_1.isString)(options === null || options === void 0 ? void 0 : options.sdkKey)) {
          msg = invalidErrorPrefix + (0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.INVALID_SDK_KEY_IN_OPTIONS);
          console.error(msg); // Validates sdkKey presence and type.
        }
        if (!options.accountId) {
          msg = invalidErrorPrefix + (0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.INVALID_ACCOUNT_ID_IN_OPTIONS);
          console.error(msg); // Validates accountId presence and type.
        }
        if (options.isAliasingEnabled && !options.gatewayService) {
          msg = invalidErrorPrefix + (0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.INVALID_GATEWAY_URL, {
            date: date
          });
          console.error(msg); // Validates gatewayService presence and type.
        }
        if (typeof process === 'undefined') {
          options.platform = PlatformEnum_1.PlatformEnum.CLIENT;
        } else {
          options.platform = PlatformEnum_1.PlatformEnum.SERVER;
        }
        instance = new Wingify(options);
        _global = {
          vwoInitDeferred: new PromiseUtil_1.Deferred(),
          isSettingsFetched: false,
          instance: null
        };
        return [2 /*return*/, instance.then(function (_wingifyInstance) {
          _global.isSettingsFetched = true;
          _global.instance = _wingifyInstance;
          _global.vwoInitDeferred.resolve(_wingifyInstance);
          return _wingifyInstance;
        })];
      } catch (err) {
        msg = (0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.EXECUTION_FAILED, {
          apiName: apiName,
          err: (0, FunctionUtil_1.getFormattedErrorMessage)(err)
        });
        console.info("[INFO]: ".concat(constants_1.Constants.LOG_PREFIX, " ").concat(new Date().toISOString(), " ").concat(msg));
      }
      return [2 /*return*/];
    });
  });
}
function onInit() {
  return __awaiter(this, void 0, void 0, function () {
    var apiName, date_1, msg, msg;
    return __generator(this, function (_a) {
      apiName = ApiEnum_1.ApiEnum.ON_INIT;
      try {
        _global.vwoInitDeferred = new PromiseUtil_1.Deferred();
        date_1 = new Date().toISOString();
        // If settings are already fetched, resolve the promise
        if (_global.isSettingsFetched) {
          msg = (0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.ON_INIT_ALREADY_RESOLVED, {
            date: date_1,
            apiName: apiName
          });
          console.info(msg);
          _global.vwoInitDeferred.resolve(_global.instance);
        } else {
          // wait for five seconds, else reject the promise
          setTimeout(function () {
            if (_global.isSettingsFetched) {
              return;
            }
            var msg = (0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.ON_INIT_SETTINGS_FAILED, {
              date: date_1
            });
            console.error(msg);
            _global.vwoInitDeferred.reject(new Error(constants_1.Constants.SETTINGS_FETCH_ERROR));
          }, 5000);
        }
        return [2 /*return*/, _global.vwoInitDeferred.promise];
      } catch (err) {
        msg = (0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.EXECUTION_FAILED, {
          apiName: apiName,
          err: (0, FunctionUtil_1.getFormattedErrorMessage)(err)
        });
        console.info("[INFO]: ".concat(constants_1.Constants.LOG_PREFIX, " ").concat(new Date().toISOString(), " ").concat(msg));
      }
      return [2 /*return*/];
    });
  });
}

/***/ }),

/***/ "./dist/server-unpacked/WingifyBuilder.js":
/*!************************************************!*\
  !*** ./dist/server-unpacked/WingifyBuilder.js ***!
  \************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __assign = this && this.__assign || function () {
  __assign = Object.assign || function (t) {
    for (var s, i = 1, n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
    }
    return t;
  };
  return __assign.apply(this, arguments);
};
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.WingifyBuilder = void 0;
var logger_1 = __webpack_require__(/*! ./packages/logger */ "./dist/server-unpacked/packages/logger/index.js");
var network_layer_1 = __webpack_require__(/*! ./packages/network-layer */ "./dist/server-unpacked/packages/network-layer/index.js");
var storage_1 = __webpack_require__(/*! ./packages/storage */ "./dist/server-unpacked/packages/storage/index.js");
var WingifyClient_1 = __webpack_require__(/*! ./WingifyClient */ "./dist/server-unpacked/WingifyClient.js");
var SettingsService_1 = __webpack_require__(/*! ./services/SettingsService */ "./dist/server-unpacked/services/SettingsService.js");
var log_messages_1 = __webpack_require__(/*! ./enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var DataTypeUtil_1 = __webpack_require__(/*! ./utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var FunctionUtil_1 = __webpack_require__(/*! ./utils/FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
var LogMessageUtil_1 = __webpack_require__(/*! ./utils/LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
var PromiseUtil_1 = __webpack_require__(/*! ./utils/PromiseUtil */ "./dist/server-unpacked/utils/PromiseUtil.js");
var UuidUtil_1 = __webpack_require__(/*! ./utils/UuidUtil */ "./dist/server-unpacked/utils/UuidUtil.js");
var BatchEventsQueue_1 = __webpack_require__(/*! ./services/BatchEventsQueue */ "./dist/server-unpacked/services/BatchEventsQueue.js");
var constants_1 = __webpack_require__(/*! ./constants */ "./dist/server-unpacked/constants/index.js");
var ApiEnum_1 = __webpack_require__(/*! ./enums/ApiEnum */ "./dist/server-unpacked/enums/ApiEnum.js");
var EdgeConfigModel_1 = __webpack_require__(/*! ./models/edge/EdgeConfigModel */ "./dist/server-unpacked/models/edge/EdgeConfigModel.js");
var ServiceContainer_1 = __webpack_require__(/*! ./services/ServiceContainer */ "./dist/server-unpacked/services/ServiceContainer.js");
var NetworkTransportModeEnum_1 = __webpack_require__(/*! ./enums/NetworkTransportModeEnum */ "./dist/server-unpacked/enums/NetworkTransportModeEnum.js");
var PanicModeForcedRefreshControlService_1 = __webpack_require__(/*! ./services/PanicModeForcedRefreshControlService */ "./dist/server-unpacked/services/PanicModeForcedRefreshControlService.js");
var WingifyBuilder = /** @class */function () {
  function WingifyBuilder(options) {
    this.originalSettings = {};
    this.isValidPollIntervalPassedFromInit = false;
    this.pollTimerId = null;
    this.isPollingStopped = false;
    this.isSettingsValid = false;
    this.settingsFetchTime = undefined;
    this.options = options;
    this.defaultServiceContainer = new ServiceContainer_1.ServiceContainer(this.options);
  }
  /**
   * Sets the network manager with the provided client and development mode options.
   * @returns {this} The instance of this builder.
   */
  WingifyBuilder.prototype.setNetworkManager = function () {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
    if (this.options.edgeConfig && !(0, DataTypeUtil_1.isEmptyObject)((_a = this.options) === null || _a === void 0 ? void 0 : _a.edgeConfig)) {
      this.options.shouldWaitForTrackingCalls = true;
    }
    // check if it is browser environment and network transport mode is provided
    if (typeof window !== 'undefined' && ((_c = (_b = this.options) === null || _b === void 0 ? void 0 : _b.browserConfig) === null || _c === void 0 ? void 0 : _c.networkTransportMode)) {
      var mode = (_e = (_d = this.options) === null || _d === void 0 ? void 0 : _d.browserConfig) === null || _e === void 0 ? void 0 : _e.networkTransportMode;
      // check if network transport mode is invalid and use default mode
      if (!(0, DataTypeUtil_1.isString)(mode) || mode.toLowerCase() !== NetworkTransportModeEnum_1.NetworkTransportModeEnum.XHR.toLowerCase() && mode.toLowerCase() !== NetworkTransportModeEnum_1.NetworkTransportModeEnum.SEND_BEACON.toLowerCase()) {
        this.logManager.error((0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.INVALID_NETWORK_TRANSPORT_MODE, {
          validModes: [NetworkTransportModeEnum_1.NetworkTransportModeEnum.XHR, NetworkTransportModeEnum_1.NetworkTransportModeEnum.SEND_BEACON].join(', '),
          networkTransportMode: mode,
          defaultMode: NetworkTransportModeEnum_1.NetworkTransportModeEnum.SEND_BEACON
        }));
        // use default mode
        this.options.browserConfig.networkTransportMode = NetworkTransportModeEnum_1.NetworkTransportModeEnum.SEND_BEACON;
      }
    }
    this.networkManager = new network_layer_1.NetworkManager(this.logManager, (_g = (_f = this.options) === null || _f === void 0 ? void 0 : _f.network) === null || _g === void 0 ? void 0 : _g.client, (_h = this.options) === null || _h === void 0 ? void 0 : _h.retryConfig, (_k = (_j = this.options) === null || _j === void 0 ? void 0 : _j.shouldWaitForTrackingCalls) !== null && _k !== void 0 ? _k : false, (_l = this.options) === null || _l === void 0 ? void 0 : _l.httpsAgentConfig, (_p = (_o = (_m = this.options) === null || _m === void 0 ? void 0 : _m.browserConfig) === null || _o === void 0 ? void 0 : _o.networkTransportMode) !== null && _p !== void 0 ? _p : NetworkTransportModeEnum_1.NetworkTransportModeEnum.SEND_BEACON);
    this.logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.SERVICE_INITIALIZED, {
      service: constants_1.Constants.NETWORK_LAYER_NAME
    }));
    this.defaultServiceContainer.setNetworkManager(this.networkManager);
    // Inject before initPolling so early init errorLogs (e.g. INVALID_POLLING_CONFIGURATION)
    // can POST vwo_sdkDebug. Re-injected in initBatching once the batch queue exists.
    this.defaultServiceContainer.injectServiceContainer(this.defaultServiceContainer);
    return this;
  };
  WingifyBuilder.prototype.initBatching = function () {
    var _a, _b;
    // If edge config is provided, set the batch event data to the default values
    if (this.options.edgeConfig && !(0, DataTypeUtil_1.isEmptyObject)((_a = this.options) === null || _a === void 0 ? void 0 : _a.edgeConfig)) {
      var edgeConfigModel = new EdgeConfigModel_1.EdgeConfigModel().modelFromDictionary(this.options.edgeConfig);
      this.options.batchEventData = {
        eventsPerRequest: edgeConfigModel.getMaxEventsToBatch(),
        isEdgeEnvironment: true
      };
    }
    // merge the options.batchEventData with the default batch event data
    // this will enable batching by default if isBatchingDisabled is not true
    if (((_b = this.options) === null || _b === void 0 ? void 0 : _b.isBatchingDisabled) !== true) {
      this.options.batchEventData = __assign({
        eventsPerRequest: constants_1.Constants.DEFAULT_EVENTS_PER_REQUEST,
        requestTimeInterval: constants_1.Constants.DEFAULT_REQUEST_TIME_INTERVAL
      }, this.options.batchEventData || {});
    }
    if (this.options.batchEventData) {
      if (this.settingFileManager.isGatewayServiceProvided) {
        this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.GATEWAY_AND_BATCH_EVENTS_CONFIG_MISMATCH));
      } else {
        if ((!(0, DataTypeUtil_1.isNumber)(this.options.batchEventData.eventsPerRequest) || this.options.batchEventData.eventsPerRequest <= 0) && (!(0, DataTypeUtil_1.isNumber)(this.options.batchEventData.requestTimeInterval) || this.options.batchEventData.requestTimeInterval <= 0)) {
          this.logManager.errorLog('INVALID_BATCH_EVENTS_CONFIG', {}, {
            an: ApiEnum_1.ApiEnum.INIT
          });
        } else {
          this.options.batchEventData.accountId = parseInt(this.options.accountId);
          this.batchEventsQueue = new BatchEventsQueue_1.BatchEventsQueue(Object.assign({}, this.options.batchEventData), this.logManager);
        }
      }
    }
    this.defaultServiceContainer.setBatchEventsQueue(this.batchEventsQueue);
    this.defaultServiceContainer.injectServiceContainer(this.defaultServiceContainer);
    return this;
  };
  /**
   * Fetches settings asynchronously, ensuring no parallel fetches.
   * @returns {Promise<SettingsModel>} A promise that resolves to the fetched settings.
   */
  WingifyBuilder.prototype.fetchSettings = function () {
    var _this = this;
    var deferredObject = new PromiseUtil_1.Deferred();
    // Check if a fetch operation is already in progress
    if (!this.isSettingsFetchInProgress) {
      this.isSettingsFetchInProgress = true;
      this.settingFileManager.getSettings().then(function (settings) {
        _this.isSettingsValid = _this.settingFileManager.isSettingsValid;
        _this.settingsFetchTime = _this.settingFileManager.settingsFetchTime;
        _this.isSettingsFetchInProgress = false;
        deferredObject.resolve(settings);
      });
      return deferredObject.promise;
    } else {
      deferredObject.resolve(this.originalSettings);
      return deferredObject.promise;
    }
  };
  /**
   * Gets the settings, fetching them if not cached or if forced.
   * @returns {Promise<SettingsModel>} A promise that resolves to the settings.
   */
  WingifyBuilder.prototype.getSettings = function () {
    var deferredObject = new PromiseUtil_1.Deferred();
    try {
      // Use cached settings if available and not forced to fetch
      if (this.settings) {
        this.logManager.info('Using already fetched and cached settings');
        deferredObject.resolve(this.settings);
      } else {
        // Fetch settings if not cached
        this.fetchSettings().then(function (settings) {
          deferredObject.resolve(settings);
        });
      }
    } catch (err) {
      this.logManager.errorLog('ERROR_FETCHING_SETTINGS', {
        err: (0, FunctionUtil_1.getFormattedErrorMessage)(err)
      }, {
        an: ApiEnum_1.ApiEnum.INIT
      });
      deferredObject.resolve({});
    }
    return deferredObject.promise;
  };
  /**
   * Sets the storage connector based on the provided storage options.
   * @returns {this} The instance of this builder.
   */
  WingifyBuilder.prototype.setStorage = function () {
    var _a, _b, _c, _d, _e;
    if (this.options.storage) {
      // Attach the storage connector from options
      this.storage = new storage_1.Storage(this.options.storage);
      this.settingFileManager.isStorageServiceProvided = true;
    } else if (typeof process === 'undefined' && typeof window !== 'undefined' && window.localStorage) {
      var browserStorageConfig = (_c = (_b = (_a = this.options.browserConfig) === null || _a === void 0 ? void 0 : _a.clientStorage) !== null && _b !== void 0 ? _b : this.options.clientStorage) !== null && _c !== void 0 ? _c : {};
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      var BrowserStorageConnector = (__webpack_require__(/*! ./packages/storage/connectors/BrowserStorageConnector */ "./dist/server-unpacked/packages/storage/connectors/BrowserStorageConnector.js").BrowserStorageConnector);
      // create accountId and sdkKey hash and use it as key for storage
      var encodedSdkKey = btoa(this.options.sdkKey);
      var defaultStorageKey = "".concat(constants_1.Constants.PRODUCT_NAME, "_").concat(this.options.accountId, "_").concat(encodedSdkKey);
      // Pass clientStorage config to BrowserStorageConnector
      this.storage = new storage_1.Storage(new BrowserStorageConnector(__assign(__assign({}, browserStorageConfig), {
        alwaysUseCachedSettings: browserStorageConfig === null || browserStorageConfig === void 0 ? void 0 : browserStorageConfig.alwaysUseCachedSettings,
        ttl: browserStorageConfig === null || browserStorageConfig === void 0 ? void 0 : browserStorageConfig.ttl
      }), defaultStorageKey, this.logManager));
      this.logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.SERVICE_INITIALIZED, {
        service: ((_e = (_d = this.options) === null || _d === void 0 ? void 0 : _d.clientStorage) === null || _e === void 0 ? void 0 : _e.provider) === sessionStorage ? constants_1.Constants.SESSION_STORAGE_NAME : constants_1.Constants.LOCAL_STORAGE_NAME
      }));
      this.settingFileManager.isStorageServiceProvided = true;
    } else {
      // Set storage to null if no storage options provided
      this.storage = null;
    }
    this.defaultServiceContainer.setStorage(this.storage);
    return this;
  };
  /**
   * Sets the settings manager with the provided options.
   * @returns {this} The instance of this builder.
   */
  WingifyBuilder.prototype.setSettingsService = function () {
    this.settingFileManager = new SettingsService_1.SettingsService(this.options, this.logManager);
    this.defaultServiceContainer.setSettingsService(this.settingFileManager);
    return this;
  };
  /**
   * Returns the logger.
   * @returns {LogManager} The logger.
   */
  WingifyBuilder.prototype.getLogger = function () {
    return this.logManager;
  };
  /**
   * Returns the settings manager.
   * @returns {SettingsService} The settings manager.
   */
  WingifyBuilder.prototype.getSettingsService = function () {
    return this.settingFileManager;
  };
  /**
   * Returns the storage.
   * @returns {Storage} The storage.
   */
  WingifyBuilder.prototype.getStorage = function () {
    return this.storage;
  };
  /**
   * Sets the logger with the provided logger options.
   * @returns {this} The instance of this builder.
   */
  WingifyBuilder.prototype.setLogger = function () {
    this.logManager = new logger_1.LogManager(this.options.logger || {});
    this.logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.SERVICE_INITIALIZED, {
      service: constants_1.Constants.LOGGER_NAME
    }));
    this.defaultServiceContainer.setLogManager(this.logManager);
    return this;
  };
  /**
   * Sets the analytics callback with the provided analytics options.
   * @returns {this} The instance of this builder.
   */
  /* setAnalyticsCallback(): this {
    if (!isObject(this.options.analyticsEvent)) {
      // TODO: add logging here
      return this;
    }
       if (!isFunction(this.options.analyticsEvent.eventCallback)) {
      // TODO: add logging here
      return this;
    }
       if (
      this.options.analyticsEvent.isBatchingSupported &&
      !isBoolean(this.options.analyticsEvent.isBatchingSupported)
    ) {
      // TODO:- add logging here
      return this;
    }
       // AnalyticsEvent.Instance.attachCallback(
    //   this.options.analyticsEvent.eventCallback,
    //   this.options.analyticsEvent.isBatchingSupported
    // );
    return this;
  } */
  /**
   * Generates a random user ID based on the provided API key.
   * @returns {string} The generated random user ID.
   */
  WingifyBuilder.prototype.getRandomUserId = function () {
    var apiName = 'getRandomUserId';
    try {
      this.logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.API_CALLED, {
        apiName: apiName
      }));
      return (0, UuidUtil_1.getRandomUUID)(this.options.sdkKey);
    } catch (err) {
      this.logManager.errorLog('EXECUTION_FAILED', {
        apiName: apiName,
        err: (0, FunctionUtil_1.getFormattedErrorMessage)(err)
      });
    }
  };
  /**
   * Initializes the batching with the provided batch events options.
   * @returns {this} The instance of this builder.
   */
  /* initBatching(): this {
    if (!isObject(this.options.batchEvents)) {
      // TODO:- add logging here
      return this;
    }
       if (
      isObject(this.options.batchEvents) &&
      (!(
        (isNumber(this.options.batchEvents.eventsPerRequest) &&
          this.options.batchEvents.eventsPerRequest > 0 &&
          this.options.batchEvents.eventsPerRequest <= Constants.MAX_EVENTS_PER_REQUEST) ||
        (isNumber(this.options.batchEvents.requestTimeInterval) && this.options.batchEvents.requestTimeInterval >= 1)
      ) ||
        !isFunction(this.options.batchEvents.flushCallback))
    ) {
      LogManager.Instance.error('Invalid batchEvents config');
      // throw new Error('Invalid batchEvents config');
      return this;
    }
       // BatchEventsQueue.Instance.setBatchConfig(this.options.batchEvents, this.options.sdkKey); // TODO
       return this;
  } */
  /**
   * Initializes the polling with the provided poll interval.
   * @returns {this} The instance of this builder.
   */
  WingifyBuilder.prototype.initPolling = function () {
    var pollInterval = this.options.pollInterval;
    if (pollInterval != null && (0, DataTypeUtil_1.isNumber)(pollInterval) && pollInterval >= 1000) {
      this.isValidPollIntervalPassedFromInit = true;
      this.checkAndPoll();
    } else if (pollInterval != null) {
      this.logManager.errorLog('INVALID_POLLING_CONFIGURATION', {
        key: 'pollInterval',
        correctType: 'number >= 1000'
      }, {
        an: ApiEnum_1.ApiEnum.INIT
      });
    }
    return this;
  };
  /**
   * Builds a new WingifyClient instance with the provided settings.
   * @param {SettingsModel} settings - The settings for the WingifyClient.
   * @returns {WingifyClient} The new WingifyClient instance.
   */
  WingifyBuilder.prototype.build = function (settings) {
    this.originalSettings = settings;
    this.wingifyInstance = new WingifyClient_1.WingifyClient(settings, this.options, this.defaultServiceContainer);
    this.updatePollIntervalAndCheckAndPoll(settings, true);
    return this.wingifyInstance;
  };
  /**
   * Checks and polls for settings updates at the provided interval.
   */
  WingifyBuilder.prototype.checkAndPoll = function () {
    var _this = this;
    var _a;
    this.defaultServiceContainer.setPollingStopCallback(function () {
      return _this.stopPolling();
    });
    var poll = function () {
      return __awaiter(_this, void 0, void 0, function () {
        var latestSettings, panicService, clonedSettings, ex_1, interval_1;
        var _a, _b;
        return __generator(this, function (_c) {
          switch (_c.label) {
            case 0:
              _c.trys.push([0, 2, 3, 4]);
              return [4 /*yield*/, this.getSettings()];
            case 1:
              latestSettings = _c.sent();
              if (latestSettings && Object.keys(latestSettings).length > 0 && JSON.stringify(latestSettings) !== JSON.stringify(this.originalSettings)) {
                panicService = this.defaultServiceContainer.getPanicModeForcedRefreshControlService();
                if (!panicService.shouldApplySettingsSnapshot(latestSettings)) {
                  this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.POLLING_SETTINGS_STALE, {
                    timestamp: (_a = latestSettings === null || latestSettings === void 0 ? void 0 : latestSettings.lastUpdatedOn) !== null && _a !== void 0 ? _a : latestSettings === null || latestSettings === void 0 ? void 0 : latestSettings.version
                  }));
                  return [2 /*return*/]; // Skip stale polling result
                }
                this.originalSettings = latestSettings;
                clonedSettings = (0, FunctionUtil_1.cloneObject)(latestSettings);
                this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.POLLING_SET_SETTINGS));
                this.wingifyInstance.updateSettings(clonedSettings, false, false, PanicModeForcedRefreshControlService_1.SettingsControlApplyMode.POLLING);
                // Reinitialize the poll_interval value if there is a change in settings
                this.updatePollIntervalAndCheckAndPoll(latestSettings, false);
              } else if (latestSettings) {
                this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.POLLING_NO_CHANGE_IN_SETTINGS));
              }
              return [3 /*break*/, 4];
            case 2:
              ex_1 = _c.sent();
              this.logManager.errorLog('ERROR_FETCHING_SETTINGS_WITH_POLLING', {
                err: (0, FunctionUtil_1.getFormattedErrorMessage)(ex_1)
              }, {
                an: constants_1.Constants.POLLING
              });
              return [3 /*break*/, 4];
            case 3:
              if (!this.isPollingStopped) {
                interval_1 = (_b = this.options.pollInterval) !== null && _b !== void 0 ? _b : constants_1.Constants.POLLING_INTERVAL;
                this.pollTimerId = setTimeout(poll, interval_1);
              }
              return [7 /*endfinally*/];
            case 4:
              return [2 /*return*/];
          }
        });
      });
    };
    var interval = (_a = this.options.pollInterval) !== null && _a !== void 0 ? _a : constants_1.Constants.POLLING_INTERVAL;
    this.pollTimerId = setTimeout(poll, interval);
  };
  /**
   * Stops the settings polling timer. No further polls will be scheduled.
   */
  WingifyBuilder.prototype.stopPolling = function () {
    this.isPollingStopped = true;
    if (this.pollTimerId != null) {
      clearTimeout(this.pollTimerId);
      this.pollTimerId = null;
    }
  };
  WingifyBuilder.prototype.updatePollIntervalAndCheckAndPoll = function (settings, shouldCheckAndPoll) {
    var _a;
    if (!this.isValidPollIntervalPassedFromInit) {
      var pollInterval = (_a = settings === null || settings === void 0 ? void 0 : settings.pollInterval) !== null && _a !== void 0 ? _a : constants_1.Constants.POLLING_INTERVAL;
      this.logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.USING_POLL_INTERVAL_FROM_SETTINGS, {
        source: (settings === null || settings === void 0 ? void 0 : settings.pollInterval) ? 'settings' : 'default',
        pollInterval: pollInterval.toString()
      }));
      this.options.pollInterval = pollInterval;
    }
    if (shouldCheckAndPoll && !this.isValidPollIntervalPassedFromInit) {
      this.checkAndPoll();
    }
  };
  return WingifyBuilder;
}();
exports.WingifyBuilder = WingifyBuilder;

/***/ }),

/***/ "./dist/server-unpacked/WingifyClient.js":
/*!***********************************************!*\
  !*** ./dist/server-unpacked/WingifyClient.js ***!
  \***********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __assign = this && this.__assign || function () {
  __assign = Object.assign || function (t) {
    for (var s, i = 1, n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
    }
    return t;
  };
  return __assign.apply(this, arguments);
};
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.WingifyClient = void 0;
var GetFlag_1 = __webpack_require__(/*! ./api/GetFlag */ "./dist/server-unpacked/api/GetFlag.js");
var GetFlags_1 = __webpack_require__(/*! ./api/GetFlags */ "./dist/server-unpacked/api/GetFlags.js");
var SetAttribute_1 = __webpack_require__(/*! ./api/SetAttribute */ "./dist/server-unpacked/api/SetAttribute.js");
var TrackEvent_1 = __webpack_require__(/*! ./api/TrackEvent */ "./dist/server-unpacked/api/TrackEvent.js");
var log_messages_1 = __webpack_require__(/*! ./enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var SettingsSchemaValidation_1 = __webpack_require__(/*! ./models/schemas/SettingsSchemaValidation */ "./dist/server-unpacked/models/schemas/SettingsSchemaValidation.js");
var ContextModel_1 = __webpack_require__(/*! ./models/user/ContextModel */ "./dist/server-unpacked/models/user/ContextModel.js");
var DataTypeUtil_1 = __webpack_require__(/*! ./utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var LogMessageUtil_1 = __webpack_require__(/*! ./utils/LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
var PromiseUtil_1 = __webpack_require__(/*! ./utils/PromiseUtil */ "./dist/server-unpacked/utils/PromiseUtil.js");
var SettingsUtil_1 = __webpack_require__(/*! ./utils/SettingsUtil */ "./dist/server-unpacked/utils/SettingsUtil.js");
var VariationModel_1 = __webpack_require__(/*! ./models/campaign/VariationModel */ "./dist/server-unpacked/models/campaign/VariationModel.js");
var ApiEnum_1 = __webpack_require__(/*! ./enums/ApiEnum */ "./dist/server-unpacked/enums/ApiEnum.js");
var AliasingUtil_1 = __webpack_require__(/*! ./utils/AliasingUtil */ "./dist/server-unpacked/utils/AliasingUtil.js");
var UserIdUtil_1 = __webpack_require__(/*! ./utils/UserIdUtil */ "./dist/server-unpacked/utils/UserIdUtil.js");
var DataTypeUtil_2 = __webpack_require__(/*! ./utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var FunctionUtil_1 = __webpack_require__(/*! ./utils/FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
var SdkInitAndUsageStatsUtil_1 = __webpack_require__(/*! ./utils/SdkInitAndUsageStatsUtil */ "./dist/server-unpacked/utils/SdkInitAndUsageStatsUtil.js");
var UsageStatsUtil_1 = __webpack_require__(/*! ./utils/UsageStatsUtil */ "./dist/server-unpacked/utils/UsageStatsUtil.js");
var StorageService_1 = __webpack_require__(/*! ./services/StorageService */ "./dist/server-unpacked/services/StorageService.js");
var UuidUtil_1 = __webpack_require__(/*! ./utils/UuidUtil */ "./dist/server-unpacked/utils/UuidUtil.js");
var SDKMetaUtil_1 = __webpack_require__(/*! ./utils/SDKMetaUtil */ "./dist/server-unpacked/utils/SDKMetaUtil.js");
var PulsePreSegmentationUtil_1 = __webpack_require__(/*! ./utils/PulsePreSegmentationUtil */ "./dist/server-unpacked/utils/PulsePreSegmentationUtil.js");
var ConsentUtil_1 = __webpack_require__(/*! ./utils/ConsentUtil */ "./dist/server-unpacked/utils/ConsentUtil.js");
var ServiceContainerRegistry_1 = __webpack_require__(/*! ./services/ServiceContainerRegistry */ "./dist/server-unpacked/services/ServiceContainerRegistry.js");
var NetworkUtil_1 = __webpack_require__(/*! ./utils/NetworkUtil */ "./dist/server-unpacked/utils/NetworkUtil.js");
var EventEnum_1 = __webpack_require__(/*! ./enums/EventEnum */ "./dist/server-unpacked/enums/EventEnum.js");
var PanicModeForcedRefreshControlService_1 = __webpack_require__(/*! ./services/PanicModeForcedRefreshControlService */ "./dist/server-unpacked/services/PanicModeForcedRefreshControlService.js");
var WingifyClient = /** @class */function () {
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
  function WingifyClient(settings, options, serviceContainer) {
    var _this = this;
    this.isShutdown = false;
    try {
      this.options = options;
      this.serviceContainer = serviceContainer;
      var normalizedSettings = this.serviceContainer.getSettingsService().normalizeSettings(settings);
      this.isSettingsValid = new SettingsSchemaValidation_1.SettingsSchema().isSettingsValid(normalizedSettings);
      this.isAliasingEnabled = options.isAliasingEnabled || false;
      if (this.isSettingsValid && !this.serviceContainer.getSettingsService().isSettingsProvidedInInit) {
        this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SETTINGS_FETCH_SUCCESS));
      } else if (!this.isSettingsValid && this.options.settings) {
        this.serviceContainer.getLogManager().errorLog('INVALID_SETTINGS_SCHEMA', {}, {
          an: ApiEnum_1.ApiEnum.INIT
        });
      }
      (0, SettingsUtil_1.setSettingsAndAddCampaignsToRules)(normalizedSettings, this, this.serviceContainer.getLogManager());
      this.serviceContainer.setSettings(this.settings);
      this.serviceContainer.setOriginalSettingsDocument(this.originalSettings);
      this.serviceContainer.injectServiceContainer(this.serviceContainer);
      this.serviceContainer.setShouldWaitForTrackingCalls(this.options.shouldWaitForTrackingCalls || false);
      // Register so consent-denied user APIs can clear storage on every live client in this process.
      ServiceContainerRegistry_1.ServiceContainerRegistry.register(this.serviceContainer);
      this.serviceContainer.setForceRefreshHandler(function (isRefreshFromPanicClear) {
        return _this.updateSettings(undefined, true, isRefreshFromPanicClear, PanicModeForcedRefreshControlService_1.SettingsControlApplyMode.POST_PING_FETCH);
      });
      this.handleSettingsControlFlags(normalizedSettings, PanicModeForcedRefreshControlService_1.SettingsControlApplyMode.APPLY);
      this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.CLIENT_INITIALIZED));
      this.wingifyClientInstance = this;
      var usageStatsUtil = new UsageStatsUtil_1.UsageStatsUtil(this.options);
      this.sendSdkInitAndUsageStatsEvents(usageStatsUtil);
      // initialize the sdk meta util
      new SDKMetaUtil_1.SDKMetaUtil(this.options);
      return this;
    } catch (err) {
      this.serviceContainer.getLogManager().errorLog('EXECUTION_FAILED', {
        apiName: ApiEnum_1.ApiEnum.INIT,
        err: (0, FunctionUtil_1.getFormattedErrorMessage)(err)
      }, {
        an: ApiEnum_1.ApiEnum.INIT
      }, false);
    }
  }
  /**
   * Sends the SDK init event and usage stats event
   * @param usageStatsUtil - The usage stats util to use for sending the usage stats event
   */
  WingifyClient.prototype.sendSdkInitAndUsageStatsEvents = function (usageStatsUtil) {
    return __awaiter(this, void 0, void 0, function () {
      var settingsFetchTime, sdkInitTime, internalEventsThrottleService, isPanicModeActivated, usageStatsAccountId, err_1;
      var _a;
      return __generator(this, function (_b) {
        switch (_b.label) {
          case 0:
            _b.trys.push([0, 8,, 9]);
            settingsFetchTime = this.serviceContainer.getSettingsService().settingsFetchTime;
            if (this.serviceContainer.getSettingsService().isSettingsProvidedInInit) {
              // if settings are provided in init, then settings fetch time is 0
              settingsFetchTime = 0;
            }
            sdkInitTime = Date.now() - this.serviceContainer.getSettingsService().startTimeForInit;
            internalEventsThrottleService = this.serviceContainer.getInternalEventsThrottleService();
            isPanicModeActivated = this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated();
            if (!(this.isSettingsValid && internalEventsThrottleService.shouldSendSdkInitEvent(this.originalSettings))) return [3 /*break*/, 4];
            if (!isPanicModeActivated) return [3 /*break*/, 1];
            this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.API_BLOCKED_BY_PANIC_MODE, {
              apiName: EventEnum_1.EventEnum.INIT_CALLED
            }));
            return [3 /*break*/, 4];
          case 1:
            if (!this.options.shouldWaitForTrackingCalls) return [3 /*break*/, 3];
            return [4 /*yield*/, (0, SdkInitAndUsageStatsUtil_1.sendSdkInitEvent)(this.serviceContainer)];
          case 2:
            _b.sent();
            return [3 /*break*/, 4];
          case 3:
            (0, SdkInitAndUsageStatsUtil_1.sendSdkInitEvent)(this.serviceContainer);
            _b.label = 4;
          case 4:
            usageStatsAccountId = (_a = this.originalSettings) === null || _a === void 0 ? void 0 : _a.usageStatsAccountId;
            if (!(usageStatsAccountId && internalEventsThrottleService.shouldSendUsageStatsEvent(this.originalSettings) && !isPanicModeActivated)) return [3 /*break*/, 7];
            if (!this.options.shouldWaitForTrackingCalls) return [3 /*break*/, 6];
            return [4 /*yield*/, (0, SdkInitAndUsageStatsUtil_1.sendSDKUsageStatsEvent)(usageStatsAccountId, this.serviceContainer, usageStatsUtil, settingsFetchTime, sdkInitTime)];
          case 5:
            _b.sent();
            return [3 /*break*/, 7];
          case 6:
            (0, SdkInitAndUsageStatsUtil_1.sendSDKUsageStatsEvent)(usageStatsAccountId, this.serviceContainer, usageStatsUtil, settingsFetchTime, sdkInitTime);
            _b.label = 7;
          case 7:
            return [3 /*break*/, 9];
          case 8:
            err_1 = _b.sent();
            this.serviceContainer.getLogManager().error((0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.SDK_INIT_EVENT_FAILED, {
              err: (0, FunctionUtil_1.getFormattedErrorMessage)(err_1)
            }));
            return [3 /*break*/, 9];
          case 9:
            return [2 /*return*/];
        }
      });
    });
  };
  /**
   * Retrieves the value of a feature flag for a given feature key and context.
   * This method validates the feature key and context, ensures the settings are valid, and then uses the FlagApi to get the flag value.
   *
   * @param {string} featureKey - The key of the feature to retrieve.
   * @param {ContextModel} context - The context in which the feature flag is being retrieved, must include a valid user ID.
   * @returns {Promise<Flag>} - A promise that resolves to the feature flag value.
   */
  WingifyClient.prototype.getFlag = function (featureKey, context) {
    return __awaiter(this, void 0, void 0, function () {
      var apiName, deferredObject, uuid, errorReturnSchema, contextForEvaluation, heartbeat, userId, contextCopy, seed, contextModel, err_2;
      var _a, _b, _c;
      return __generator(this, function (_d) {
        switch (_d.label) {
          case 0:
            apiName = ApiEnum_1.ApiEnum.GET_FLAG;
            deferredObject = new PromiseUtil_1.Deferred();
            try {
              this.serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.API_CALLED, {
                apiName: apiName
              }));
              // Denied consent must not evaluate the flag or send data for this user.
              if ((0, ConsentUtil_1.shouldSkipUserApiDueToConsent)(context, apiName, this.serviceContainer)) {
                // Callers still receive a flag object, with the feature turned off.
                return [2 /*return*/, new GetFlag_1.Flag(false, (_a = context === null || context === void 0 ? void 0 : context.sessionId) !== null && _a !== void 0 ? _a : (0, FunctionUtil_1.getCurrentUnixTimestamp)(), null, new VariationModel_1.VariationModel())];
              }
              // get uuid from context
              uuid = this.getUUIDFromContext(context, apiName);
            } catch (err) {
              this.serviceContainer.getLogManager().errorLog('EXECUTION_FAILED', {
                apiName: apiName,
                err: (0, FunctionUtil_1.getFormattedErrorMessage)(err)
              }, {
                an: ApiEnum_1.ApiEnum.GET_FLAG
              });
              // return error return schema with null uuid
              deferredObject.resolve(new GetFlag_1.Flag(false, (_b = context === null || context === void 0 ? void 0 : context.sessionId) !== null && _b !== void 0 ? _b : (0, FunctionUtil_1.getCurrentUnixTimestamp)(), null, new VariationModel_1.VariationModel()));
              return [2 /*return*/, deferredObject.promise];
            }
            errorReturnSchema = new GetFlag_1.Flag(false, (_c = context === null || context === void 0 ? void 0 : context.sessionId) !== null && _c !== void 0 ? _c : (0, FunctionUtil_1.getCurrentUnixTimestamp)(), uuid, new VariationModel_1.VariationModel());
            _d.label = 1;
          case 1:
            _d.trys.push([1, 7,, 8]);
            // Validate featureKey is a string
            if (!(0, DataTypeUtil_1.isString)(featureKey)) {
              this.serviceContainer.getLogManager().errorLog('INVALID_PARAM', {
                apiName: apiName,
                key: 'featureKey',
                type: (0, DataTypeUtil_1.getType)(featureKey),
                correctType: 'string'
              }, {
                an: ApiEnum_1.ApiEnum.GET_FLAG
              }, false);
              throw new TypeError('TypeError: featureKey should be a string, got ' + (0, DataTypeUtil_1.getType)(featureKey));
            }
            // Validate settings are loaded and valid
            if (!this.isSettingsValid) {
              this.serviceContainer.getLogManager().errorLog('INVALID_SETTINGS_SCHEMA', {}, {
                an: ApiEnum_1.ApiEnum.GET_FLAG
              });
              throw new Error('TypeError: Invalid Settings');
            }
            contextForEvaluation = this.applyPulsePreSegmentationIdentity(featureKey, context, apiName);
            // get the uuid from the context
            uuid = this.getUUIDFromContext(contextForEvaluation, apiName);
            // Validate user ID is present in context
            if (!contextForEvaluation || !contextForEvaluation.id) {
              this.serviceContainer.getLogManager().errorLog('INVALID_CONTEXT_PASSED', {}, {
                an: ApiEnum_1.ApiEnum.GET_FLAG
              }, false);
              throw new TypeError('TypeError: Invalid context');
            }
            if (!this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) return [3 /*break*/, 5];
            this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.API_BLOCKED_BY_PANIC_MODE, {
              apiName: apiName
            }));
            heartbeat = (0, NetworkUtil_1.sendPanicCollectHeartbeatRequest)(this.serviceContainer, {
              id: String(context.id),
              uuid: uuid,
              sessionId: (0, DataTypeUtil_1.isNumber)(context.sessionId) ? context.sessionId : undefined
            });
            if (!this.serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 3];
            return [4 /*yield*/, heartbeat.catch(function () {
              return undefined;
            })];
          case 2:
            _d.sent();
            return [3 /*break*/, 4];
          case 3:
            void heartbeat.catch(function () {
              return undefined;
            });
            _d.label = 4;
          case 4:
            deferredObject.resolve(errorReturnSchema);
            return [2 /*return*/, deferredObject.promise];
          case 5:
            return [4 /*yield*/, (0, UserIdUtil_1.getUserId)(contextForEvaluation.id, this.isAliasingEnabled, this.serviceContainer)];
          case 6:
            userId = _d.sent();
            contextCopy = __assign({}, contextForEvaluation);
            contextCopy.id = userId;
            // check if the userId changed after aliasing, by comparing the original userId with the new userId
            if (contextCopy.id !== contextForEvaluation.id) {
              // if the userId changed, then we need to generate a new uuid
              contextCopy.uuid = this.getUUIDFromContext(contextCopy, apiName);
            } else {
              // if the userId didn't change, then we can use the existing uuid
              contextCopy.uuid = uuid;
            }
            // Validate bucketingSeed: must be a non-empty, non-whitespace-only string
            if ('bucketingSeed' in contextCopy) {
              seed = contextCopy.bucketingSeed;
              if (seed === undefined || seed === null || (0, DataTypeUtil_1.isNumber)(seed) || (0, DataTypeUtil_1.isObject)(seed) || (0, DataTypeUtil_2.isArray)(seed) || (0, DataTypeUtil_1.isString)(seed) && seed.trim().length === 0) {
                this.serviceContainer.getLogManager().errorLog('INVALID_BUCKETING_SEED', {
                  apiName: apiName,
                  type: (0, DataTypeUtil_1.getType)(seed)
                }, {
                  an: ApiEnum_1.ApiEnum.GET_FLAG
                }, false);
                delete contextCopy.bucketingSeed;
              }
            }
            contextModel = new ContextModel_1.ContextModel().modelFromDictionary(contextCopy, this.options);
            GetFlag_1.FlagApi.get(featureKey, contextModel, this.serviceContainer).then(function (data) {
              deferredObject.resolve(data);
            }).catch(function () {
              deferredObject.resolve(errorReturnSchema);
            });
            return [3 /*break*/, 8];
          case 7:
            err_2 = _d.sent();
            this.serviceContainer.getLogManager().errorLog('EXECUTION_FAILED', {
              apiName: apiName,
              err: (0, FunctionUtil_1.getFormattedErrorMessage)(err_2)
            }, {
              an: ApiEnum_1.ApiEnum.GET_FLAG
            });
            deferredObject.resolve(errorReturnSchema);
            return [3 /*break*/, 8];
          case 8:
            return [2 /*return*/, deferredObject.promise];
        }
      });
    });
  };
  /**
   * Evaluates multiple feature flags for a user and returns them keyed by feature key.
   * Impression and debugger calls are always sent, matching getFlag.
   *
   * @param flagNames - Feature keys to evaluate, or null/empty to evaluate all settings features.
   * @param context - User context; must include a valid user id.
   * @returns {Promise<Record<string, Flag>>} Evaluated flags keyed by feature key.
   */
  WingifyClient.prototype.getFlags = function (flagNames, context) {
    return __awaiter(this, void 0, void 0, function () {
      var shouldSendTrackingCalls, shouldSendMAU, shouldApplyLegacySuppression;
      return __generator(this, function (_a) {
        shouldSendTrackingCalls = true;
        shouldSendMAU = true;
        shouldApplyLegacySuppression = true;
        return [2 /*return*/, this.evaluateFlags(flagNames, context, ApiEnum_1.ApiEnum.GET_FLAGS, shouldSendTrackingCalls, shouldSendMAU, shouldApplyLegacySuppression)];
      });
    });
  };
  /**
   * Evaluates multiple feature flags without sending impression or debugger calls.
   * MAU usage tracking (`vwo_feTrackUsage`) is still sent when enabled for the account.
   * Call `Flag.exposeResult()` later to send deferred `vwo_variationShown` impressions.
   *
   * @param flagNames - Feature keys to evaluate, or null/empty to evaluate all settings features.
   * @param context - User context; must include a valid user id.
   * @returns {Promise<Record<string, Flag>>} Evaluated flags keyed by feature key.
   */
  WingifyClient.prototype.fetchFlags = function (flagNames, context) {
    return __awaiter(this, void 0, void 0, function () {
      return __generator(this, function (_a) {
        // Block live impressions, keep MAU on, and defer variationShown for exposeResult.
        return [2 /*return*/, this.evaluateFlags(flagNames, context, ApiEnum_1.ApiEnum.FETCH_FLAGS, false, true, false)];
      });
    });
  };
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
  WingifyClient.prototype.evaluateFlags = function (flagNames, context, apiName, shouldSendTrackingCalls, shouldSendMAU, shouldApplyLegacySuppression) {
    return __awaiter(this, void 0, void 0, function () {
      var featureKeys, uuid, heartbeat, userId, baseContextCopy, seed, err_3;
      return __generator(this, function (_a) {
        switch (_a.label) {
          case 0:
            _a.trys.push([0, 7,, 8]);
            this.serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.API_CALLED, {
              apiName: apiName
            }));
            // Denied consent skips evaluation and returns the same disabled shape as a failed call.
            if ((0, ConsentUtil_1.shouldSkipUserApiDueToConsent)(context, apiName, this.serviceContainer)) {
              featureKeys = this.isSettingsValid ? (0, GetFlags_1.resolveFlagKeys)(flagNames, this.settings) : flagNames;
              return [2 /*return*/, this.buildDisabledFlags(featureKeys, context)];
            }
            uuid = this.getUUIDFromContext(context, apiName);
            if (!this.isSettingsValid) {
              this.serviceContainer.getLogManager().errorLog('INVALID_SETTINGS_SCHEMA', {}, {
                an: apiName
              }, false);
              throw new Error('TypeError: Invalid Settings');
            }
            if (!context || !context.id) {
              this.serviceContainer.getLogManager().errorLog('INVALID_CONTEXT_PASSED', {}, {
                an: apiName
              }, false);
              throw new TypeError('TypeError: Invalid context');
            }
            if (!this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) return [3 /*break*/, 4];
            this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.API_BLOCKED_BY_PANIC_MODE, {
              apiName: apiName
            }));
            heartbeat = (0, NetworkUtil_1.sendPanicCollectHeartbeatRequest)(this.serviceContainer, {
              id: String(context.id),
              uuid: uuid,
              sessionId: (0, DataTypeUtil_1.isNumber)(context.sessionId) ? context.sessionId : undefined
            });
            if (!this.serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 2];
            return [4 /*yield*/, heartbeat.catch(function () {
              return undefined;
            })];
          case 1:
            _a.sent();
            return [3 /*break*/, 3];
          case 2:
            void heartbeat.catch(function () {
              return undefined;
            });
            _a.label = 3;
          case 3:
            // Callers still get one disabled flag per requested key.
            return [2 /*return*/, this.buildDisabledFlags(flagNames, context)];
          case 4:
            return [4 /*yield*/, (0, UserIdUtil_1.getUserId)(context.id, this.isAliasingEnabled, this.serviceContainer)];
          case 5:
            userId = _a.sent();
            baseContextCopy = __assign({}, context);
            baseContextCopy.id = userId;
            // A replaced id needs a new uuid. The original uuid stays when the id did not change.
            if (baseContextCopy.id !== context.id) {
              baseContextCopy.uuid = this.getUUIDFromContext(baseContextCopy, apiName);
            } else {
              baseContextCopy.uuid = uuid;
            }
            if ('bucketingSeed' in baseContextCopy) {
              seed = baseContextCopy.bucketingSeed;
              if (seed === undefined || seed === null || (0, DataTypeUtil_1.isNumber)(seed) || (0, DataTypeUtil_1.isObject)(seed) || (0, DataTypeUtil_2.isArray)(seed) || (0, DataTypeUtil_1.isString)(seed) && seed.trim().length === 0) {
                this.serviceContainer.getLogManager().errorLog('INVALID_BUCKETING_SEED', {
                  apiName: apiName,
                  type: (0, DataTypeUtil_1.getType)(seed)
                }, {
                  an: apiName
                }, false);
                delete baseContextCopy.bucketingSeed;
              }
            }
            return [4 /*yield*/, GetFlags_1.GetFlagsApi.get(flagNames, baseContextCopy, this.serviceContainer, this.options, shouldSendTrackingCalls, shouldSendMAU, shouldApplyLegacySuppression)];
          case 6:
            return [2 /*return*/, _a.sent()];
          case 7:
            err_3 = _a.sent();
            this.serviceContainer.getLogManager().errorLog('EXECUTION_FAILED', {
              apiName: apiName,
              err: (0, FunctionUtil_1.getFormattedErrorMessage)(err_3)
            }, {
              an: apiName
            });
            // Callers always receive a map, even when validation or evaluation throws.
            return [2 /*return*/, this.buildDisabledFlags(flagNames, context)];
          case 8:
            return [2 /*return*/];
        }
      });
    });
  };
  /**
   * Builds disabled flags for the requested keys after validation or execution failure.
   *
   * @param flagNames - Requested feature keys from the caller.
   * @param context - Raw caller context used to populate flag metadata.
   * @returns {Record<string, Flag>} Disabled flags keyed by requested feature key.
   */
  WingifyClient.prototype.buildDisabledFlags = function (flagNames, context) {
    var _a, _b, _c;
    // Drop blank keys so the map only contains flags the caller can look up.
    var featureKeys = (_a = flagNames === null || flagNames === void 0 ? void 0 : flagNames.filter(function (featureKey) {
      return featureKey === null || featureKey === void 0 ? void 0 : featureKey.trim();
    })) !== null && _a !== void 0 ? _a : [];
    if (!featureKeys.length) {
      return {};
    }
    // One shared disabled flag is enough because nothing here is mutated per key.
    var sessionId = (_b = context === null || context === void 0 ? void 0 : context.sessionId) !== null && _b !== void 0 ? _b : (0, FunctionUtil_1.getCurrentUnixTimestamp)();
    var uuid = (_c = context === null || context === void 0 ? void 0 : context.uuid) !== null && _c !== void 0 ? _c : '';
    var disabledFlag = new GetFlag_1.Flag(false, sessionId, uuid, new VariationModel_1.VariationModel());
    return Object.fromEntries(featureKeys.map(function (featureKey) {
      return [featureKey, disabledFlag];
    }));
  };
  /**
   * Tracks an event with specified properties and context.
   * This method validates the types of the inputs and ensures the settings and user context are valid before proceeding.
   *
   * @param {string} eventName - The name of the event to track.
   * @param {ContextModel} context - The context in which the event is being tracked, must include a valid user ID.
   * @param {Record<string, dynamic>} eventProperties - The properties associated with the event.
   * @returns {Promise<Record<string, boolean>>} - A promise that resolves to the result of the tracking operation.
   */
  WingifyClient.prototype.trackEvent = function (eventName_1, context_1) {
    return __awaiter(this, arguments, void 0, function (eventName, context, eventProperties) {
      var apiName, deferredObject, contextForEvaluation, heartbeat, userId, contextCopy, contextModel, err_4;
      var _a, _b, _c;
      if (eventProperties === void 0) {
        eventProperties = {};
      }
      return __generator(this, function (_d) {
        switch (_d.label) {
          case 0:
            apiName = ApiEnum_1.ApiEnum.TRACK_EVENT;
            deferredObject = new PromiseUtil_1.Deferred();
            _d.label = 1;
          case 1:
            _d.trys.push([1, 7,, 8]);
            // Log the API call
            this.serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.API_CALLED, {
              apiName: apiName
            }));
            // Denied consent skips the event and reports it as not tracked.
            if ((0, ConsentUtil_1.shouldSkipUserApiDueToConsent)(context, apiName, this.serviceContainer)) {
              return [2 /*return*/, (_a = {}, _a[eventName] = false, _a)];
            }
            // Validate eventName is a string
            if (!(0, DataTypeUtil_1.isString)(eventName)) {
              this.serviceContainer.getLogManager().errorLog('INVALID_PARAM', {
                apiName: apiName,
                key: 'eventName',
                type: (0, DataTypeUtil_1.getType)(eventName),
                correctType: 'string'
              }, {
                an: ApiEnum_1.ApiEnum.TRACK_EVENT
              }, false);
              throw new TypeError('TypeError: Event-name should be a string, got ' + (0, DataTypeUtil_1.getType)(eventName));
            }
            // Validate eventProperties is an object
            if (!(0, DataTypeUtil_1.isObject)(eventProperties)) {
              this.serviceContainer.getLogManager().errorLog('INVALID_PARAM', {
                apiName: apiName,
                key: 'eventProperties',
                type: (0, DataTypeUtil_1.getType)(eventProperties),
                correctType: 'object'
              }, {
                an: ApiEnum_1.ApiEnum.TRACK_EVENT
              }, false);
              throw new TypeError('TypeError: eventProperties should be an object, got ' + (0, DataTypeUtil_1.getType)(eventProperties));
            }
            // Validate settings are loaded and valid
            if (!this.isSettingsValid) {
              this.serviceContainer.getLogManager().errorLog('INVALID_SETTINGS_SCHEMA', {}, {
                an: ApiEnum_1.ApiEnum.TRACK_EVENT
              });
              throw new Error('TypeError: Invalid Settings');
            }
            contextForEvaluation = this.applyPulseCookieIdentity(context, apiName);
            // Validate user ID is present in context
            if (!contextForEvaluation || !contextForEvaluation.id) {
              this.serviceContainer.getLogManager().errorLog('INVALID_CONTEXT_PASSED', {}, {
                an: ApiEnum_1.ApiEnum.TRACK_EVENT
              }, false);
              throw new TypeError('TypeError: Invalid context');
            }
            if (!this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) return [3 /*break*/, 5];
            this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.API_BLOCKED_BY_PANIC_MODE, {
              apiName: apiName
            }));
            heartbeat = (0, NetworkUtil_1.sendPanicCollectHeartbeatRequest)(this.serviceContainer, {
              id: String(contextForEvaluation.id),
              uuid: this.getUUIDFromContext(contextForEvaluation, apiName),
              sessionId: (0, DataTypeUtil_1.isNumber)(contextForEvaluation.sessionId) ? contextForEvaluation.sessionId : undefined
            });
            if (!this.serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 3];
            return [4 /*yield*/, heartbeat.catch(function () {
              return undefined;
            })];
          case 2:
            _d.sent();
            return [3 /*break*/, 4];
          case 3:
            void heartbeat.catch(function () {
              return undefined;
            });
            _d.label = 4;
          case 4:
            deferredObject.resolve((_b = {}, _b[eventName] = false, _b));
            return [2 /*return*/, deferredObject.promise];
          case 5:
            return [4 /*yield*/, (0, UserIdUtil_1.getUserId)(contextForEvaluation.id, this.isAliasingEnabled, this.serviceContainer)];
          case 6:
            userId = _d.sent();
            contextCopy = __assign({}, contextForEvaluation);
            contextCopy.id = userId;
            // set uuid in the context copy
            contextCopy.uuid = this.getUUIDFromContext(contextCopy, apiName);
            contextModel = new ContextModel_1.ContextModel().modelFromDictionary(contextCopy, this.options);
            // Proceed with tracking the event
            new TrackEvent_1.TrackApi().track(this.serviceContainer, eventName, contextModel, eventProperties).then(function (data) {
              deferredObject.resolve(data);
            }).catch(function () {
              var _a;
              deferredObject.resolve((_a = {}, _a[eventName] = false, _a));
            });
            return [3 /*break*/, 8];
          case 7:
            err_4 = _d.sent();
            // Log any errors encountered during the operation
            this.serviceContainer.getLogManager().errorLog('EXECUTION_FAILED', {
              apiName: apiName,
              err: (0, FunctionUtil_1.getFormattedErrorMessage)(err_4)
            }, {
              an: ApiEnum_1.ApiEnum.TRACK_EVENT
            });
            deferredObject.resolve((_c = {}, _c[eventName] = false, _c));
            return [3 /*break*/, 8];
          case 8:
            return [2 /*return*/, deferredObject.promise];
        }
      });
    });
  };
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
  WingifyClient.prototype.setAttribute = function (attributeOrAttributes, attributeValueOrContext, context) {
    return __awaiter(this, void 0, void 0, function () {
      var apiName, contextForConsentCheck, attributes, contextForEvaluation, heartbeat, userId, contextCopy, contextModel, attributeKey, attributeValue, contextForEvaluation, heartbeat, userId, contextCopy, contextModel, attributeMap, err_5;
      var _a;
      return __generator(this, function (_b) {
        switch (_b.label) {
          case 0:
            apiName = ApiEnum_1.ApiEnum.SET_ATTRIBUTE;
            _b.label = 1;
          case 1:
            _b.trys.push([1, 16,, 17]);
            contextForConsentCheck = (0, DataTypeUtil_1.isObject)(attributeOrAttributes) ? context !== null && context !== void 0 ? context : attributeValueOrContext : context;
            // Denied consent skips the attribute write and clears stored decisions for this user.
            if ((0, ConsentUtil_1.shouldSkipUserApiDueToConsent)(contextForConsentCheck, apiName, this.serviceContainer)) {
              return [2 /*return*/];
            }
            if (!(0, DataTypeUtil_1.isObject)(attributeOrAttributes)) return [3 /*break*/, 8];
            // Log the API call
            this.serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.API_CALLED, {
              apiName: apiName
            }));
            if (Object.entries(attributeOrAttributes).length < 1) {
              throw new TypeError('TypeError: Attributes should be an object containing at least 1 key-value pair');
            }
            attributes = attributeOrAttributes;
            // Validate attributes is an object
            if (!(0, DataTypeUtil_1.isObject)(attributes)) {
              throw new TypeError('TypeError: attributes should be an object containing key-value pairs');
            }
            // Validate that each attribute value is of a supported type
            Object.entries(attributes).forEach(function (_a) {
              var key = _a[0],
                value = _a[1];
              if (typeof value !== 'boolean' && typeof value !== 'string' && typeof value !== 'number') {
                throw new TypeError("Invalid attribute type for key \"".concat(key, "\". Expected boolean, string or number, but got ").concat((0, DataTypeUtil_1.getType)(value)));
              }
              // Reject arrays and objects explicitly
              if (Array.isArray(value) || typeof value === 'object' && value !== null) {
                throw new TypeError("Invalid attribute value for key \"".concat(key, "\". Arrays and objects are not supported."));
              }
            });
            // If we have only two arguments (attributeMap and context)
            if (!context && attributeValueOrContext) {
              context = attributeValueOrContext; // Assign context explicitly
            }
            contextForEvaluation = this.applyPulseCookieIdentity(context, apiName);
            // Validate user ID is present in context
            if (!contextForEvaluation || !contextForEvaluation.id) {
              this.serviceContainer.getLogManager().errorLog('INVALID_CONTEXT_PASSED', {}, {
                an: ApiEnum_1.ApiEnum.SET_ATTRIBUTE
              }, false);
              throw new TypeError('TypeError: Invalid context');
            }
            if (!this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) return [3 /*break*/, 5];
            this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.API_BLOCKED_BY_PANIC_MODE, {
              apiName: apiName
            }));
            heartbeat = (0, NetworkUtil_1.sendPanicCollectHeartbeatRequest)(this.serviceContainer, {
              id: String(contextForEvaluation.id),
              uuid: this.getUUIDFromContext(contextForEvaluation, apiName),
              sessionId: (0, DataTypeUtil_1.isNumber)(contextForEvaluation.sessionId) ? contextForEvaluation.sessionId : undefined
            });
            if (!this.serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 3];
            return [4 /*yield*/, heartbeat.catch(function () {
              return undefined;
            })];
          case 2:
            _b.sent();
            return [3 /*break*/, 4];
          case 3:
            void heartbeat.catch(function () {
              return undefined;
            });
            _b.label = 4;
          case 4:
            return [2 /*return*/];
          case 5:
            return [4 /*yield*/, (0, UserIdUtil_1.getUserId)(contextForEvaluation.id, this.isAliasingEnabled, this.serviceContainer)];
          case 6:
            userId = _b.sent();
            contextCopy = __assign({}, contextForEvaluation);
            contextCopy.id = userId;
            // set uuid in the context copy
            contextCopy.uuid = this.getUUIDFromContext(contextCopy, apiName);
            contextModel = new ContextModel_1.ContextModel().modelFromDictionary(contextCopy, this.options);
            // Proceed with setting the attributes if validation is successful
            return [4 /*yield*/, new SetAttribute_1.SetAttributeApi().setAttribute(this.serviceContainer, attributes, contextModel)];
          case 7:
            // Proceed with setting the attributes if validation is successful
            _b.sent();
            return [3 /*break*/, 15];
          case 8:
            attributeKey = attributeOrAttributes;
            attributeValue = attributeValueOrContext;
            // Validate attributeKey is a string
            if (!(0, DataTypeUtil_1.isString)(attributeKey)) {
              throw new TypeError('attributeKey should be a string');
            }
            // Validate attributeValue is of valid type
            if (!(0, DataTypeUtil_1.isBoolean)(attributeValue) && !(0, DataTypeUtil_1.isString)(attributeValue) && !(0, DataTypeUtil_1.isNumber)(attributeValue)) {
              throw new TypeError('attributeValue should be a boolean, string, or number');
            }
            contextForEvaluation = this.applyPulseCookieIdentity(context, apiName);
            // Validate user ID is present in context
            if (!contextForEvaluation || !contextForEvaluation.id) {
              throw new TypeError('Invalid context');
            }
            if (!this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) return [3 /*break*/, 12];
            this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.API_BLOCKED_BY_PANIC_MODE, {
              apiName: apiName
            }));
            heartbeat = (0, NetworkUtil_1.sendPanicCollectHeartbeatRequest)(this.serviceContainer, {
              id: String(contextForEvaluation.id),
              uuid: this.getUUIDFromContext(contextForEvaluation, apiName),
              sessionId: (0, DataTypeUtil_1.isNumber)(contextForEvaluation.sessionId) ? contextForEvaluation.sessionId : undefined
            });
            if (!this.serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 10];
            return [4 /*yield*/, heartbeat.catch(function () {
              return undefined;
            })];
          case 9:
            _b.sent();
            return [3 /*break*/, 11];
          case 10:
            void heartbeat.catch(function () {
              return undefined;
            });
            _b.label = 11;
          case 11:
            return [2 /*return*/];
          case 12:
            return [4 /*yield*/, (0, UserIdUtil_1.getUserId)(contextForEvaluation.id, this.isAliasingEnabled, this.serviceContainer)];
          case 13:
            userId = _b.sent();
            contextCopy = __assign({}, contextForEvaluation);
            contextCopy.id = userId;
            // Keep web uuid aligned with trackEvent and bulk setAttribute when id is a SmartCode visitor
            contextCopy.uuid = this.getUUIDFromContext(contextCopy, apiName);
            contextModel = new ContextModel_1.ContextModel().modelFromDictionary(contextCopy, this.options);
            attributeMap = (_a = {}, _a[attributeKey] = attributeValue, _a);
            // Proceed with setting the attribute map if validation is successful
            return [4 /*yield*/, new SetAttribute_1.SetAttributeApi().setAttribute(this.serviceContainer, attributeMap, contextModel)];
          case 14:
            // Proceed with setting the attribute map if validation is successful
            _b.sent();
            _b.label = 15;
          case 15:
            return [3 /*break*/, 17];
          case 16:
            err_5 = _b.sent();
            this.serviceContainer.getLogManager().errorLog('EXECUTION_FAILED', {
              apiName: apiName,
              err: (0, FunctionUtil_1.getFormattedErrorMessage)(err_5)
            }, {
              an: ApiEnum_1.ApiEnum.SET_ATTRIBUTE
            });
            return [3 /*break*/, 17];
          case 17:
            return [2 /*return*/];
        }
      });
    });
  };
  /**
   * Updates the settings by fetching the latest settings from the Wingify server.
   * @param settings - The settings to update.
   * @param isViaWebhook - Whether to fetch the settings from the webhook endpoint.
   * @returns Promise<void>
   */
  WingifyClient.prototype.updateSettings = function (settings_1) {
    return __awaiter(this, arguments, void 0, function (settings, isViaWebhook, isRefreshFromPanicClear, controlApplyMode) {
      var apiName, settingsToUpdate, _a, normalizedSettings, panicService, resolvedControlApplyMode, err_6;
      var _b;
      if (isViaWebhook === void 0) {
        isViaWebhook = true;
      }
      if (isRefreshFromPanicClear === void 0) {
        isRefreshFromPanicClear = false;
      }
      return __generator(this, function (_c) {
        switch (_c.label) {
          case 0:
            apiName = ApiEnum_1.ApiEnum.UPDATE_SETTINGS;
            _c.label = 1;
          case 1:
            _c.trys.push([1, 5,, 6]);
            this.serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.API_CALLED, {
              apiName: apiName
            }));
            if (!(!settings || Object.keys(settings).length === 0)) return [3 /*break*/, 3];
            return [4 /*yield*/, this.serviceContainer.getSettingsService().fetchSettings(isViaWebhook, apiName)];
          case 2:
            _a = _c.sent();
            return [3 /*break*/, 4];
          case 3:
            _a = settings;
            _c.label = 4;
          case 4:
            settingsToUpdate = _a;
            normalizedSettings = this.serviceContainer.getSettingsService().normalizeSettings(settingsToUpdate);
            // validate settings schema
            if (!new SettingsSchemaValidation_1.SettingsSchema().isSettingsValid(normalizedSettings)) {
              throw new Error('TypeError: Invalid Settings schema');
            }
            panicService = this.serviceContainer.getPanicModeForcedRefreshControlService();
            if (!panicService.shouldApplySettingsSnapshot(normalizedSettings)) {
              this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SETTINGS_UPDATE_SKIPPED_STALE, {
                timestamp: (_b = normalizedSettings === null || normalizedSettings === void 0 ? void 0 : normalizedSettings.lastUpdatedOn) !== null && _b !== void 0 ? _b : normalizedSettings === null || normalizedSettings === void 0 ? void 0 : normalizedSettings.version
              }));
              return [2 /*return*/]; // Skip applying stale settings
            }
            // set the settings on the client instance
            (0, SettingsUtil_1.setSettingsAndAddCampaignsToRules)(normalizedSettings, this.wingifyClientInstance, this.serviceContainer.getLogManager());
            this.serviceContainer.setSettings(this.wingifyClientInstance.settings);
            this.serviceContainer.setOriginalSettingsDocument(this.wingifyClientInstance.originalSettings);
            this.serviceContainer.injectServiceContainer(this.serviceContainer);
            resolvedControlApplyMode = controlApplyMode !== null && controlApplyMode !== void 0 ? controlApplyMode : settings && Object.keys(settings).length > 0 && !isViaWebhook ? PanicModeForcedRefreshControlService_1.SettingsControlApplyMode.POLLING : PanicModeForcedRefreshControlService_1.SettingsControlApplyMode.APPLY;
            this.handleSettingsControlFlags(normalizedSettings, resolvedControlApplyMode);
            if (!isRefreshFromPanicClear) {
              this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SETTINGS_UPDATED, {
                apiName: apiName,
                isViaWebhook: isViaWebhook
              }));
            }
            return [3 /*break*/, 6];
          case 5:
            err_6 = _c.sent();
            this.serviceContainer.getLogManager().errorLog('UPDATING_CLIENT_INSTANCE_FAILED_WHEN_WEBHOOK_TRIGGERED', {
              apiName: apiName,
              isViaWebhook: isViaWebhook,
              err: (0, FunctionUtil_1.getFormattedErrorMessage)(err_6)
            }, {
              an: ApiEnum_1.ApiEnum.UPDATE_SETTINGS
            });
            return [3 /*break*/, 6];
          case 6:
            return [2 /*return*/];
        }
      });
    });
  };
  /**
   * Flushes the events manually from the batch events queue
   */
  WingifyClient.prototype.flushEvents = function () {
    return __awaiter(this, void 0, void 0, function () {
      var apiName, promises, storageService, flushResult, err_7;
      var _this = this;
      var _a, _b, _c;
      return __generator(this, function (_d) {
        switch (_d.label) {
          case 0:
            apiName = ApiEnum_1.ApiEnum.FLUSH_EVENTS;
            _d.label = 1;
          case 1:
            _d.trys.push([1, 3,, 4]);
            this.serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.API_CALLED, {
              apiName: apiName
            }));
            if (this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) {
              this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.API_BLOCKED_BY_PANIC_MODE, {
                apiName: apiName
              }));
              return [2 /*return*/, {
                status: 'error',
                events: []
              }];
            }
            if (!this.serviceContainer.getBatchEventsQueue()) {
              this.serviceContainer.getLogManager().errorLog('BATCHING_NOT_ENABLED', {}, {
                an: ApiEnum_1.ApiEnum.FLUSH_EVENTS
              });
              return [2 /*return*/, {
                status: 'error',
                events: []
              }];
            }
            promises = [this.serviceContainer.getBatchEventsQueue().flushAndClearTimer()];
            if (((_a = this.options) === null || _a === void 0 ? void 0 : _a.edgeConfig) && Object.keys(this.options.edgeConfig).length > 0 && ((_b = this.options) === null || _b === void 0 ? void 0 : _b.accountId) && ((_c = this.options) === null || _c === void 0 ? void 0 : _c.sdkKey)) {
              storageService = new StorageService_1.StorageService(this.serviceContainer);
              promises.push(storageService.setFreshSettingsInStorage(parseInt(this.options.accountId), this.options.sdkKey).catch(function (error) {
                _this.serviceContainer.getLogManager().errorLog('ERROR_STORING_SETTINGS_IN_STORAGE', {
                  err: (0, FunctionUtil_1.getFormattedErrorMessage)(error)
                }, {
                  an: ApiEnum_1.ApiEnum.FLUSH_EVENTS
                });
                // by returning undefined, we are swallowing the error intentionally to avoid the promise from rejecting
                return undefined;
              }));
            }
            return [4 /*yield*/, Promise.all(promises)];
          case 2:
            flushResult = _d.sent()[0];
            return [2 /*return*/, flushResult];
          case 3:
            err_7 = _d.sent();
            this.serviceContainer.getLogManager().errorLog('EXECUTION_FAILED', {
              apiName: apiName,
              err: (0, FunctionUtil_1.getFormattedErrorMessage)(err_7)
            }, {
              an: ApiEnum_1.ApiEnum.FLUSH_EVENTS
            });
            return [2 /*return*/, {
              status: 'error',
              events: []
            }];
          case 4:
            return [2 /*return*/];
        }
      });
    });
  };
  /**
   * Sets alias for a given user ID
   * @param contextOrUserId - The context containing user ID or the user ID directly
   * @param aliasId - The alias identifier to set
   * @returns Promise<boolean> - Returns true if successful, false otherwise
   */
  WingifyClient.prototype.setAlias = function (contextOrUserId, aliasId) {
    return __awaiter(this, void 0, void 0, function () {
      var apiName, userId, rawUserId, heartbeat, error_1;
      return __generator(this, function (_a) {
        switch (_a.label) {
          case 0:
            apiName = ApiEnum_1.ApiEnum.SET_ALIAS;
            _a.label = 1;
          case 1:
            _a.trys.push([1, 7,, 8]);
            this.serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.API_CALLED, {
              apiName: apiName
            }));
            // A raw user id string has no consent field. Only a context object can deny consent.
            if (!(0, DataTypeUtil_1.isString)(contextOrUserId) && (0, ConsentUtil_1.shouldSkipUserApiDueToConsent)(contextOrUserId, apiName, this.serviceContainer)) {
              return [2 /*return*/, false];
            }
            if (!this.isAliasingEnabled) {
              this.serviceContainer.getLogManager().errorLog('ALIAS_CALLED_BUT_NOT_PASSED', {}, {
                an: ApiEnum_1.ApiEnum.SET_ALIAS
              });
              return [2 /*return*/, false];
            }
            if (!this.serviceContainer.getSettingsService().isGatewayServiceProvided) {
              this.serviceContainer.getLogManager().errorLog('INVALID_GATEWAY_URL', {}, {
                an: ApiEnum_1.ApiEnum.SET_ALIAS
              });
              return [2 /*return*/, false];
            }
            if (!aliasId) {
              throw new TypeError('TypeError: Invalid aliasId');
            }
            if ((0, DataTypeUtil_2.isArray)(aliasId)) {
              throw new TypeError('TypeError: aliasId cannot be an array');
            }
            // trim aliasId before going forward
            aliasId = aliasId.trim();
            userId = void 0;
            rawUserId = typeof contextOrUserId === 'string' ? contextOrUserId.trim() : contextOrUserId.id.trim();
            if (!this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) return [3 /*break*/, 5];
            this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.API_BLOCKED_BY_PANIC_MODE, {
              apiName: apiName
            }));
            heartbeat = (0, NetworkUtil_1.sendPanicCollectHeartbeatRequest)(this.serviceContainer, {
              id: rawUserId,
              uuid: this.getUUIDFromContext(typeof contextOrUserId === 'string' ? {
                id: rawUserId
              } : contextOrUserId, apiName),
              sessionId: undefined
            });
            if (!this.serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 3];
            return [4 /*yield*/, heartbeat.catch(function () {
              return undefined;
            })];
          case 2:
            _a.sent();
            return [3 /*break*/, 4];
          case 3:
            void heartbeat.catch(function () {
              return undefined;
            });
            _a.label = 4;
          case 4:
            return [2 /*return*/, false];
          case 5:
            if (typeof contextOrUserId === 'string') {
              // trim contextOrUserId before going forward
              contextOrUserId = contextOrUserId.trim();
              // Direct userId provided
              if (contextOrUserId === aliasId) {
                throw new TypeError('UserId and aliasId cannot be the same.');
              }
              if (!contextOrUserId) {
                throw new TypeError('TypeError: Invalid userId');
              }
              if ((0, DataTypeUtil_2.isArray)(contextOrUserId)) {
                throw new TypeError('TypeError: userId cannot be an array');
              }
              userId = contextOrUserId;
            } else {
              // Context object provided
              if (!contextOrUserId || !contextOrUserId.id) {
                throw new TypeError('TypeError: Invalid context');
              }
              if ((0, DataTypeUtil_2.isArray)(contextOrUserId.id)) {
                throw new TypeError('TypeError: context.id cannot be an array');
              }
              // trim contextOrUserId.id before going forward
              contextOrUserId.id = contextOrUserId.id.trim();
              if (contextOrUserId.id === aliasId) {
                throw new TypeError('UserId and aliasId cannot be the same.');
              }
              userId = contextOrUserId.id;
            }
            return [4 /*yield*/, AliasingUtil_1.AliasingUtil.setAlias(userId, aliasId, this.serviceContainer)];
          case 6:
            _a.sent();
            return [2 /*return*/, true];
          case 7:
            error_1 = _a.sent();
            this.serviceContainer.getLogManager().errorLog('EXECUTION_FAILED', {
              apiName: apiName,
              err: (0, FunctionUtil_1.getFormattedErrorMessage)(error_1)
            }, {
              an: ApiEnum_1.ApiEnum.SET_ALIAS
            });
            return [2 /*return*/, false];
          case 8:
            return [2 /*return*/];
        }
      });
    });
  };
  /**
   * Applies the Pulse identity rules when Pulse pre-seg is enabled and the feature uses survey segments.
   * @param featureKey - Feature being evaluated.
   * @param context - Original getFlag context.
   * @param apiName - Calling API name for UUID derivation logs.
   * @returns {Record<string, any>} Context to continue evaluation with (may use `_vwo_uuid` as id).
   */
  WingifyClient.prototype.applyPulsePreSegmentationIdentity = function (featureKey, context, apiName) {
    var _a;
    // Pulse identity is inactive unless the init flag is on
    var isPulsePreSegmentEnabled = ((_a = this.serviceContainer.getWingifyOptions()) === null || _a === void 0 ? void 0 : _a.isPulsePreSegmentEnabled) === true;
    if (!isPulsePreSegmentEnabled) {
      return (0, DataTypeUtil_1.isObject)(context) ? __assign({}, context) : {};
    }
    // getFlag only adopts the cookie when this feature's rules use Pulse survey segments
    var feature = (0, FunctionUtil_1.getFeatureFromKey)(this.serviceContainer.getSettings(), featureKey);
    var hasPulseSurveyPreSegmentation = (0, PulsePreSegmentationUtil_1.featureHasPulseSurveyPreSegmentation)(feature, this.serviceContainer.getSettings());
    if (!hasPulseSurveyPreSegmentation) {
      return (0, DataTypeUtil_1.isObject)(context) ? __assign({}, context) : {};
    }
    return this.applyPulseCookieIdentity(context, apiName);
  };
  /**
   * Applies SmartCode `_vwo_uuid` cookie identity when Pulse pre-segmentation is enabled at init.
   * Shared by getFlag (after feature gate), trackEvent, and setAttribute.
   *
   * @param context - Caller context; may omit `id` when the cookie should identify the visitor.
   * @param apiName - Calling API name for UUID derivation when comparing ids.
   * @returns {Record<string, any>} Context to evaluate with (may set `id` from the cookie).
   */
  WingifyClient.prototype.applyPulseCookieIdentity = function (context, apiName) {
    var _this = this;
    var _a;
    var isPulsePreSegmentEnabled = ((_a = this.serviceContainer.getWingifyOptions()) === null || _a === void 0 ? void 0 : _a.isPulsePreSegmentEnabled) === true;
    // Leave context unchanged when Pulse pre-seg is disabled at init
    if (!isPulsePreSegmentEnabled) {
      return (0, DataTypeUtil_1.isObject)(context) ? __assign({}, context) : {};
    }
    var pulseVisitorUuid = (0, PulsePreSegmentationUtil_1.getVwoUuidFromCookie)();
    var convertedUserUuid = null;
    if (context === null || context === void 0 ? void 0 : context.id) {
      try {
        // Compare the caller's id to the cookie using the same uuid rules as getFlag
        convertedUserUuid = this.getUUIDFromContext(context, apiName);
      } catch (_b) {
        convertedUserUuid = null;
      }
    }
    return (0, PulsePreSegmentationUtil_1.resolvePulsePreSegmentationIdentity)(context, pulseVisitorUuid, convertedUserUuid, function (message) {
      return _this.serviceContainer.getLogManager().error(message);
    });
  };
  /**
   * Generates a UUID from the context.id
   * @param context - The context to generate the UUID from
   * @param apiName - The name of the API calling this method
   * @returns The UUID generated from the context.id
   */
  WingifyClient.prototype.getUUIDFromContext = function (context, apiName) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
    if (this.settings.getIsWebConnectivityEnabled() !== false) {
      // if web connectivity is enabled, check if context.id is a valid web UUID
      if ((0, UuidUtil_1.isWebUuid)(context === null || context === void 0 ? void 0 : context.id)) {
        // if context.id is a valid web UUID, set it as uuid
        this.serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.WEB_UUID_FOUND, {
          apiName: apiName,
          uuid: context.id
        }));
        return context.id;
      } else {
        // if context?.useIdForWeb is true and context.id is not a valid web UUID, throw error
        if ((context === null || context === void 0 ? void 0 : context.useIdForWeb) === true) {
          throw new Error('UUID passed in context.id is not a valid UUID');
        }
        // if context?.useIdForWeb is false, fallback to server‑side UUID derivation
        return (0, UuidUtil_1.getUUID)((_b = (_a = context === null || context === void 0 ? void 0 : context.id) === null || _a === void 0 ? void 0 : _a.toString()) !== null && _b !== void 0 ? _b : "".concat((_c = this.options) === null || _c === void 0 ? void 0 : _c.accountId, "_").concat((_d = this.options) === null || _d === void 0 ? void 0 : _d.sdkKey), (_f = (_e = this.options) === null || _e === void 0 ? void 0 : _e.accountId) === null || _f === void 0 ? void 0 : _f.toString());
      }
    } else {
      // if web connectivity is disabled, fallback to server‑side UUID derivation
      return (0, UuidUtil_1.getUUID)((_h = (_g = context === null || context === void 0 ? void 0 : context.id) === null || _g === void 0 ? void 0 : _g.toString()) !== null && _h !== void 0 ? _h : "".concat((_j = this.options) === null || _j === void 0 ? void 0 : _j.accountId, "_").concat((_k = this.options) === null || _k === void 0 ? void 0 : _k.sdkKey), (_m = (_l = this.options) === null || _l === void 0 ? void 0 : _l.accountId) === null || _m === void 0 ? void 0 : _m.toString());
    }
  };
  /**
   * Shuts down the client: flushes pending batch events (and clears the batch timer) via flushEvents(),
   * then clears the batch queue so no further events are enqueued. Idempotent.
   */
  WingifyClient.prototype.shutdown = function () {
    return __awaiter(this, void 0, void 0, function () {
      var err_8;
      return __generator(this, function (_a) {
        switch (_a.label) {
          case 0:
            _a.trys.push([0, 4,, 5]);
            this.serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.API_CALLED, {
              apiName: ApiEnum_1.ApiEnum.SHUTDOWN
            }));
            // check if the client is already shutdown
            if (this.isShutdown) {
              this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SHUTDOWN_ALREADY_COMPLETED));
              return [2 /*return*/];
            }
            // set the isShutdown flag to true to avoid multiple calls to shutdown
            this.isShutdown = true;
            ServiceContainerRegistry_1.ServiceContainerRegistry.unregister(this.serviceContainer);
            this.serviceContainer.stopPolling();
            if (!this.serviceContainer.getBatchEventsQueue()) return [3 /*break*/, 2];
            return [4 /*yield*/, this.flushEvents()];
          case 1:
            _a.sent();
            this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SHUTDOWN_COMPLETED_WITH_FLUSH));
            this.serviceContainer.setBatchEventsQueue(null);
            return [3 /*break*/, 3];
          case 2:
            this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SHUTDOWN_COMPLETED_WITHOUT_FLUSH));
            _a.label = 3;
          case 3:
            return [3 /*break*/, 5];
          case 4:
            err_8 = _a.sent();
            this.serviceContainer.getLogManager().errorLog('EXECUTION_FAILED', {
              apiName: ApiEnum_1.ApiEnum.SHUTDOWN,
              err: (0, FunctionUtil_1.getFormattedErrorMessage)(err_8)
            }, {
              an: ApiEnum_1.ApiEnum.SHUTDOWN
            });
            return [3 /*break*/, 5];
          case 5:
            return [2 /*return*/];
        }
      });
    });
  };
  /**
   * Applies or defers sdkMetaInfo panic / refresh. Polling confirms panic on/off via collector ping
   * (stale panic rejected; logs only after ping). Force-refresh is not confirmed via ping from polling.
   *
   * @param settings - Normalized settings JSON (must include `lastUpdatedOn` for snapshot detection).
   * @param mode - How this snapshot was obtained.
   * @returns void
   */
  WingifyClient.prototype.handleSettingsControlFlags = function (settings, mode) {
    if (mode === void 0) {
      mode = PanicModeForcedRefreshControlService_1.SettingsControlApplyMode.APPLY;
    }
    var panicModeForcedRefreshControl = this.serviceContainer.getPanicModeForcedRefreshControlService();
    var settingsSnapshotControlOutcome = panicModeForcedRefreshControl.applySettingsControl(settings, mode);
    if (settingsSnapshotControlOutcome.needsCollectPingConfirmation) {
      void this.confirmControlViaCollectPing();
    }
    if (!settingsSnapshotControlOutcome.shouldTriggerForceRefresh || !panicModeForcedRefreshControl.tryStartRefresh()) {
      return;
    }
    this.updateSettings(undefined, true, settingsSnapshotControlOutcome.isRefreshFromPanicClear, PanicModeForcedRefreshControlService_1.SettingsControlApplyMode.POST_PING_FETCH).finally(function () {
      panicModeForcedRefreshControl.finishRefresh(settingsSnapshotControlOutcome.isRefreshFromPanicClear);
    });
  };
  /**
   * Confirms panic with a control ping. DaCDN response is the source of truth.
   */
  WingifyClient.prototype.confirmControlViaCollectPing = function () {
    return __awaiter(this, void 0, void 0, function () {
      var panicModeForcedRefreshControl, settingsService, userId, uuid, _a;
      return __generator(this, function (_b) {
        switch (_b.label) {
          case 0:
            panicModeForcedRefreshControl = this.serviceContainer.getPanicModeForcedRefreshControlService();
            if (!panicModeForcedRefreshControl.tryStartPanicClearConfirmation()) {
              return [2 /*return*/];
            }
            _b.label = 1;
          case 1:
            _b.trys.push([1, 3, 4, 5]);
            settingsService = this.serviceContainer.getSettingsService();
            userId = "".concat(settingsService.accountId, "_").concat(settingsService.sdkKey);
            uuid = (0, UuidUtil_1.getUUID)("".concat(settingsService.accountId, "_").concat(settingsService.sdkKey), String(settingsService.accountId));
            return [4 /*yield*/, (0, NetworkUtil_1.sendPanicCollectHeartbeatRequest)(this.serviceContainer, {
              id: userId,
              uuid: uuid
            })];
          case 2:
            _b.sent();
            return [3 /*break*/, 5];
          case 3:
            _a = _b.sent();
            return [3 /*break*/, 5];
          case 4:
            panicModeForcedRefreshControl.finishPanicClearConfirmation();
            return [7 /*endfinally*/];
          case 5:
            return [2 /*return*/];
        }
      });
    });
  };
  return WingifyClient;
}();
exports.WingifyClient = WingifyClient;

/***/ }),

/***/ "./dist/server-unpacked/api/GetFlag.js":
/*!*********************************************!*\
  !*** ./dist/server-unpacked/api/GetFlag.js ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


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
var __assign = this && this.__assign || function () {
  __assign = Object.assign || function (t) {
    for (var s, i = 1, n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
    }
    return t;
  };
  return __assign.apply(this, arguments);
};
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
var __spreadArray = this && this.__spreadArray || function (to, from, pack) {
  if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
    if (ar || !(i in from)) {
      if (!ar) ar = Array.prototype.slice.call(from, 0, i);
      ar[i] = from[i];
    }
  }
  return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.FlagApi = exports.Flag = void 0;
var StorageDecorator_1 = __webpack_require__(/*! ../decorators/StorageDecorator */ "./dist/server-unpacked/decorators/StorageDecorator.js");
var ApiEnum_1 = __webpack_require__(/*! ../enums/ApiEnum */ "./dist/server-unpacked/enums/ApiEnum.js");
var CampaignTypeEnum_1 = __webpack_require__(/*! ../enums/CampaignTypeEnum */ "./dist/server-unpacked/enums/CampaignTypeEnum.js");
var log_messages_1 = __webpack_require__(/*! ../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var CampaignModel_1 = __webpack_require__(/*! ../models/campaign/CampaignModel */ "./dist/server-unpacked/models/campaign/CampaignModel.js");
var VariableModel_1 = __webpack_require__(/*! ../models/campaign/VariableModel */ "./dist/server-unpacked/models/campaign/VariableModel.js");
var VariationModel_1 = __webpack_require__(/*! ../models/campaign/VariationModel */ "./dist/server-unpacked/models/campaign/VariationModel.js");
var logger_1 = __webpack_require__(/*! ../packages/logger */ "./dist/server-unpacked/packages/logger/index.js");
var StorageService_1 = __webpack_require__(/*! ../services/StorageService */ "./dist/server-unpacked/services/StorageService.js");
var CampaignUtil_1 = __webpack_require__(/*! ../utils/CampaignUtil */ "./dist/server-unpacked/utils/CampaignUtil.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var DecisionUtil_1 = __webpack_require__(/*! ../utils/DecisionUtil */ "./dist/server-unpacked/utils/DecisionUtil.js");
var FunctionUtil_1 = __webpack_require__(/*! ../utils/FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
var LogMessageUtil_1 = __webpack_require__(/*! ../utils/LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
var PromiseUtil_1 = __webpack_require__(/*! ../utils/PromiseUtil */ "./dist/server-unpacked/utils/PromiseUtil.js");
var RuleEvaluationUtil_1 = __webpack_require__(/*! ../utils/RuleEvaluationUtil */ "./dist/server-unpacked/utils/RuleEvaluationUtil.js");
var RetiredFlagUtil_1 = __webpack_require__(/*! ../utils/RetiredFlagUtil */ "./dist/server-unpacked/utils/RetiredFlagUtil.js");
var DebuggerServiceUtil_1 = __webpack_require__(/*! ../utils/DebuggerServiceUtil */ "./dist/server-unpacked/utils/DebuggerServiceUtil.js");
var DebuggerCategoryEnum_1 = __webpack_require__(/*! ../enums/DebuggerCategoryEnum */ "./dist/server-unpacked/enums/DebuggerCategoryEnum.js");
var constants_1 = __webpack_require__(/*! ../constants */ "./dist/server-unpacked/constants/index.js");
var EventDispatchPolicyUtil_1 = __webpack_require__(/*! ../utils/EventDispatchPolicyUtil */ "./dist/server-unpacked/utils/EventDispatchPolicyUtil.js");
var GetFlagsBatchContext_1 = __webpack_require__(/*! ../services/GetFlagsBatchContext */ "./dist/server-unpacked/services/GetFlagsBatchContext.js");
var HoldoutUtil_1 = __webpack_require__(/*! ../utils/HoldoutUtil */ "./dist/server-unpacked/utils/HoldoutUtil.js");
var ImpressionUtil_1 = __webpack_require__(/*! ../utils/ImpressionUtil */ "./dist/server-unpacked/utils/ImpressionUtil.js");
var DeferredImpressionCollector_1 = __webpack_require__(/*! ../utils/DeferredImpressionCollector */ "./dist/server-unpacked/utils/DeferredImpressionCollector.js");
var ImpressionExposureUtil_1 = __webpack_require__(/*! ../utils/ImpressionExposureUtil */ "./dist/server-unpacked/utils/ImpressionExposureUtil.js");
var EventEnum_1 = __webpack_require__(/*! ../enums/EventEnum */ "./dist/server-unpacked/enums/EventEnum.js");
var NetworkUtil_1 = __webpack_require__(/*! ../utils/NetworkUtil */ "./dist/server-unpacked/utils/NetworkUtil.js");
var Flag = /** @class */function () {
  function Flag(isEnabled, sessionId, uuid, variation) {
    this.deferredImpressionPayloads = [];
    this.hasImpressionBeenSent = false;
    this.enabled = isEnabled;
    this.variation = variation;
    this.sessionId = sessionId;
    this.uuid = uuid;
  }
  Flag.prototype.isEnabled = function () {
    return this.enabled;
  };
  Flag.prototype.getSessionId = function () {
    return this.sessionId;
  };
  Flag.prototype.getUUID = function () {
    return this.uuid;
  };
  Flag.prototype.getVariables = function () {
    var _a;
    return ((_a = this.variation) === null || _a === void 0 ? void 0 : _a.getVariables()) || [];
  };
  Flag.prototype.getVariable = function (key, defaultValue) {
    var _a, _b;
    var value = (_b = (_a = this.variation) === null || _a === void 0 ? void 0 : _a.getVariables().find(function (variable) {
      return VariableModel_1.VariableModel.modelFromDictionary(variable).getKey() === key;
    })) === null || _b === void 0 ? void 0 : _b.getValue();
    return value !== undefined ? value : defaultValue;
  };
  /**
   * Sends deferred variationShown impressions stashed during fetchFlags.
   * Idempotent: subsequent calls are no-ops after the stash is cleared.
   *
   * @returns {boolean} True when an impression was enqueued or sent, false otherwise.
   */
  Flag.prototype.exposeResult = function () {
    return __awaiter(this, void 0, void 0, function () {
      return __generator(this, function (_a) {
        // Transport and the second-call guard live in the util so Flag stays free of the network stack.
        return [2 /*return*/, (0, ImpressionExposureUtil_1.exposeFlagResult)(this)];
      });
    });
  };
  /**
   * Stores the dependencies needed to send deferred impressions from exposeResult().
   *
   * @internal
   * @param exposeDependencies - Service container, context, and feature key used when exposing.
   * @returns {void}
   */
  Flag.prototype.attachExposeDependencies = function (exposeDependencies) {
    // Keep this flag's enabled state, not whatever the caller passed in.
    this.exposeDependencies = __assign(__assign({}, exposeDependencies), {
      isEnabled: this.enabled
    });
  };
  /**
   * Returns the dependencies attached for exposeResult().
   *
   * @internal
   * @returns {ExposeDependencies | undefined} Expose dependencies, or undefined when none were attached (e.g. error flags).
   */
  Flag.prototype.getExposeDependencies = function () {
    return this.exposeDependencies;
  };
  /**
   * Appends deferred variationShown payloads collected during evaluation.
   *
   * @internal
   * @param deferredPayloads - Deferred impression payloads to hold until exposeResult().
   * @returns {void}
   */
  Flag.prototype.addDeferredImpressions = function (deferredPayloads) {
    var _a;
    // An empty list means this rule path produced nothing to expose later.
    if (!(deferredPayloads === null || deferredPayloads === void 0 ? void 0 : deferredPayloads.length)) {
      return;
    }
    (_a = this.deferredImpressionPayloads).push.apply(_a, deferredPayloads);
  };
  /**
   * Returns all held impression payloads and clears the stash.
   *
   * @internal
   * @returns {any[]} Copy of the held impression payloads.
   */
  Flag.prototype.consumeDeferredImpressions = function () {
    // Copy before clearing so the caller still has the payloads after the stash is emptied.
    var consumedPayloads = this.deferredImpressionPayloads.slice();
    // Empty now so a second exposeResult cannot send the same payloads.
    this.deferredImpressionPayloads = [];
    return consumedPayloads;
  };
  /**
   * Marks impressions as sent and clears any held payloads, making exposeResult() a no-op.
   *
   * @internal
   * @returns {void}
   */
  Flag.prototype.markImpressionSent = function () {
    // Later exposeResult calls should no-op even if another payload is added.
    this.hasImpressionBeenSent = true;
    this.deferredImpressionPayloads = [];
  };
  /**
   * Returns whether impressions for this flag were already sent.
   *
   * @internal
   * @returns {boolean} True when impressions were sent during evaluation or by exposeResult().
   */
  Flag.prototype.isImpressionAlreadySent = function () {
    return this.hasImpressionBeenSent;
  };
  /**
   * Returns whether this flag still holds deferred impression payloads.
   *
   * @internal
   * @returns {boolean} True when at least one impression payload is waiting for exposeResult().
   */
  Flag.prototype.hasPendingImpressions = function () {
    return this.deferredImpressionPayloads.length > 0;
  };
  return Flag;
}();
exports.Flag = Flag;
var FlagApi = /** @class */function () {
  function FlagApi() {}
  /**
   * Attaches deferred impression stash + expose deps for Flag.exposeResult().
   *
   * @param flag - Evaluated flag to finalize.
   * @param serviceContainer - Shared SDK service container.
   * @param context - User context used for the evaluation.
   * @param featureKey - Feature key of the evaluated flag.
   * @param isImpressionDispatchEnabled - Whether impressions were dispatched during evaluation.
   * @returns {Flag} The same flag with expose deps and any deferred impressions attached.
   */
  FlagApi.prepareFlagForExposeResult = function (flag, serviceContainer, context, featureKey, isImpressionDispatchEnabled) {
    // exposeResult needs the same client, user, and feature that produced this decision.
    flag.attachExposeDependencies({
      serviceContainer: serviceContainer,
      context: context,
      featureKey: featureKey,
      isEnabled: flag.isEnabled()
    });
    var deferredPayloads = (0, DeferredImpressionCollector_1.takeDeferredImpressions)();
    if (deferredPayloads.length > 0) {
      // fetchFlags held these back so exposeResult can send them later.
      flag.addDeferredImpressions(deferredPayloads);
    } else if (isImpressionDispatchEnabled) {
      // Nothing left to expose: impressions already went out, or this decision had none.
      flag.markImpressionSent();
    }
    return flag;
  };
  /**
   * Evaluates a feature flag for a user inside a deferred-impression collection scope.
   *
   * @param featureKey - Feature key to evaluate.
   * @param context - User context for the evaluation.
   * @param serviceContainer - Shared SDK service container.
   * @returns {Promise<Flag>} The evaluated flag.
   */
  FlagApi.get = function (featureKey, context, serviceContainer) {
    return __awaiter(this, void 0, void 0, function () {
      return __generator(this, function (_a) {
        // Keep this feature's deferred payloads separate from any parallel evaluation.
        return [2 /*return*/, (0, DeferredImpressionCollector_1.runWithDeferredImpressionScope)(featureKey, function () {
          return FlagApi.evaluateFlag(featureKey, context, serviceContainer);
        })];
      });
    });
  };
  /**
   * Runs the full flag evaluation: stored decisions, holdouts, rollout and experiment rules,
   * impressions, MAU usage tracking, and storage writes.
   *
   * @param featureKey - Feature key to evaluate.
   * @param context - User context for the evaluation.
   * @param serviceContainer - Shared SDK service container.
   * @returns {Promise<Flag>} The evaluated flag, finalized for exposeResult().
   */
  FlagApi.evaluateFlag = function (featureKey, context, serviceContainer) {
    return __awaiter(this, void 0, void 0, function () {
      var isEnabled, rolloutVariationToReturn, experimentVariationToReturn, shouldCheckForExperimentsRules, passedRulesInformation, deferredObject, evaluatedFeatureMap, notInHoldoutIds, batchPayload, isSettingsDevModeEnabled, isUserDevModeEnabled, isDevModeForUser, eventDispatchPolicy, isTrackingSuppressed, isImpressionDispatchEnabled, shouldFireImpressionEvents, isTrackingUsageEnabled, isVariationShownFired, feature, decision, debugEventProps, storageService, storedData, storedIsInHoldoutId, storedNotInHoldoutId, applicableHoldouts, _i, applicableHoldouts_1, holdout, _a, matchedHoldouts, notMatchedHoldouts, holdoutPayloads, updatedHoldoutIds, updatedNotInHoldoutIds, _b, holdoutPayloads_1, payload, variation, variation, updatedNotInHoldoutIds, featureInfo, isRetiredFlag, shouldSendToDacdn, _c, matchedHoldouts, notMatchedHoldouts, holdoutPayloads, qualifiedHoldoutNames, _d, holdoutPayloads_2, payload, _e, holdoutPayloads_3, payload, rollOutRules, rolloutRulesToEvaluate, _f, rollOutRules_1, rule, evaluateRuleResult, isForceUserApplicable, whitelistedObject, updatedDecision, payload, passedRolloutCampaign, variation, payload, experimentRulesToEvaluate, experimentRules, megGroupWinnerCampaigns, _g, experimentRules_1, rule, _h, preSegmentationResult, whitelistedObject, updatedDecision, payload, campaign, variation, payload, payload, variationToReturn, variationModel;
      var _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y;
      return __generator(this, function (_z) {
        switch (_z.label) {
          case 0:
            isEnabled = false;
            rolloutVariationToReturn = null;
            experimentVariationToReturn = null;
            shouldCheckForExperimentsRules = false;
            passedRulesInformation = {};
            deferredObject = new PromiseUtil_1.Deferred();
            evaluatedFeatureMap = new Map();
            notInHoldoutIds = [];
            batchPayload = [];
            isSettingsDevModeEnabled = ((_k = (_j = serviceContainer.getSettings()) === null || _j === void 0 ? void 0 : _j.getDevMode) === null || _k === void 0 ? void 0 : _k.call(_j)) === true;
            isUserDevModeEnabled = ((_l = context === null || context === void 0 ? void 0 : context.getIsDevMode) === null || _l === void 0 ? void 0 : _l.call(context)) === true;
            isDevModeForUser = isSettingsDevModeEnabled && isUserDevModeEnabled;
            eventDispatchPolicy = (0, EventDispatchPolicyUtil_1.getActiveEventDispatchPolicy)(serviceContainer);
            isTrackingSuppressed = !!(serviceContainer.getSuppressTrackingCalls() || ((_m = (0, GetFlagsBatchContext_1.getCurrentGetFlagsBatchContext)()) === null || _m === void 0 ? void 0 : _m.suppressTrackingCalls));
            isImpressionDispatchEnabled = !isDevModeForUser && eventDispatchPolicy.shouldDispatchImpressions && !isTrackingSuppressed;
            shouldFireImpressionEvents = !isDevModeForUser && !isTrackingSuppressed;
            isTrackingUsageEnabled = ((_p = (_o = serviceContainer.getSettings()) === null || _o === void 0 ? void 0 : _o.getIsTrackingUsageEnabled) === null || _p === void 0 ? void 0 : _p.call(_o)) === true;
            isVariationShownFired = false;
            feature = (0, FunctionUtil_1.getFeatureFromKey)(serviceContainer.getSettings(), featureKey);
            decision = {
              featureName: feature === null || feature === void 0 ? void 0 : feature.getName(),
              featureId: feature === null || feature === void 0 ? void 0 : feature.getId(),
              featureKey: feature === null || feature === void 0 ? void 0 : feature.getKey(),
              userId: context === null || context === void 0 ? void 0 : context.getId(),
              api: ApiEnum_1.ApiEnum.GET_FLAG,
              holdoutIDs: [],
              isPartOfHoldout: false,
              isHoldoutPresent: false,
              isUserPartOfCampaign: false
            };
            debugEventProps = {
              an: ApiEnum_1.ApiEnum.GET_FLAG,
              uuid: context.getUuid(),
              fk: feature === null || feature === void 0 ? void 0 : feature.getKey(),
              sId: context.getSessionId()
            };
            storageService = new StorageService_1.StorageService(serviceContainer);
            return [4 /*yield*/, new StorageDecorator_1.StorageDecorator().getFeatureFromStorage(featureKey, context, storageService, serviceContainer)];
          case 1:
            storedData = _z.sent();
            storedIsInHoldoutId = (_q = storedData === null || storedData === void 0 ? void 0 : storedData.isInHoldoutId) !== null && _q !== void 0 ? _q : storedData === null || storedData === void 0 ? void 0 : storedData.holdoutGroupId;
            storedNotInHoldoutId = (_r = storedData === null || storedData === void 0 ? void 0 : storedData.notInHoldoutId) !== null && _r !== void 0 ? _r : [];
            if (!(storedIsInHoldoutId && ((0, DataTypeUtil_1.isArray)(storedIsInHoldoutId) ? storedIsInHoldoutId.length > 0 : true))) return [3 /*break*/, 9];
            applicableHoldouts = (0, HoldoutUtil_1.getApplicableHoldouts)(serviceContainer.getSettings(), feature.getId());
            if (!(applicableHoldouts.length > 0)) return [3 /*break*/, 9];
            _i = 0, applicableHoldouts_1 = applicableHoldouts;
            _z.label = 2;
          case 2:
            if (!(_i < applicableHoldouts_1.length)) return [3 /*break*/, 9];
            holdout = applicableHoldouts_1[_i];
            if (!storedIsInHoldoutId.includes(holdout.getId())) return [3 /*break*/, 8];
            serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.STORED_HOLDOUT_DECISION_FOUND, {
              featureKey: featureKey,
              userId: context.getId(),
              holdoutId: storedIsInHoldoutId
            }));
            return [4 /*yield*/, (0, HoldoutUtil_1.getMatchedHoldouts)(serviceContainer, feature, context, storedData)];
          case 3:
            _a = _z.sent(), matchedHoldouts = _a.matchedHoldouts, notMatchedHoldouts = _a.notMatchedHoldouts, holdoutPayloads = _a.holdoutPayloads;
            updatedHoldoutIds = __spreadArray(__spreadArray([], storedIsInHoldoutId, true), matchedHoldouts.map(function (holdout) {
              return holdout.getId();
            }), true);
            updatedNotInHoldoutIds = __spreadArray(__spreadArray([], storedNotInHoldoutId, true), notMatchedHoldouts.map(function (holdout) {
              return holdout.getId();
            }), true);
            // store the updated holdout ids in storage and push the updated not in holdout ids to the notInHoldoutIds array
            new StorageDecorator_1.StorageDecorator().setDataInStorage({
              featureKey: featureKey,
              context: context,
              isInHoldoutId: updatedHoldoutIds,
              notInHoldoutId: updatedNotInHoldoutIds
            }, storageService, serviceContainer);
            if (!shouldFireImpressionEvents) return [3 /*break*/, 7];
            if (!serviceContainer.getSettingsService().isGatewayServiceProvided) return [3 /*break*/, 4];
            for (_b = 0, holdoutPayloads_1 = holdoutPayloads; _b < holdoutPayloads_1.length; _b++) {
              payload = holdoutPayloads_1[_b];
              (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, payload.d.event.props.id, payload.d.event.props.variation, context, featureKey, payload);
            }
            return [3 /*break*/, 7];
          case 4:
            if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 6];
            return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShownInBatch)(serviceContainer, holdoutPayloads)];
          case 5:
            _z.sent();
            return [3 /*break*/, 7];
          case 6:
            (0, ImpressionUtil_1.sendImpressionForVariationShownInBatch)(serviceContainer, holdoutPayloads);
            _z.label = 7;
          case 7:
            // Decision served from holdout storage cache.
            // The cached holdout variationShown is NOT re-fired, so server has no usage tracking signal.
            // Send usage tracking call before returning.
            sendTrackingUsage(serviceContainer, context, isTrackingUsageEnabled, shouldFireImpressionEvents, featureKey); // fire-and-forget
            // fetchFlags only: rebuild held impressions from the stored holdout so exposeResult()
            // still has payloads after a reload. No-op for getFlag / getFlags.
            if (shouldFireImpressionEvents) {
              collectStoredDecisionImpressions(serviceContainer, feature, context, storedData, {
                shouldIncludeExperiment: false,
                shouldIncludeImpactCampaign: false,
                isEnabled: false
              });
            }
            deferredObject.resolve(FlagApi.prepareFlagForExposeResult(new Flag(false, context.getSessionId(), context.getUuid(), new VariationModel_1.VariationModel()), serviceContainer, context, featureKey, isImpressionDispatchEnabled));
            return [2 /*return*/, deferredObject.promise];
          case 8:
            _i++;
            return [3 /*break*/, 2];
          case 9:
            if (!((storedData === null || storedData === void 0 ? void 0 : storedData.featureId) && (0, CampaignUtil_1.isFeatureIdPresentInSettings)(serviceContainer.getSettings(), storedData.featureId))) return [3 /*break*/, 14];
            if (!(storedData === null || storedData === void 0 ? void 0 : storedData.experimentVariationId)) return [3 /*break*/, 12];
            if (!storedData.experimentKey) return [3 /*break*/, 11];
            variation = (0, CampaignUtil_1.getVariationFromCampaignKey)(serviceContainer.getSettings(), storedData.experimentKey, storedData.experimentVariationId);
            if (!variation) return [3 /*break*/, 11];
            serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.STORED_VARIATION_FOUND, {
              variationKey: variation.getKey(),
              userId: context.getId(),
              experimentType: 'experiment',
              experimentKey: storedData.experimentKey
            }));
            decision.isUserPartOfCampaign = true;
            // network calls for holdouts that are newly added in settings and are not present in storage
            return [4 /*yield*/, (0, HoldoutUtil_1.sendNetworkCallsForNotInHoldouts)(serviceContainer, feature, context, decision, storedData, storageService)];
          case 10:
            // network calls for holdouts that are newly added in settings and are not present in storage
            _z.sent();
            // Experiment decision served from storage cache.
            // variationShown is NOT re-fired for cached decisions, so server has no usage tracking signal.
            // Send usage tracking call before returning.
            sendTrackingUsage(serviceContainer, context, isTrackingUsageEnabled, shouldFireImpressionEvents, featureKey); // fire-and-forget
            // fetchFlags only: rebuild held impressions from the stored experiment (plus rollout
            // and impact, if present) so exposeResult() still has payloads after a reload.
            // No-op for getFlag / getFlags.
            if (shouldFireImpressionEvents) {
              collectStoredDecisionImpressions(serviceContainer, feature, context, storedData, {
                shouldIncludeExperiment: true,
                shouldIncludeImpactCampaign: true,
                isEnabled: true
              });
            }
            deferredObject.resolve(FlagApi.prepareFlagForExposeResult(new Flag(true, context.getSessionId(), context.getUuid(), variation), serviceContainer, context, featureKey, isImpressionDispatchEnabled));
            return [2 /*return*/, deferredObject.promise];
          case 11:
            return [3 /*break*/, 14];
          case 12:
            if (!((storedData === null || storedData === void 0 ? void 0 : storedData.rolloutKey) && (storedData === null || storedData === void 0 ? void 0 : storedData.rolloutId))) return [3 /*break*/, 14];
            variation = (0, CampaignUtil_1.getVariationFromCampaignKey)(serviceContainer.getSettings(), storedData.rolloutKey, storedData.rolloutVariationId);
            if (!variation) return [3 /*break*/, 14];
            serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.STORED_VARIATION_FOUND, {
              variationKey: variation.getKey(),
              userId: context.getId(),
              experimentType: 'rollout',
              experimentKey: storedData.rolloutKey
            }));
            decision.isUserPartOfCampaign = true;
            serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.EXPERIMENTS_EVALUATION_WHEN_ROLLOUT_PASSED, {
              userId: context.getId()
            }));
            return [4 /*yield*/, (0, HoldoutUtil_1.sendNetworkCallsForNotInHoldouts)(serviceContainer, feature, context, decision, storedData, storageService)];
          case 13:
            updatedNotInHoldoutIds = _z.sent();
            // push the updated not in holdout ids to the notInHoldoutIds array
            notInHoldoutIds.push.apply(notInHoldoutIds, updatedNotInHoldoutIds);
            // Rollout decision served from storage cache.
            // variationShown is NOT re-fired for cached rollout decisions.
            // Usage tracking call will be dispatched at the end if no other experiment rule matches.
            isEnabled = true;
            shouldCheckForExperimentsRules = true;
            rolloutVariationToReturn = variation;
            // fetchFlags only: rebuild the stored rollout (and previously stored holdouts).
            // Experiment rules and the impact campaign are evaluated fresh below, so they are
            // omitted here. No-op for getFlag / getFlags.
            if (shouldFireImpressionEvents) {
              collectStoredDecisionImpressions(serviceContainer, feature, context, storedData, {
                shouldIncludeExperiment: false,
                shouldIncludeImpactCampaign: false,
                isEnabled: true
              });
            }
            featureInfo = {
              rolloutId: storedData.rolloutId,
              rolloutKey: storedData.rolloutKey,
              rolloutVariationId: storedData.rolloutVariationId
            };
            evaluatedFeatureMap.set(featureKey, featureInfo);
            Object.assign(passedRulesInformation, featureInfo);
            _z.label = 14;
          case 14:
            if (!(0, DataTypeUtil_1.isObject)(feature) || feature === undefined) {
              isRetiredFlag = (0, RetiredFlagUtil_1.isFeatureFlagRetired)(featureKey, serviceContainer.getSettings());
              shouldSendToDacdn = !isRetiredFlag;
              serviceContainer.getLogManager().errorLog('FEATURE_NOT_FOUND', {
                featureKey: featureKey
              }, debugEventProps, shouldSendToDacdn);
              // Feature key not found in settings (flag is OFF or not yet created).
              // No variationShown possible. Send usage tracking call before rejecting.
              sendTrackingUsage(serviceContainer, context, isTrackingUsageEnabled, shouldFireImpressionEvents, featureKey); // fire-and-forget
              deferredObject.reject({});
              return [2 /*return*/, deferredObject.promise];
            }
            return [4 /*yield*/, serviceContainer.getSegmentationManager().setContextualData(serviceContainer, feature, context)];
          case 15:
            _z.sent();
            if (!!isEnabled) return [3 /*break*/, 22];
            return [4 /*yield*/, (0, HoldoutUtil_1.getMatchedHoldouts)(serviceContainer, feature, context, storedData)];
          case 16:
            _c = _z.sent(), matchedHoldouts = _c.matchedHoldouts, notMatchedHoldouts = _c.notMatchedHoldouts, holdoutPayloads = _c.holdoutPayloads;
            decision.isPartOfHoldout = matchedHoldouts !== null && matchedHoldouts.length > 0;
            if (matchedHoldouts !== null && matchedHoldouts.length > 0 || notMatchedHoldouts !== null && notMatchedHoldouts.length > 0) {
              decision.isHoldoutPresent = true;
            }
            if (!(matchedHoldouts !== null && matchedHoldouts.length > 0)) return [3 /*break*/, 21];
            qualifiedHoldoutNames = matchedHoldouts.map(function (holdout) {
              return holdout.getName();
            }).join(',');
            decision.holdoutIDs = matchedHoldouts.map(function (holdout) {
              return holdout.getId();
            });
            serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.USER_IN_HOLDOUT_GROUP, {
              userId: context.getId(),
              holdoutGroupName: qualifiedHoldoutNames,
              featureKey: featureKey
            }));
            // Store holdout decision in storage
            new StorageDecorator_1.StorageDecorator().setDataInStorage({
              featureKey: featureKey,
              context: context,
              isInHoldoutId: matchedHoldouts.map(function (holdout) {
                return holdout.getId();
              }),
              notInHoldoutId: notMatchedHoldouts.map(function (holdout) {
                return holdout.getId();
              })
            }, storageService, serviceContainer);
            decision['isEnabled'] = false;
            serviceContainer.getHooksService().set(decision);
            serviceContainer.getHooksService().execute(serviceContainer.getHooksService().get());
            if (!shouldFireImpressionEvents) return [3 /*break*/, 20];
            if (!serviceContainer.getSettingsService().isGatewayServiceProvided) return [3 /*break*/, 17];
            for (_d = 0, holdoutPayloads_2 = holdoutPayloads; _d < holdoutPayloads_2.length; _d++) {
              payload = holdoutPayloads_2[_d];
              (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, payload.d.event.props.id, payload.d.event.props.variation, context, featureKey, payload);
            }
            return [3 /*break*/, 20];
          case 17:
            if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 19];
            return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShownInBatch)(serviceContainer, holdoutPayloads)];
          case 18:
            _z.sent();
            return [3 /*break*/, 20];
          case 19:
            (0, ImpressionUtil_1.sendImpressionForVariationShownInBatch)(serviceContainer, holdoutPayloads);
            _z.label = 20;
          case 20:
            // Holdout variationShown(variation=1) was fired above — server handles usage tracking.
            // No explicit usage tracking call needed here.
            deferredObject.resolve(FlagApi.prepareFlagForExposeResult(new Flag(false, context.getSessionId(), context.getUuid(), new VariationModel_1.VariationModel()), serviceContainer, context, featureKey, isImpressionDispatchEnabled));
            return [2 /*return*/, deferredObject.promise];
          case 21:
            serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.USER_NOT_EXCLUDED_DUE_TO_HOLDOUT, {
              featureKey: featureKey,
              userId: context.getId()
            }));
            notInHoldoutIds.push.apply(notInHoldoutIds, notMatchedHoldouts.map(function (holdout) {
              return holdout.getId();
            }));
            if (shouldFireImpressionEvents) {
              if (serviceContainer.getSettingsService().isGatewayServiceProvided) {
                for (_e = 0, holdoutPayloads_3 = holdoutPayloads; _e < holdoutPayloads_3.length; _e++) {
                  payload = holdoutPayloads_3[_e];
                  (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, payload.d.event.props.id, payload.d.event.props.variation, context, featureKey, payload);
                }
              } else {
                batchPayload.push.apply(batchPayload, holdoutPayloads);
              }
              // Usage tracking optimization: holdout variationShown(variation=2) was dispatched above.
              // server will handle usage tracking from that event. Mark flag so Point 4 skips our usage tracking call
              // to avoid an unnecessary duplicate network round trip.
              if (holdoutPayloads.length > 0 && isImpressionDispatchEnabled) {
                isVariationShownFired = true;
              }
            }
            _z.label = 22;
          case 22:
            rollOutRules = (0, FunctionUtil_1.getSpecificRulesBasedOnType)(feature, CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT);
            if (!(rollOutRules.length > 0 && !isEnabled)) return [3 /*break*/, 44];
            rolloutRulesToEvaluate = [];
            _f = 0, rollOutRules_1 = rollOutRules;
            _z.label = 23;
          case 23:
            if (!(_f < rollOutRules_1.length)) return [3 /*break*/, 38];
            rule = rollOutRules_1[_f];
            return [4 /*yield*/, (0, RuleEvaluationUtil_1.evaluateRule)(serviceContainer, feature, rule, context, evaluatedFeatureMap, null, storageService, decision)];
          case 24:
            evaluateRuleResult = _z.sent();
            isForceUserApplicable = evaluateRuleResult[constants_1.Constants.KEY_FORCED_USER_CHECK];
            whitelistedObject = evaluateRuleResult.whitelistedObject, updatedDecision = evaluateRuleResult.updatedDecision, payload = evaluateRuleResult.payload;
            Object.assign(decision, updatedDecision);
            if (payload && isImpressionDispatchEnabled) {
              isVariationShownFired = true;
            }
            if (!isForceUserApplicable) return [3 /*break*/, 36];
            if (!((0, DataTypeUtil_1.isObject)(whitelistedObject) && Object.keys(whitelistedObject).length > 0)) return [3 /*break*/, 30];
            // set the flag to true if the whitelisted object is not null and has some variations
            isEnabled = true;
            shouldCheckForExperimentsRules = true;
            rolloutVariationToReturn = whitelistedObject.variation;
            decision['isUserPartOfCampaign'] = true;
            // set the evaluated feature map with the rollout id, rollout key, and rollout variation id
            evaluatedFeatureMap.set(featureKey, {
              rolloutId: rule.getId(),
              rolloutKey: rule.getKey(),
              rolloutVariationId: whitelistedObject.variationId
            });
            _updateIntegrationsDecisionObject(rule, whitelistedObject.variation, passedRulesInformation, decision);
            if (!!isDevModeForUser) return [3 /*break*/, 29];
            if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 28];
            if (!(serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null)) return [3 /*break*/, 26];
            return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, rule.getId(), whitelistedObject.variationId, context, featureKey, payload)];
          case 25:
            _z.sent();
            return [3 /*break*/, 27];
          case 26:
            if (payload != null) {
              // push payload to batch payload if gateway service is not provided
              batchPayload.push(payload);
            }
            _z.label = 27;
          case 27:
            return [3 /*break*/, 29];
          case 28:
            // send impression for variation shown
            if (serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null) {
              (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, rule.getId(), whitelistedObject.variationId, context, featureKey, payload);
            } else {
              if (payload != null) {
                // push payload to batch payload if gateway service is not provided
                batchPayload.push(payload);
              }
            }
            _z.label = 29;
          case 29:
            return [3 /*break*/, 38];
          case 30:
            // if pre segment passed, then break the loop and check the traffic allocation
            rolloutRulesToEvaluate.push(rule);
            if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 34];
            if (!(serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null)) return [3 /*break*/, 32];
            return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, rule.getId(), (_s = rule.getVariations()[0]) === null || _s === void 0 ? void 0 : _s.getId(), context, featureKey, payload)];
          case 31:
            _z.sent();
            return [3 /*break*/, 33];
          case 32:
            if (payload != null) {
              batchPayload.push(payload);
            }
            _z.label = 33;
          case 33:
            return [3 /*break*/, 35];
          case 34:
            if (serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null) {
              (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, rule.getId(), (_t = rule.getVariations()[0]) === null || _t === void 0 ? void 0 : _t.getId(), context, featureKey, payload);
            } else {
              if (payload != null) {
                batchPayload.push(payload);
              }
            }
            _z.label = 35;
          case 35:
            evaluatedFeatureMap.set(featureKey, {
              rolloutId: rule.getId(),
              rolloutKey: rule.getKey(),
              rolloutVariationId: (_u = rule.getVariations()[0]) === null || _u === void 0 ? void 0 : _u.getId()
            });
            return [3 /*break*/, 38];
          case 36:
            return [3 /*break*/, 37];
          // if rule does not satisfy, then check for other ROLLOUT rules
          case 37:
            _f++;
            return [3 /*break*/, 23];
          case 38:
            if (!(rolloutRulesToEvaluate.length > 0)) return [3 /*break*/, 43];
            passedRolloutCampaign = new CampaignModel_1.CampaignModel().modelFromDictionary(rolloutRulesToEvaluate[0]);
            variation = (0, DecisionUtil_1.evaluateTrafficAndGetVariation)(serviceContainer, passedRolloutCampaign, context);
            if (!((0, DataTypeUtil_1.isObject)(variation) && Object.keys(variation).length > 0)) return [3 /*break*/, 43];
            isEnabled = true;
            shouldCheckForExperimentsRules = true;
            rolloutVariationToReturn = variation;
            decision['isUserPartOfCampaign'] = true;
            _updateIntegrationsDecisionObject(passedRolloutCampaign, variation, passedRulesInformation, decision);
            if (!shouldFireImpressionEvents) return [3 /*break*/, 43];
            payload = (0, NetworkUtil_1.getTrackUserPayloadData)(serviceContainer, EventEnum_1.EventEnum.VARIATION_SHOWN, passedRolloutCampaign.getId(), variation.getId(), context);
            if (payload && isImpressionDispatchEnabled) {
              isVariationShownFired = true;
            }
            if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 42];
            if (!(serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null)) return [3 /*break*/, 40];
            return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, passedRolloutCampaign.getId(), variation.getId(), context, featureKey, payload)];
          case 39:
            _z.sent();
            return [3 /*break*/, 41];
          case 40:
            if (payload != null) {
              batchPayload.push(payload);
            }
            _z.label = 41;
          case 41:
            return [3 /*break*/, 43];
          case 42:
            if (serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null) {
              (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, passedRolloutCampaign.getId(), variation.getId(), context, featureKey, payload);
            } else {
              if (payload != null) {
                batchPayload.push(payload);
              }
            }
            _z.label = 43;
          case 43:
            return [3 /*break*/, 45];
          case 44:
            if (rollOutRules.length === 0) {
              serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.EXPERIMENTS_EVALUATION_WHEN_NO_ROLLOUT_PRESENT));
              shouldCheckForExperimentsRules = true;
            }
            _z.label = 45;
          case 45:
            if (!shouldCheckForExperimentsRules) return [3 /*break*/, 61];
            experimentRulesToEvaluate = [];
            experimentRules = (0, FunctionUtil_1.getAllExperimentRules)(feature);
            megGroupWinnerCampaigns = new Map();
            _g = 0, experimentRules_1 = experimentRules;
            _z.label = 46;
          case 46:
            if (!(_g < experimentRules_1.length)) return [3 /*break*/, 56];
            rule = experimentRules_1[_g];
            return [4 /*yield*/, (0, RuleEvaluationUtil_1.evaluateRule)(serviceContainer, feature, rule, context, evaluatedFeatureMap, megGroupWinnerCampaigns, storageService, decision)];
          case 47:
            _h = _z.sent(), preSegmentationResult = _h.preSegmentationResult, whitelistedObject = _h.whitelistedObject, updatedDecision = _h.updatedDecision, payload = _h.payload;
            Object.assign(decision, updatedDecision);
            if (payload && isImpressionDispatchEnabled) {
              isVariationShownFired = true;
            }
            if (!preSegmentationResult) return [3 /*break*/, 54];
            if (!(whitelistedObject === null)) return [3 /*break*/, 48];
            // whitelistedObject will be null if pre segment passed but whitelisting failed
            experimentRulesToEvaluate.push(rule);
            return [3 /*break*/, 53];
          case 48:
            isEnabled = true;
            decision['isUserPartOfCampaign'] = true;
            experimentVariationToReturn = whitelistedObject.variation;
            Object.assign(passedRulesInformation, {
              experimentId: rule.getId(),
              experimentKey: rule.getKey(),
              experimentVariationId: whitelistedObject.variationId
            });
            if (!shouldFireImpressionEvents) return [3 /*break*/, 53];
            if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 52];
            if (!(serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null)) return [3 /*break*/, 50];
            return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, rule.getId(), whitelistedObject.variationId, context, featureKey, payload)];
          case 49:
            _z.sent();
            return [3 /*break*/, 51];
          case 50:
            if (payload != null) {
              batchPayload.push(payload);
            }
            _z.label = 51;
          case 51:
            return [3 /*break*/, 53];
          case 52:
            if (serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null) {
              (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, rule.getId(), whitelistedObject.variationId, context, featureKey, payload);
            } else {
              if (payload != null) {
                batchPayload.push(payload);
              }
            }
            _z.label = 53;
          case 53:
            return [3 /*break*/, 56];
          case 54:
            return [3 /*break*/, 55];
          case 55:
            _g++;
            return [3 /*break*/, 46];
          case 56:
            if (!(experimentRulesToEvaluate.length > 0)) return [3 /*break*/, 61];
            campaign = new CampaignModel_1.CampaignModel().modelFromDictionary(experimentRulesToEvaluate[0]);
            variation = (0, DecisionUtil_1.evaluateTrafficAndGetVariation)(serviceContainer, campaign, context);
            if (!((0, DataTypeUtil_1.isObject)(variation) && Object.keys(variation).length > 0)) return [3 /*break*/, 61];
            isEnabled = true;
            decision['isUserPartOfCampaign'] = true;
            experimentVariationToReturn = variation;
            _updateIntegrationsDecisionObject(campaign, variation, passedRulesInformation, decision);
            if (!shouldFireImpressionEvents) return [3 /*break*/, 61];
            payload = (0, NetworkUtil_1.getTrackUserPayloadData)(serviceContainer, EventEnum_1.EventEnum.VARIATION_SHOWN, campaign.getId(), variation.getId(), context);
            if (payload && isImpressionDispatchEnabled) {
              isVariationShownFired = true;
            }
            if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 60];
            if (!(serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null)) return [3 /*break*/, 58];
            return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, campaign.getId(), variation.getId(), context, featureKey, payload)];
          case 57:
            _z.sent();
            return [3 /*break*/, 59];
          case 58:
            if (payload != null) {
              batchPayload.push(payload);
            }
            _z.label = 59;
          case 59:
            return [3 /*break*/, 61];
          case 60:
            if (serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null) {
              (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, campaign.getId(), variation.getId(), context, featureKey, payload);
            } else {
              if (payload != null) {
                batchPayload.push(payload);
              }
            }
            _z.label = 61;
          case 61:
            // If flag is enabled, store it in data
            if (isEnabled) {
              // set storage data
              new StorageDecorator_1.StorageDecorator().setDataInStorage(__assign(__assign({
                featureKey: featureKey,
                featureId: feature.getId(),
                context: context
              }, passedRulesInformation), {
                notInHoldoutId: notInHoldoutIds
              }), storageService, serviceContainer);
            } else {
              new StorageDecorator_1.StorageDecorator().setDataInStorage({
                featureKey: featureKey,
                context: context,
                notInHoldoutId: notInHoldoutIds
              }, storageService, serviceContainer);
            }
            // call integration callback, if defined
            serviceContainer.getHooksService().set(decision);
            serviceContainer.getHooksService().execute(serviceContainer.getHooksService().get());
            // send debug event, if debugger is enabled
            if (feature.getIsDebuggerEnabled()) {
              debugEventProps.cg = DebuggerCategoryEnum_1.DebuggerCategoryEnum.DECISION;
              debugEventProps.lt = logger_1.LogLevelEnum.INFO.toString();
              debugEventProps.msg_t = constants_1.Constants.FLAG_DECISION_GIVEN;
              // update debug event props with decision keys
              _updateDebugEventProps(debugEventProps, decision);
              // send debug event
              (0, DebuggerServiceUtil_1.sendDebugEventToWingify)(serviceContainer, debugEventProps);
            }
            if (!((_v = feature.getImpactCampaign()) === null || _v === void 0 ? void 0 : _v.getCampaignId())) return [3 /*break*/, 66];
            if (isImpressionDispatchEnabled) {
              serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.IMPACT_ANALYSIS, {
                userId: context.getId(),
                featureKey: featureKey,
                status: isEnabled ? 'enabled' : 'disabled'
              }));
            }
            if (!shouldFireImpressionEvents) return [3 /*break*/, 66];
            payload = (0, NetworkUtil_1.getTrackUserPayloadData)(serviceContainer, EventEnum_1.EventEnum.VARIATION_SHOWN, (_w = feature.getImpactCampaign()) === null || _w === void 0 ? void 0 : _w.getCampaignId(), isEnabled ? 2 : 1, context);
            if (payload && isImpressionDispatchEnabled) {
              isVariationShownFired = true;
            }
            if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 65];
            if (!(serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null)) return [3 /*break*/, 63];
            return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, (_x = feature.getImpactCampaign()) === null || _x === void 0 ? void 0 : _x.getCampaignId(), isEnabled ? 2 : 1, context, featureKey, payload)];
          case 62:
            _z.sent();
            return [3 /*break*/, 64];
          case 63:
            if (payload != null) {
              batchPayload.push(payload);
            }
            _z.label = 64;
          case 64:
            return [3 /*break*/, 66];
          case 65:
            if (serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null) {
              (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, (_y = feature.getImpactCampaign()) === null || _y === void 0 ? void 0 : _y.getCampaignId(), isEnabled ? 2 : 1, context, featureKey, payload);
            } else {
              if (payload != null) {
                batchPayload.push(payload);
              }
            }
            _z.label = 66;
          case 66:
            if (!!isVariationShownFired) return [3 /*break*/, 69];
            if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 68];
            return [4 /*yield*/, sendTrackingUsage(serviceContainer, context, isTrackingUsageEnabled, shouldFireImpressionEvents, featureKey, true)];
          case 67:
            _z.sent();
            return [3 /*break*/, 69];
          case 68:
            sendTrackingUsage(serviceContainer, context, isTrackingUsageEnabled, shouldFireImpressionEvents, featureKey); // fire-and-forget
            _z.label = 69;
          case 69:
            variationToReturn = experimentVariationToReturn !== null && experimentVariationToReturn !== void 0 ? experimentVariationToReturn : rolloutVariationToReturn;
            variationModel = variationToReturn ? new VariationModel_1.VariationModel().modelFromDictionary(variationToReturn) : new VariationModel_1.VariationModel();
            if (!(!serviceContainer.getSettingsService().isGatewayServiceProvided && batchPayload.length > 0)) return [3 /*break*/, 72];
            if (!shouldFireImpressionEvents) return [3 /*break*/, 72];
            if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 71];
            return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShownInBatch)(serviceContainer, batchPayload)];
          case 70:
            _z.sent();
            return [3 /*break*/, 72];
          case 71:
            (0, ImpressionUtil_1.sendImpressionForVariationShownInBatch)(serviceContainer, batchPayload);
            _z.label = 72;
          case 72:
            deferredObject.resolve(FlagApi.prepareFlagForExposeResult(new Flag(isEnabled, context.getSessionId(), context.getUuid(), variationModel), serviceContainer, context, featureKey, isImpressionDispatchEnabled));
            return [2 /*return*/, deferredObject.promise];
        }
      });
    });
  };
  return FlagApi;
}();
exports.FlagApi = FlagApi;
// Not PRIVATE methods but helper methods. If need be, move them to some util file to be reused by other API(s)
function _updateIntegrationsDecisionObject(campaign, variation, passedRulesInformation, decision) {
  if (campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT) {
    Object.assign(passedRulesInformation, {
      rolloutId: campaign.getId(),
      rolloutKey: campaign.getKey(),
      rolloutVariationId: variation.getId()
    });
  } else {
    Object.assign(passedRulesInformation, {
      experimentId: campaign.getId(),
      experimentKey: campaign.getKey(),
      experimentVariationId: variation.getId()
    });
  }
  Object.assign(decision, passedRulesInformation);
}
/**
 * Update debug event props with decision keys
 * @param debugEventProps - Debug event props
 * @param decision - Decision
 */
function _updateDebugEventProps(debugEventProps, decision) {
  var decisionKeys = (0, DebuggerServiceUtil_1.extractDecisionKeys)(decision);
  var message = "Flag decision given for feature:".concat(decision.featureKey, ".");
  if (decision.rolloutKey && decision.rolloutVariationId) {
    message += " Got rollout:".concat(decision.rolloutKey.substring((decision.featureKey + '_').length), " with variation:").concat(decision.rolloutVariationId);
  }
  if (decision.experimentKey && decision.experimentVariationId) {
    message += " and experiment:".concat(decision.experimentKey.substring((decision.featureKey + '_').length), " with variation:").concat(decision.experimentVariationId);
  }
  debugEventProps.msg = message;
  Object.assign(debugEventProps, decisionKeys);
}
/**
 * Rebuilds variationShown payloads for a decision served from storage and collects them
 * for Flag.exposeResult().
 *
 * Only fetchFlags uses this. Impressions are deferred there, so a stored decision would
 * otherwise leave exposeResult() with nothing to send after a reload. getFlag / getFlags
 * dispatch impressions immediately, so this returns without collecting anything on those paths.
 *
 * Campaigns, variations, or holdouts that are no longer in settings are skipped.
 *
 * @param serviceContainer - Shared SDK service container.
 * @param feature - Feature being evaluated; used for holdouts and the impact campaign.
 * @param context - User context for the evaluation.
 * @param storedData - Decision previously written to storage for this user and feature.
 * @param options - Which stored campaigns to rebuild. Experiment and impact are omitted
 *   on the stored-rollout path because those are evaluated fresh afterwards.
 * @returns {void}
 */
function collectStoredDecisionImpressions(serviceContainer, feature, context, storedData, options) {
  var _a, _b, _c, _d, _e;
  // Immediate-dispatch APIs (getFlag / getFlags) must keep skipping stored-path impressions.
  if ((0, EventDispatchPolicyUtil_1.getActiveEventDispatchPolicy)(serviceContainer).shouldDispatchImpressions) {
    return;
  }
  // Without an active collector there is nowhere to hold the payloads until exposeResult().
  if (!(0, DeferredImpressionCollector_1.hasDeferredImpressionScope)() || !storedData || !feature) {
    return;
  }
  var settings = serviceContainer.getSettings();
  // Rebuild only holdouts already decided for this user. Holdouts added after the decision
  // was stored are collected by the existing holdout evaluation above.
  var storedInHoldoutIds = (_b = (_a = storedData.isInHoldoutId) !== null && _a !== void 0 ? _a : storedData.holdoutGroupId) !== null && _b !== void 0 ? _b : [];
  var storedNotInHoldoutIds = (_c = storedData.notInHoldoutId) !== null && _c !== void 0 ? _c : [];
  for (var _i = 0, _f = (0, HoldoutUtil_1.getApplicableHoldouts)(settings, feature.getId()); _i < _f.length; _i++) {
    var holdout = _f[_i];
    var holdoutId = holdout.getId();
    if (storedInHoldoutIds.includes(holdoutId)) {
      // This user was already decided into the holdout, so rebuild that impression for exposeResult.
      (0, DeferredImpressionCollector_1.collectDeferredImpression)((0, NetworkUtil_1.createHoldoutPayload)(serviceContainer, EventEnum_1.EventEnum.VARIATION_SHOWN, holdoutId, constants_1.Constants.VARIATION_IS_PART_OF_HOLDOUT, context, feature.getId()));
      // If the user is not in the holdout, collect the payload for the holdout not part of holdout event.
    } else if (storedNotInHoldoutIds.includes(holdoutId)) {
      (0, DeferredImpressionCollector_1.collectDeferredImpression)((0, NetworkUtil_1.createHoldoutPayload)(serviceContainer, EventEnum_1.EventEnum.VARIATION_SHOWN, holdoutId, constants_1.Constants.VARIATION_NOT_PART_OF_HOLDOUT, context, feature.getId()));
    }
  }
  // If the user is in the rollout, collect the payload for the rollout variation shown event.
  if (storedData.rolloutId && storedData.rolloutVariationId) {
    // Skip a stored rollout that was removed from settings.
    if ((0, CampaignUtil_1.getCampaignKeyFromCampaignId)(settings, storedData.rolloutId)) {
      (0, DeferredImpressionCollector_1.collectDeferredImpression)((0, NetworkUtil_1.getTrackUserPayloadData)(serviceContainer, EventEnum_1.EventEnum.VARIATION_SHOWN, storedData.rolloutId, storedData.rolloutVariationId, context));
    }
  }
  // If the user is in the experiment, collect the payload for the experiment variation shown event.
  if (options.shouldIncludeExperiment && storedData.experimentId && storedData.experimentVariationId) {
    // Skip a stored experiment that was removed from settings.
    if ((0, CampaignUtil_1.getCampaignKeyFromCampaignId)(settings, storedData.experimentId)) {
      (0, DeferredImpressionCollector_1.collectDeferredImpression)((0, NetworkUtil_1.getTrackUserPayloadData)(serviceContainer, EventEnum_1.EventEnum.VARIATION_SHOWN, storedData.experimentId, storedData.experimentVariationId, context));
    }
  }
  // If the user is in the impact campaign, collect the payload for the impact campaign variation shown event.
  var impactCampaignId = (_e = (_d = feature.getImpactCampaign()) === null || _d === void 0 ? void 0 : _d.getCampaignId) === null || _e === void 0 ? void 0 : _e.call(_d);
  if (options.shouldIncludeImpactCampaign && impactCampaignId) {
    (0, DeferredImpressionCollector_1.collectDeferredImpression)((0, NetworkUtil_1.getTrackUserPayloadData)(serviceContainer, EventEnum_1.EventEnum.VARIATION_SHOWN, impactCampaignId, options.isEnabled ? 2 : 1, context));
  }
}
/**
 * Sends the usage tracking payload to server.
 * Called whenever a user is evaluated via getFlag() but no variationShown event is
 * dispatched by the SDK for that evaluation (decision from storage cache, flag=false, etc.).
 *
 * Routes through BatchEventsQueue when configured, otherwise fire-and-forget
 * (or awaited when shouldAwait is true).
 *
 * @param serviceContainer - The service container instance.
 * @param context - The user context model.
 * @param isTrackingUsageEnabled - Whether usage tracking is active for this account.
 * @param shouldFireImpressionEvents - Whether tracking/impression network calls should be dispatched.
 * @param featureKey - Feature key being evaluated, used for logging.
 * @param shouldAwait - When true, awaits the network call (for shouldWaitForTrackingCalls flows).
 * @returns {Promise<void>} Resolves once the usage tracking call is enqueued or sent.
 */
function sendTrackingUsage(serviceContainer_1, context_1, isTrackingUsageEnabled_1, shouldFireImpressionEvents_1, featureKey_1) {
  return __awaiter(this, arguments, void 0, function (serviceContainer, context, isTrackingUsageEnabled, shouldFireImpressionEvents, featureKey, shouldAwait) {
    var eventDispatchPolicy, isTrackingSuppressed, isMAUSuppressed, trackingPayload, properties;
    var _a, _b;
    if (shouldAwait === void 0) {
      shouldAwait = false;
    }
    return __generator(this, function (_c) {
      switch (_c.label) {
        case 0:
          eventDispatchPolicy = (0, EventDispatchPolicyUtil_1.getActiveEventDispatchPolicy)(serviceContainer);
          isTrackingSuppressed = !!(serviceContainer.getSuppressTrackingCalls() || ((_a = (0, GetFlagsBatchContext_1.getCurrentGetFlagsBatchContext)()) === null || _a === void 0 ? void 0 : _a.suppressTrackingCalls));
          isMAUSuppressed = !!(serviceContainer.getSuppressMAU() || ((_b = (0, GetFlagsBatchContext_1.getCurrentGetFlagsBatchContext)()) === null || _b === void 0 ? void 0 : _b.suppressMAU));
          // Account setting, the MAU toggle, and getFlags suppressMAU can each block this call.
          if (!isTrackingUsageEnabled || !eventDispatchPolicy.shouldDispatchUsageEvents || isMAUSuppressed) return [2 /*return*/];
          // Skip MAU in dev mode. Still send it for fetchFlags (policy blocks impressions) and for getFlags tracking suppression.
          if (!shouldFireImpressionEvents && eventDispatchPolicy.shouldDispatchImpressions && !isTrackingSuppressed) return [2 /*return*/];
          trackingPayload = (0, NetworkUtil_1.getTrackingUsagePayloadData)(serviceContainer, context);
          serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.USAGE_TRACKING_CALL_SENT, {
            accountId: serviceContainer.getSettingsService().accountId.toString(),
            userId: context.getId(),
            featureKey: featureKey
          }));
          if (!serviceContainer.getBatchEventsQueue()) return [3 /*break*/, 1];
          serviceContainer.getBatchEventsQueue().enqueue(trackingPayload);
          return [3 /*break*/, 8];
        case 1:
          if (!serviceContainer.getSettingsService().isGatewayServiceProvided) return [3 /*break*/, 5];
          properties = (0, NetworkUtil_1.getEventsBaseProperties)(serviceContainer.getSettingsService(), EventEnum_1.EventEnum.USER_EVALUATED, encodeURIComponent(context.getUserAgent()), context.getIpAddress());
          if (!shouldAwait) return [3 /*break*/, 3];
          return [4 /*yield*/, (0, NetworkUtil_1.sendPostApiRequest)(serviceContainer, properties, trackingPayload, context.getId())];
        case 2:
          _c.sent();
          return [3 /*break*/, 4];
        case 3:
          (0, NetworkUtil_1.sendPostApiRequest)(serviceContainer, properties, trackingPayload, context.getId()); // fire-and-forget
          _c.label = 4;
        case 4:
          return [3 /*break*/, 8];
        case 5:
          if (!shouldAwait) return [3 /*break*/, 7];
          return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShownInBatch)(serviceContainer, [trackingPayload])];
        case 6:
          _c.sent();
          return [3 /*break*/, 8];
        case 7:
          (0, ImpressionUtil_1.sendImpressionForVariationShownInBatch)(serviceContainer, [trackingPayload]); // fire-and-forget
          _c.label = 8;
        case 8:
          return [2 /*return*/];
      }
    });
  });
}

/***/ }),

/***/ "./dist/server-unpacked/api/GetFlags.js":
/*!**********************************************!*\
  !*** ./dist/server-unpacked/api/GetFlags.js ***!
  \**********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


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
var __assign = this && this.__assign || function () {
  __assign = Object.assign || function (t) {
    for (var s, i = 1, n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
    }
    return t;
  };
  return __assign.apply(this, arguments);
};
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.GetFlagsApi = void 0;
exports.resolveFlagKeys = resolveFlagKeys;
var GetFlag_1 = __webpack_require__(/*! ./GetFlag */ "./dist/server-unpacked/api/GetFlag.js");
var VariationModel_1 = __webpack_require__(/*! ../models/campaign/VariationModel */ "./dist/server-unpacked/models/campaign/VariationModel.js");
var ContextModel_1 = __webpack_require__(/*! ../models/user/ContextModel */ "./dist/server-unpacked/models/user/ContextModel.js");
var GetFlagsBatchContext_1 = __webpack_require__(/*! ../services/GetFlagsBatchContext */ "./dist/server-unpacked/services/GetFlagsBatchContext.js");
var EventDispatchPolicyUtil_1 = __webpack_require__(/*! ../utils/EventDispatchPolicyUtil */ "./dist/server-unpacked/utils/EventDispatchPolicyUtil.js");
var megGroupPartitionUtil_1 = __webpack_require__(/*! ../utils/megGroupPartitionUtil */ "./dist/server-unpacked/utils/megGroupPartitionUtil.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var FunctionUtil_1 = __webpack_require__(/*! ../utils/FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
/**
 * Browser-only promise queue to serialize getFlags calls.
 * Prevents tracking mode contamination when multiple calls execute concurrently without await.
 * On Node, parallel execution is safe due to AsyncLocalStorage isolation.
 */
var browserGetFlagsQueue = Promise.resolve({});
/**
 * Resolves the distinct feature keys to evaluate for getFlags.
 *
 * @param flagNames - Requested keys, or null/empty to evaluate all settings features.
 * @param settings - Processed account settings.
 * @returns Distinct feature keys to evaluate.
 */
function resolveFlagKeys(flagNames, settings) {
  if (!(flagNames === null || flagNames === void 0 ? void 0 : flagNames.length)) {
    // Null/empty means evaluate every feature key present in settings.
    return settings.getFeatures().map(function (feature) {
      return feature.getKey();
    }).filter(function (featureKey) {
      return (0, DataTypeUtil_1.isString)(featureKey) && featureKey.trim().length > 0;
    });
  }
  // Deduplicate caller input.
  return Array.from(new Set(flagNames.filter(function (featureKey) {
    return (0, DataTypeUtil_1.isString)(featureKey) && featureKey.trim();
  })));
}
/**
 * Builds a disabled Flag for an unknown or failed feature key.
 *
 * @param baseContextCopy - Validated plain context used for sessionId and uuid.
 * @returns Disabled Flag instance.
 */
function createDisabledFlag(baseContextCopy) {
  var _a, _b;
  var sessionId = (_a = baseContextCopy === null || baseContextCopy === void 0 ? void 0 : baseContextCopy.sessionId) !== null && _a !== void 0 ? _a : (0, FunctionUtil_1.getCurrentUnixTimestamp)();
  var uuid = (_b = baseContextCopy === null || baseContextCopy === void 0 ? void 0 : baseContextCopy.uuid) !== null && _b !== void 0 ? _b : '';
  return new GetFlag_1.Flag(false, sessionId, uuid, new VariationModel_1.VariationModel());
}
/**
 * Ensures every requested key has a Flag entry, filling gaps with disabled Flags.
 *
 * @param requestedFeatureKeys - Feature keys that must appear in the result map.
 * @param evaluatedFlagsByKey - Flags already evaluated successfully.
 * @param baseContextCopy - Validated plain context used to build disabled Flags.
 * @returns Complete flags map keyed by feature key.
 */
function ensureAllRequestedFlags(requestedFeatureKeys, evaluatedFlagsByKey, baseContextCopy) {
  var completeFlagsByKey = __assign({}, evaluatedFlagsByKey);
  var disabledFlag = createDisabledFlag(baseContextCopy);
  for (var _i = 0, requestedFeatureKeys_1 = requestedFeatureKeys; _i < requestedFeatureKeys_1.length; _i++) {
    var featureKey = requestedFeatureKeys_1[_i];
    if (!completeFlagsByKey[featureKey]) {
      completeFlagsByKey[featureKey] = disabledFlag;
    }
  }
  return completeFlagsByKey;
}
/**
 * Evaluates one batch sequentially so MEG-linked flags stay ordered within a worker.
 *
 * @param evaluationBatch - Feature keys that must stay sequential within one worker.
 * @param baseContextCopy - Validated plain context object shared across evaluations.
 * @param serviceContainer - Shared SDK service container.
 * @param options - SDK init options used to build per-flag ContextModel instances.
 * @param eventDispatchPolicy - Network dispatch policy for this batch worker.
 * @param suppressTrackingCalls - Whether to suppress tracking/impression network calls.
 * @param suppressMAU - Whether to suppress MAU tracking calls.
 * @returns Evaluated flags keyed by feature key for this batch.
 */
function evaluateBatch(evaluationBatch, baseContextCopy, serviceContainer, options, eventDispatchPolicy, suppressTrackingCalls, suppressMAU) {
  return __awaiter(this, void 0, void 0, function () {
    var _this = this;
    return __generator(this, function (_a) {
      // Each parallel batch worker gets its own SegmentationManager and hooks decision via ALS.
      return [2 /*return*/, (0, GetFlagsBatchContext_1.runWithGetFlagsBatchContext)(function () {
        return __awaiter(_this, void 0, void 0, function () {
          var evaluatedFlagsInBatch, _i, _a, featureKey, contextModel, _b, _c, _d;
          return __generator(this, function (_e) {
            switch (_e.label) {
              case 0:
                evaluatedFlagsInBatch = {};
                _i = 0, _a = evaluationBatch.featureKeys;
                _e.label = 1;
              case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 6];
                featureKey = _a[_i];
                contextModel = new ContextModel_1.ContextModel().modelFromDictionary(__assign({}, baseContextCopy), options);
                _e.label = 2;
              case 2:
                _e.trys.push([2, 4,, 5]);
                // Same evaluation path as single getFlag. Unknown/failed keys become disabled Flags.
                _b = evaluatedFlagsInBatch;
                _c = featureKey;
                return [4 /*yield*/, GetFlag_1.FlagApi.get(featureKey, contextModel, serviceContainer)];
              case 3:
                // Same evaluation path as single getFlag. Unknown/failed keys become disabled Flags.
                _b[_c] = _e.sent();
                return [3 /*break*/, 5];
              case 4:
                _d = _e.sent();
                evaluatedFlagsInBatch[featureKey] = createDisabledFlag(baseContextCopy);
                return [3 /*break*/, 5];
              case 5:
                _i++;
                return [3 /*break*/, 1];
              case 6:
                return [2 /*return*/, evaluatedFlagsInBatch];
            }
          });
        });
      }, eventDispatchPolicy, suppressTrackingCalls, suppressMAU)];
    });
  });
}
/**
 * Batch feature-flag evaluation used by WingifyClient.getFlags and WingifyClient.fetchFlags.
 */
var GetFlagsApi = /** @class */function () {
  function GetFlagsApi() {}
  /**
   * Evaluates multiple feature flags in MEG-safe batches; unknown or failed keys become disabled Flags.
   * Node runs independent batches in parallel via ALS; browser evaluates sequentially via a queue.
   *
   * @param flagNames - Feature keys to evaluate, or null/empty for all settings features.
   * @param baseContextCopy - Validated plain context object shared across evaluations.
   * @param serviceContainer - Shared SDK service container.
   * @param options - SDK init options used to build per-flag ContextModel instances.
   * @param shouldSendTrackingCalls - When false, suppresses tracking/impression network calls.
   * @param shouldSendMAU - When false, suppresses MAU tracking calls.
   * @param shouldApplyLegacySuppression - When true, getFlags drops impressions via suppress flags. fetchFlags passes false so impressions are deferred instead.
   * @returns {Promise<Record<string, Flag>>} Evaluated flags keyed by feature key (disabled Flag for unknown/failed keys).
   */
  GetFlagsApi.get = function (flagNames_1, baseContextCopy_1, serviceContainer_1, options_1) {
    return __awaiter(this, arguments, void 0, function (flagNames, baseContextCopy, serviceContainer, options, shouldSendTrackingCalls,
    // Default to true so that tracking calls are sent in case of getFlags.
    shouldSendMAU,
    // Default to true so that MAU calls are sent
    shouldApplyLegacySuppression) {
      var settings, requestedFeatureKeys, eventDispatchPolicy, suppressTrackingCalls, suppressMAU, evaluationBatches, evaluateFlags_1, batchEvaluationOutcomes, evaluatedFlagsByKey, _i, batchEvaluationOutcomes_1, batchEvaluationOutcome;
      var _this = this;
      if (shouldSendTrackingCalls === void 0) {
        shouldSendTrackingCalls = true;
      }
      if (shouldSendMAU === void 0) {
        shouldSendMAU = true;
      }
      if (shouldApplyLegacySuppression === void 0) {
        shouldApplyLegacySuppression = true;
      }
      return __generator(this, function (_a) {
        switch (_a.label) {
          case 0:
            settings = serviceContainer.getSettings();
            requestedFeatureKeys = resolveFlagKeys(flagNames, settings);
            eventDispatchPolicy = (0, EventDispatchPolicyUtil_1.createEventDispatchPolicy)(shouldSendTrackingCalls, shouldSendMAU);
            suppressTrackingCalls = shouldApplyLegacySuppression && !shouldSendTrackingCalls;
            suppressMAU = shouldApplyLegacySuppression && !shouldSendMAU;
            if (!requestedFeatureKeys.length) {
              return [2 /*return*/, {}];
            }
            evaluationBatches = (0, megGroupPartitionUtil_1.getFeatureFlagBatches)(requestedFeatureKeys, settings);
            if (!(0, GetFlagsBatchContext_1.supportsParallelGetFlagsBatches)()) {
              evaluateFlags_1 = function () {
                return __awaiter(_this, void 0, void 0, function () {
                  var evaluatedFlagsByKey_1, _i, evaluationBatches_1, evaluationBatch, _a, _b, _c, _d;
                  return __generator(this, function (_e) {
                    switch (_e.label) {
                      case 0:
                        serviceContainer.setEventDispatchPolicy(eventDispatchPolicy);
                        serviceContainer.setSuppressTrackingCalls(suppressTrackingCalls);
                        serviceContainer.setSuppressMAU(suppressMAU);
                        _e.label = 1;
                      case 1:
                        _e.trys.push([1,, 8, 9]);
                        evaluatedFlagsByKey_1 = {};
                        _i = 0, evaluationBatches_1 = evaluationBatches;
                        _e.label = 2;
                      case 2:
                        if (!(_i < evaluationBatches_1.length)) return [3 /*break*/, 7];
                        evaluationBatch = evaluationBatches_1[_i];
                        _e.label = 3;
                      case 3:
                        _e.trys.push([3, 5,, 6]);
                        _b = (_a = Object).assign;
                        _c = [evaluatedFlagsByKey_1];
                        return [4 /*yield*/, evaluateBatch(evaluationBatch, baseContextCopy, serviceContainer, options, eventDispatchPolicy, suppressTrackingCalls, suppressMAU)];
                      case 4:
                        _b.apply(_a, _c.concat([_e.sent()]));
                        return [3 /*break*/, 6];
                      case 5:
                        _d = _e.sent();
                        return [3 /*break*/, 6];
                      case 6:
                        _i++;
                        return [3 /*break*/, 2];
                      case 7:
                        return [2 /*return*/, ensureAllRequestedFlags(requestedFeatureKeys, evaluatedFlagsByKey_1, baseContextCopy)];
                      case 8:
                        // Reset shared container policy and legacy suppress flags after this call completes.
                        serviceContainer.resetEventDispatchPolicy();
                        serviceContainer.setSuppressTrackingCalls(false);
                        serviceContainer.setSuppressMAU(false);
                        return [7 /*endfinally*/];
                      case 9:
                        return [2 /*return*/];
                    }
                  });
                });
              };
              // Chain to queue: ignore previous results/errors, then evaluate
              browserGetFlagsQueue = browserGetFlagsQueue.then(function () {
                return evaluateFlags_1();
              }, function () {
                return evaluateFlags_1();
              });
              return [2 /*return*/, browserGetFlagsQueue];
            }
            return [4 /*yield*/, Promise.allSettled(evaluationBatches.map(function (evaluationBatch) {
              return evaluateBatch(evaluationBatch, baseContextCopy, serviceContainer, options, eventDispatchPolicy, suppressTrackingCalls, suppressMAU);
            }))];
          case 1:
            batchEvaluationOutcomes = _a.sent();
            evaluatedFlagsByKey = {};
            for (_i = 0, batchEvaluationOutcomes_1 = batchEvaluationOutcomes; _i < batchEvaluationOutcomes_1.length; _i++) {
              batchEvaluationOutcome = batchEvaluationOutcomes_1[_i];
              if (batchEvaluationOutcome.status === 'fulfilled') {
                // Skip rejected batches instead of failing the whole getFlags call.
                Object.assign(evaluatedFlagsByKey, batchEvaluationOutcome.value);
              }
            }
            // Fill any keys missing from rejected batches with disabled Flags.
            return [2 /*return*/, ensureAllRequestedFlags(requestedFeatureKeys, evaluatedFlagsByKey, baseContextCopy)];
        }
      });
    });
  };
  return GetFlagsApi;
}();
exports.GetFlagsApi = GetFlagsApi;

/***/ }),

/***/ "./dist/server-unpacked/api/SetAttribute.js":
/*!**************************************************!*\
  !*** ./dist/server-unpacked/api/SetAttribute.js ***!
  \**************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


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
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SetAttributeApi = void 0;
var EventEnum_1 = __webpack_require__(/*! ../enums/EventEnum */ "./dist/server-unpacked/enums/EventEnum.js");
var NetworkUtil_1 = __webpack_require__(/*! ../utils/NetworkUtil */ "./dist/server-unpacked/utils/NetworkUtil.js");
var SetAttributeApi = /** @class */function () {
  function SetAttributeApi() {}
  /**
   * Implementation of setAttributes to create an impression for multiple user attributes.
   * @param serviceContainer Service container.
   * @param attributes Key-value map of attributes.
   * @param context Context containing user information.
   */
  SetAttributeApi.prototype.setAttribute = function (serviceContainer, attributes, context) {
    return __awaiter(this, void 0, void 0, function () {
      return __generator(this, function (_a) {
        switch (_a.label) {
          case 0:
            if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 2];
            return [4 /*yield*/, createImpressionForAttributes(serviceContainer, attributes, context)];
          case 1:
            _a.sent();
            return [3 /*break*/, 3];
          case 2:
            createImpressionForAttributes(serviceContainer, attributes, context);
            _a.label = 3;
          case 3:
            return [2 /*return*/];
        }
      });
    });
  };
  return SetAttributeApi;
}();
exports.SetAttributeApi = SetAttributeApi;
/**
 * Creates an impression for multiple user attributes and sends it to the server.
 * @param serviceContainer Service container.
 * @param attributes Key-value map of attributes.
 * @param context Context containing user information.
 */
var createImpressionForAttributes = function (serviceContainer, attributes, context) {
  return __awaiter(void 0, void 0, void 0, function () {
    var isSettingsDevModeEnabled, isUserDevModeEnabled, properties, payload;
    var _a, _b, _c, _d;
    return __generator(this, function (_e) {
      switch (_e.label) {
        case 0:
          isSettingsDevModeEnabled = ((_c = (_b = (_a = serviceContainer === null || serviceContainer === void 0 ? void 0 : serviceContainer.getSettings) === null || _a === void 0 ? void 0 : _a.call(serviceContainer)) === null || _b === void 0 ? void 0 : _b.getDevMode) === null || _c === void 0 ? void 0 : _c.call(_b)) === true;
          isUserDevModeEnabled = ((_d = context === null || context === void 0 ? void 0 : context.getIsDevMode) === null || _d === void 0 ? void 0 : _d.call(context)) === true;
          if (isSettingsDevModeEnabled && isUserDevModeEnabled) {
            return [2 /*return*/];
          }
          properties = (0, NetworkUtil_1.getEventsBaseProperties)(serviceContainer.getSettingsService(), EventEnum_1.EventEnum.SYNC_VISITOR_PROP, encodeURIComponent(context.getUserAgent()), context.getIpAddress());
          payload = (0, NetworkUtil_1.getAttributePayloadData)(serviceContainer, EventEnum_1.EventEnum.SYNC_VISITOR_PROP, attributes, context);
          if (!serviceContainer.getBatchEventsQueue()) return [3 /*break*/, 1];
          serviceContainer.getBatchEventsQueue().enqueue(payload);
          return [3 /*break*/, 3];
        case 1:
          // Send the constructed payload via POST request
          return [4 /*yield*/, (0, NetworkUtil_1.sendPostApiRequest)(serviceContainer, properties, payload, context.getId())];
        case 2:
          // Send the constructed payload via POST request
          _e.sent();
          _e.label = 3;
        case 3:
          return [2 /*return*/];
      }
    });
  });
};

/***/ }),

/***/ "./dist/server-unpacked/api/TrackEvent.js":
/*!************************************************!*\
  !*** ./dist/server-unpacked/api/TrackEvent.js ***!
  \************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.TrackApi = void 0;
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
var ApiEnum_1 = __webpack_require__(/*! ../enums/ApiEnum */ "./dist/server-unpacked/enums/ApiEnum.js");
var FunctionUtil_1 = __webpack_require__(/*! ../utils/FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
var NetworkUtil_1 = __webpack_require__(/*! ../utils/NetworkUtil */ "./dist/server-unpacked/utils/NetworkUtil.js");
var RetiredFlagUtil_1 = __webpack_require__(/*! ../utils/RetiredFlagUtil */ "./dist/server-unpacked/utils/RetiredFlagUtil.js");
var TrackApi = /** @class */function () {
  function TrackApi() {}
  /**
   * Implementation of the track method to handle event tracking.
   * Checks if the event exists, creates an impression, and executes hooks.
   */
  TrackApi.prototype.track = function (serviceContainer, eventName, context, eventProperties) {
    return __awaiter(this, void 0, void 0, function () {
      var isRetiredEvent, shouldSendToDacdn;
      var _a, _b;
      return __generator(this, function (_c) {
        switch (_c.label) {
          case 0:
            if (!((0, FunctionUtil_1.doesEventBelongToAnyFeature)(eventName, serviceContainer.getSettings()) || (0, FunctionUtil_1.doesEventBelongToAnyHoldout)(eventName, serviceContainer.getSettings()))) return [3 /*break*/, 4];
            if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 2];
            return [4 /*yield*/, createImpressionForTrack(serviceContainer, eventName, context, eventProperties)];
          case 1:
            _c.sent();
            return [3 /*break*/, 3];
          case 2:
            createImpressionForTrack(serviceContainer, eventName, context, eventProperties);
            _c.label = 3;
          case 3:
            // Set and execute integration callback for the track event
            serviceContainer.getHooksService().set({
              eventName: eventName,
              api: ApiEnum_1.ApiEnum.TRACK_EVENT
            });
            serviceContainer.getHooksService().execute(serviceContainer.getHooksService().get());
            return [2 /*return*/, (_a = {}, _a[eventName] = true, _a)];
          case 4:
            isRetiredEvent = (0, RetiredFlagUtil_1.isEventFromRetiredFlag)(eventName, serviceContainer.getSettings());
            shouldSendToDacdn = !isRetiredEvent;
            // Log an error if the event does not exist
            serviceContainer.getLogManager().errorLog('EVENT_NOT_FOUND', {
              eventName: eventName
            }, {
              an: ApiEnum_1.ApiEnum.TRACK_EVENT,
              uuid: context.getUuid(),
              sId: context.getSessionId()
            }, shouldSendToDacdn);
            return [2 /*return*/, (_b = {}, _b[eventName] = false, _b)];
        }
      });
    });
  };
  return TrackApi;
}();
exports.TrackApi = TrackApi;
/**
 * Creates an impression for a track event and sends it via a POST API request.
 * @param serviceContainer Service container.
 * @param eventName Name of the event to track.
 * @param user User details.
 * @param eventProperties Properties associated with the event.
 */
var createImpressionForTrack = function (serviceContainer, eventName, context, eventProperties) {
  return __awaiter(void 0, void 0, void 0, function () {
    var isSettingsDevModeEnabled, isUserDevModeEnabled, properties, payload;
    var _a, _b, _c, _d;
    return __generator(this, function (_e) {
      switch (_e.label) {
        case 0:
          isSettingsDevModeEnabled = ((_c = (_b = (_a = serviceContainer === null || serviceContainer === void 0 ? void 0 : serviceContainer.getSettings) === null || _a === void 0 ? void 0 : _a.call(serviceContainer)) === null || _b === void 0 ? void 0 : _b.getDevMode) === null || _c === void 0 ? void 0 : _c.call(_b)) === true;
          isUserDevModeEnabled = ((_d = context === null || context === void 0 ? void 0 : context.getIsDevMode) === null || _d === void 0 ? void 0 : _d.call(context)) === true;
          if (isSettingsDevModeEnabled && isUserDevModeEnabled) {
            return [2 /*return*/];
          }
          properties = (0, NetworkUtil_1.getEventsBaseProperties)(serviceContainer.getSettingsService(), eventName, encodeURIComponent(context.getUserAgent()), context.getIpAddress());
          payload = (0, NetworkUtil_1.getTrackGoalPayloadData)(serviceContainer, eventName, eventProperties, context);
          if (!serviceContainer.getBatchEventsQueue()) return [3 /*break*/, 1];
          serviceContainer.getBatchEventsQueue().enqueue(payload);
          return [3 /*break*/, 3];
        case 1:
          // Send the constructed payload via POST request
          return [4 /*yield*/, (0, NetworkUtil_1.sendPostApiRequest)(serviceContainer, properties, payload, context.getId(), eventProperties)];
        case 2:
          // Send the constructed payload via POST request
          _e.sent();
          _e.label = 3;
        case 3:
          return [2 /*return*/];
      }
    });
  });
};

/***/ }),

/***/ "./dist/server-unpacked/constants/SampledDebugErrorTemplateKeys.js":
/*!*************************************************************************!*\
  !*** ./dist/server-unpacked/constants/SampledDebugErrorTemplateKeys.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SAMPLED_DEBUG_ERROR_TEMPLATE_KEYS = void 0;
/**
 * Error log template keys (`msg_t`) that should be subject to debug-event sampling.
 *
 * Keys not listed here are treated as `ALWAYS_SEND` and bypass sampling checks.
 * Update this list when product defines additional errors to sample.
 *
 * Current set targets high-volume missing resource errors (event/feature not found).
 * Init/validation and network/settings errors are intentionally excluded and always send.
 */
exports.SAMPLED_DEBUG_ERROR_TEMPLATE_KEYS = new Set(['EVENT_NOT_FOUND', 'FEATURE_NOT_FOUND', 'FEATURE_NOT_FOUND_WITH_ID']);

/***/ }),

/***/ "./dist/server-unpacked/constants/SdkControlWireKeys.js":
/*!**************************************************************!*\
  !*** ./dist/server-unpacked/constants/SdkControlWireKeys.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SdkControlWireKeys = void 0;
/**
 * Wire-level JSON keys for panic / forced-settings-refresh timestamps.
 *
 * **Settings:** only **`sdkMetaInfo.panic`** and **`sdkMetaInfo.refresh`** are read.
 * **DaCDN** collect/batch bodies use **`panicMode`** and **`forceRefresh`**.
 */
exports.SdkControlWireKeys = {
  SETTINGS_SDK_META_PANIC_TIMESTAMP: 'panic',
  SETTINGS_SDK_META_REFRESH_TIMESTAMP: 'refresh',
  PANIC_MODE_TIMESTAMP: 'panicMode',
  FORCE_REFRESH_TIMESTAMP: 'forceRefresh'
};

/***/ }),

/***/ "./dist/server-unpacked/constants/Url.js":
/*!***********************************************!*\
  !*** ./dist/server-unpacked/constants/Url.js ***!
  \***********************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.HTTPS_PROTOCOL = exports.HTTP_PROTOCOL = exports.SEED_URL = exports.HTTPS = exports.HTTP = void 0;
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
exports.HTTP = 'http';
exports.HTTPS = 'https';
exports.SEED_URL = 'https://vwo.com';
exports.HTTP_PROTOCOL = "".concat(exports.HTTP, "://");
exports.HTTPS_PROTOCOL = "".concat(exports.HTTPS);

/***/ }),

/***/ "./dist/server-unpacked/constants/index.js":
/*!*************************************************!*\
  !*** ./dist/server-unpacked/constants/index.js ***!
  \*************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __importDefault = this && this.__importDefault || function (mod) {
  return mod && mod.__esModule ? mod : {
    "default": mod
  };
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SAMPLED_DEBUG_ERROR_TEMPLATE_KEYS = exports.Constants = void 0;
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
var PlatformEnum_1 = __webpack_require__(/*! ../enums/PlatformEnum */ "./dist/server-unpacked/enums/PlatformEnum.js");
var Url_1 = __webpack_require__(/*! ./Url */ "./dist/server-unpacked/constants/Url.js");
var VERSION_1 = __importDefault(__webpack_require__(/*! ../../VERSION */ "./dist/VERSION.js"));
var SDK_VERSION = VERSION_1.default.version;
// __SDK_BRAND__ is injected by webpack DefinePlugin at build time ('vwo' or 'wingify').
// Falls back to 'vwo' in non-webpack environments (e.g., tests, ts-node).
var _brand =  true ? "wingify" : 0;
var _isWingify = _brand === 'wingify';
var packageFile;
var platform;
// Reading package.json will bundle the whole file that's why preventing it by reading VERSION
if (typeof process === 'undefined') {
  packageFile = {
    name: _isWingify ? 'wingify-fme-javascript-sdk' : 'vwo-fme-javascript-sdk',
    version: SDK_VERSION
  };
  platform = PlatformEnum_1.PlatformEnum.CLIENT;
} else {
  packageFile = {
    name: _isWingify ? 'wingify-fme-node-sdk' : 'vwo-fme-node-sdk',
    version: SDK_VERSION
  };
  platform = PlatformEnum_1.PlatformEnum.SERVER;
}
exports.Constants = {
  SDK_NAME: packageFile.name,
  SDK_VERSION: packageFile.version,
  PLATFORM: platform,
  MAX_TRAFFIC_PERCENT: 100,
  MAX_TRAFFIC_VALUE: 10000,
  STATUS_RUNNING: 'RUNNING',
  SEED_VALUE: 1,
  MAX_EVENTS_PER_REQUEST: 5000,
  DEFAULT_REQUEST_TIME_INTERVAL: 3,
  DEFAULT_EVENTS_PER_REQUEST: 100,
  SEED_URL: Url_1.SEED_URL,
  HTTP_PROTOCOL: Url_1.HTTP_PROTOCOL,
  HTTPS_PROTOCOL: Url_1.HTTPS_PROTOCOL,
  SETTINGS: 'settings',
  SETTINGS_EXPIRY: 10000000,
  SETTINGS_TIMEOUT: 50000,
  EVENTS_CALL_TIMEOUT: 10000,
  // 10 seconds
  SETTINGS_TTL: 7200000,
  // 2 HOURS
  ALWAYS_USE_CACHED_SETTINGS: false,
  MIN_TTL_MS: 60000,
  // 1 MINUTE
  HOST_NAME: _isWingify ? 'edge.wingify.net' : 'dev.visualwebsiteoptimizer.com',
  COLLECTION_HOST_NAME: _isWingify ? 'collect.wingify.net' : 'dev.visualwebsiteoptimizer.com',
  SETTINGS_ENDPOINT: '/server-side/v2-settings',
  WEBHOOK_SETTINGS_ENDPOINT: '/server-side/v2-pull',
  LOCATION_ENDPOINT: '/getLocation',
  FS_ENVIRONMENT_KEY: 'vwo_fs_environment',
  RANDOM_ALGO: 1,
  API_VERSION: '1',
  META_MEG_KEY: '_vwo_meta_meg_',
  DEFAULT_RETRY_CONFIG: {
    shouldRetry: true,
    initialDelay: 2,
    maxRetries: 3,
    backoffMultiplier: 2
  },
  // Same localStorage key for VWO and Wingify packages (backward compatible with existing apps).
  DEFAULT_SETTINGS_STORAGE_KEY: 'vwo_fme_settings',
  POLLING_INTERVAL: 600000,
  PRODUCT_NAME: 'fme',
  BRAND_DISPLAY_NAME: _isWingify ? 'Wingify' : 'VWO',
  LOG_PREFIX: _isWingify ? 'Wingify-SDK' : 'VWO-SDK',
  LOGGER_NAME: _isWingify ? 'Wingify Logger' : 'VWO Logger',
  SETTINGS_MANAGER_NAME: _isWingify ? 'Wingify Settings Manager' : 'VWO Settings Manager',
  NETWORK_LAYER_NAME: _isWingify ? 'Wingify Network Layer' : 'VWO Network Layer',
  LOCAL_STORAGE_NAME: _isWingify ? 'Wingify Local Storage' : 'VWO Local Storage',
  SESSION_STORAGE_NAME: _isWingify ? 'Wingify Session Storage' : 'VWO Session Storage',
  SETTINGS_FETCH_ERROR: _isWingify ? 'Wingify settings could not be fetched' : 'VWO settings could not be fetched',
  // Debugger constants
  V2_SETTINGS: 'v2-settings',
  POLLING: 'polling',
  BATCH_EVENTS: 'batch-events',
  STORAGE: 'storage',
  FLAG_DECISION_GIVEN: 'FLAG_DECISION_GIVEN',
  NETWORK_CALL_FAILURE_AFTER_MAX_RETRIES: 'NETWORK_CALL_FAILURE_AFTER_MAX_RETRIES',
  NETWORK_CALL_SUCCESS_WITH_RETRIES: 'NETWORK_CALL_SUCCESS_WITH_RETRIES',
  IMPACT_ANALYSIS: 'IMPACT_ANALYSIS',
  // Internal events sampling constants
  INTERNAL_EVENTS_SAMPLING_KEY: 'sampling',
  INTERNAL_EVENTS_ALWAYS_APPLY_SAMPLING_KEY: 'alwaysApplySampling',
  INTERNAL_EVENTS_USAGE_SAMPLING_KEY: 'usage',
  INTERNAL_EVENTS_DEBUG_SAMPLING_KEY: 'debug',
  INTERNAL_EVENTS_DEFAULT_SAMPLING_PERCENT: {
    server: 10,
    client: 1,
    serverless: 1
  },
  INTERNAL_EVENTS_DEFAULT_ALWAYS_APPLY_SAMPLING: false,
  // Holdout constants
  VARIATION_IS_PART_OF_HOLDOUT: 1,
  VARIATION_NOT_PART_OF_HOLDOUT: 2,
  KEY_FORCED_USER_CHECK: 'preSegmentationResult',
  // default https agent configuration constants
  DEFAULT_HTTPS_AGENT: {
    keepAlive: true,
    maxSockets: 100,
    maxFreeSockets: 20,
    timeout: 60000
  },
  // minimun agent configuration constants
  MIN_SOCKETS: 50,
  MIN_FREE_SOCKETS: 10,
  MIN_TIMEOUT: 30000
};
var SampledDebugErrorTemplateKeys_1 = __webpack_require__(/*! ./SampledDebugErrorTemplateKeys */ "./dist/server-unpacked/constants/SampledDebugErrorTemplateKeys.js");
Object.defineProperty(exports, "SAMPLED_DEBUG_ERROR_TEMPLATE_KEYS", ({
  enumerable: true,
  get: function () {
    return SampledDebugErrorTemplateKeys_1.SAMPLED_DEBUG_ERROR_TEMPLATE_KEYS;
  }
}));

/***/ }),

/***/ "./dist/server-unpacked/decorators/StorageDecorator.js":
/*!*************************************************************!*\
  !*** ./dist/server-unpacked/decorators/StorageDecorator.js ***!
  \*************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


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
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.StorageDecorator = void 0;
var StorageEnum_1 = __webpack_require__(/*! ../enums/StorageEnum */ "./dist/server-unpacked/enums/StorageEnum.js");
var PromiseUtil_1 = __webpack_require__(/*! ../utils/PromiseUtil */ "./dist/server-unpacked/utils/PromiseUtil.js");
var ApiEnum_1 = __webpack_require__(/*! ../enums/ApiEnum */ "./dist/server-unpacked/enums/ApiEnum.js");
var StorageDecorator = /** @class */function () {
  function StorageDecorator() {}
  /**
   * Asynchronously retrieves a feature from storage based on the feature key and user.
   * @param featureKey The key of the feature to retrieve.
   * @param user The user object.
   * @param storageService The storage service instance.
   * @returns A promise that resolves to the retrieved feature or relevant status.
   */
  StorageDecorator.prototype.getFeatureFromStorage = function (featureKey, context, storageService, serviceContainer) {
    return __awaiter(this, void 0, void 0, function () {
      var deferredObject;
      return __generator(this, function (_a) {
        deferredObject = new PromiseUtil_1.Deferred();
        storageService.getDataInStorage(featureKey, context, serviceContainer).then(function (campaignMap) {
          switch (campaignMap) {
            case StorageEnum_1.StorageEnum.STORAGE_UNDEFINED:
              deferredObject.resolve(null); // No storage defined
              break;
            case StorageEnum_1.StorageEnum.NO_DATA_FOUND:
              deferredObject.resolve(null); // No data found in storage
              break;
            case StorageEnum_1.StorageEnum.INCORRECT_DATA:
              deferredObject.resolve(StorageEnum_1.StorageEnum.INCORRECT_DATA); // Incorrect data found
              break;
            case StorageEnum_1.StorageEnum.CAMPAIGN_PAUSED:
              deferredObject.resolve(null); // Campaign is paused
              break;
            case StorageEnum_1.StorageEnum.VARIATION_NOT_FOUND:
              deferredObject.resolve(StorageEnum_1.StorageEnum.VARIATION_NOT_FOUND); // No variation found
              break;
            case StorageEnum_1.StorageEnum.WHITELISTED_VARIATION:
              deferredObject.resolve(null); // Whitelisted variation, handle accordingly
              break;
            default:
              deferredObject.resolve(campaignMap);
            // Valid data found, resolve with it
          }
        });
        return [2 /*return*/, deferredObject.promise];
      });
    });
  };
  /**
   * Sets data in storage based on the provided data object.
   * @param data The data to be stored, including feature key and user details.
   * @param storageService The storage service instance.
   * @returns A promise that resolves when the data is successfully stored.
   */
  StorageDecorator.prototype.setDataInStorage = function (data, storageService, serviceContainer) {
    var deferredObject = new PromiseUtil_1.Deferred();
    var featureKey = data.featureKey,
      featureId = data.featureId,
      context = data.context,
      rolloutId = data.rolloutId,
      rolloutKey = data.rolloutKey,
      rolloutVariationId = data.rolloutVariationId,
      experimentId = data.experimentId,
      experimentKey = data.experimentKey,
      experimentVariationId = data.experimentVariationId,
      isInHoldoutId = data.isInHoldoutId,
      notInHoldoutId = data.notInHoldoutId;
    if (!featureKey) {
      serviceContainer.getLogManager().errorLog('ERROR_STORING_DATA_IN_STORAGE', {
        key: 'featureKey'
      }, {
        an: ApiEnum_1.ApiEnum.GET_FLAG,
        uuid: context.getUuid(),
        sId: context.getSessionId()
      });
      deferredObject.reject(); // Reject promise if feature key is invalid
      return;
    }
    if (!context.id) {
      serviceContainer.getLogManager().errorLog('ERROR_STORING_DATA_IN_STORAGE', {
        key: 'Context or Context.id'
      }, {
        an: ApiEnum_1.ApiEnum.GET_FLAG,
        uuid: context.getUuid(),
        sId: context.getSessionId()
      });
      deferredObject.reject(); // Reject promise if user ID is invalid
      return;
    }
    if (rolloutKey && !experimentKey && !rolloutVariationId) {
      serviceContainer.getLogManager().errorLog('ERROR_STORING_DATA_IN_STORAGE', {
        key: 'Variation:(rolloutKey, experimentKey or rolloutVariationId)'
      }, {
        an: ApiEnum_1.ApiEnum.GET_FLAG,
        uuid: context.getUuid(),
        sId: context.getSessionId()
      });
      deferredObject.reject(); // Reject promise if rollout variation is invalid
      return;
    }
    if (experimentKey && !experimentVariationId) {
      serviceContainer.getLogManager().errorLog('ERROR_STORING_DATA_IN_STORAGE', {
        key: 'Variation:(experimentKey or rolloutVariationId)'
      }, {
        an: ApiEnum_1.ApiEnum.GET_FLAG,
        uuid: context.getUuid(),
        sId: context.getSessionId()
      });
      deferredObject.reject(); // Reject promise if experiment variation is invalid
      return;
    }
    storageService.setDataInStorage({
      featureKey: featureKey,
      featureId: featureId,
      userId: context.id,
      rolloutId: rolloutId,
      rolloutKey: rolloutKey,
      rolloutVariationId: rolloutVariationId,
      experimentId: experimentId,
      experimentKey: experimentKey,
      experimentVariationId: experimentVariationId,
      isInHoldoutId: isInHoldoutId,
      notInHoldoutId: notInHoldoutId
    }, serviceContainer);
    deferredObject.resolve(); // Resolve promise when data is successfully set
    return deferredObject.promise;
  };
  return StorageDecorator;
}();
exports.StorageDecorator = StorageDecorator;

/***/ }),

/***/ "./dist/server-unpacked/enums/ApiEnum.js":
/*!***********************************************!*\
  !*** ./dist/server-unpacked/enums/ApiEnum.js ***!
  \***********************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.ApiEnum = void 0;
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
var ApiEnum;
(function (ApiEnum) {
  ApiEnum["INIT"] = "init";
  ApiEnum["ON_INIT"] = "onInit";
  ApiEnum["GET_FLAG"] = "getFlag";
  ApiEnum["GET_FLAGS"] = "getFlags";
  ApiEnum["FETCH_FLAGS"] = "fetchFlags";
  ApiEnum["TRACK_EVENT"] = "trackEvent";
  ApiEnum["SET_ATTRIBUTE"] = "setAttribute";
  ApiEnum["FLUSH_EVENTS"] = "flushEvents";
  ApiEnum["UPDATE_SETTINGS"] = "updateSettings";
  ApiEnum["SET_ALIAS"] = "setAlias";
  ApiEnum["SHUTDOWN"] = "shutdown";
  // Debug metadata only when logging storage cleanup after consent withdrawal on user APIs.
  ApiEnum["SET_HAS_CONSENTED"] = "setHasConsented";
})(ApiEnum || (exports.ApiEnum = ApiEnum = {}));

/***/ }),

/***/ "./dist/server-unpacked/enums/CampaignTypeEnum.js":
/*!********************************************************!*\
  !*** ./dist/server-unpacked/enums/CampaignTypeEnum.js ***!
  \********************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.CampaignTypeEnum = void 0;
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
var CampaignTypeEnum;
(function (CampaignTypeEnum) {
  CampaignTypeEnum["ROLLOUT"] = "FLAG_ROLLOUT";
  CampaignTypeEnum["AB"] = "FLAG_TESTING";
  CampaignTypeEnum["PERSONALIZE"] = "FLAG_PERSONALIZE";
})(CampaignTypeEnum || (exports.CampaignTypeEnum = CampaignTypeEnum = {}));

/***/ }),

/***/ "./dist/server-unpacked/enums/DebuggerCategoryEnum.js":
/*!************************************************************!*\
  !*** ./dist/server-unpacked/enums/DebuggerCategoryEnum.js ***!
  \************************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.DebuggerCategoryEnum = void 0;
var DebuggerCategoryEnum;
(function (DebuggerCategoryEnum) {
  DebuggerCategoryEnum["NETWORK"] = "network";
  DebuggerCategoryEnum["DECISION"] = "decision";
  DebuggerCategoryEnum["INITIALIZATION"] = "initialization";
  DebuggerCategoryEnum["RETRY"] = "retry";
  DebuggerCategoryEnum["ERROR"] = "error";
})(DebuggerCategoryEnum || (exports.DebuggerCategoryEnum = DebuggerCategoryEnum = {}));

/***/ }),

/***/ "./dist/server-unpacked/enums/EventEnum.js":
/*!*************************************************!*\
  !*** ./dist/server-unpacked/enums/EventEnum.js ***!
  \*************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.EventEnum = void 0;
var EventEnum;
(function (EventEnum) {
  EventEnum["VARIATION_SHOWN"] = "vwo_variationShown";
  /** Minimal collect used during panic to receive DaCDN control headers in the response body. */
  EventEnum["COLLECT_CONTROL_PING"] = "vwo_collectControlPing";
  EventEnum["SYNC_VISITOR_PROP"] = "vwo_syncVisitorProp";
  EventEnum["LOG_EVENT"] = "vwo_log";
  EventEnum["INIT_CALLED"] = "vwo_fmeSdkInit";
  EventEnum["USAGE_STATS"] = "vwo_sdkUsageStats";
  EventEnum["HOLDOUT"] = "vwo_holdout";
  EventEnum["DEBUGGER_EVENT"] = "vwo_sdkDebug";
  EventEnum["USER_EVALUATED"] = "vwo_feTrackUsage";
})(EventEnum || (exports.EventEnum = EventEnum = {}));

/***/ }),

/***/ "./dist/server-unpacked/enums/HeadersEnum.js":
/*!***************************************************!*\
  !*** ./dist/server-unpacked/enums/HeadersEnum.js ***!
  \***************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.HeadersEnum = void 0;
var HeadersEnum;
(function (HeadersEnum) {
  HeadersEnum["USER_AGENT"] = "X-Device-User-Agent";
  HeadersEnum["IP"] = "VWO-X-Forwarded-For";
})(HeadersEnum || (exports.HeadersEnum = HeadersEnum = {}));

/***/ }),

/***/ "./dist/server-unpacked/enums/HttpMethodEnum.js":
/*!******************************************************!*\
  !*** ./dist/server-unpacked/enums/HttpMethodEnum.js ***!
  \******************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.HttpMethodEnum = void 0;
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
var HttpMethodEnum;
(function (HttpMethodEnum) {
  HttpMethodEnum["GET"] = "GET";
  HttpMethodEnum["POST"] = "POST";
})(HttpMethodEnum || (exports.HttpMethodEnum = HttpMethodEnum = {}));

/***/ }),

/***/ "./dist/server-unpacked/enums/HttpStatusCodeEnum.js":
/*!**********************************************************!*\
  !*** ./dist/server-unpacked/enums/HttpStatusCodeEnum.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.HttpStatusCodeEnum = void 0;
/** Common HTTP response status codes used by the network layer. */
var HttpStatusCodeEnum;
(function (HttpStatusCodeEnum) {
  HttpStatusCodeEnum[HttpStatusCodeEnum["OK"] = 200] = "OK";
  HttpStatusCodeEnum[HttpStatusCodeEnum["MULTIPLE_CHOICES"] = 300] = "MULTIPLE_CHOICES";
  HttpStatusCodeEnum[HttpStatusCodeEnum["BAD_REQUEST"] = 400] = "BAD_REQUEST";
})(HttpStatusCodeEnum || (exports.HttpStatusCodeEnum = HttpStatusCodeEnum = {}));

/***/ }),

/***/ "./dist/server-unpacked/enums/NetworkTransportModeEnum.js":
/*!****************************************************************!*\
  !*** ./dist/server-unpacked/enums/NetworkTransportModeEnum.js ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.NetworkTransportModeEnum = void 0;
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
var NetworkTransportModeEnum;
(function (NetworkTransportModeEnum) {
  NetworkTransportModeEnum["SEND_BEACON"] = "sendBeacon";
  NetworkTransportModeEnum["XHR"] = "xhr";
})(NetworkTransportModeEnum || (exports.NetworkTransportModeEnum = NetworkTransportModeEnum = {}));

/***/ }),

/***/ "./dist/server-unpacked/enums/PlatformEnum.js":
/*!****************************************************!*\
  !*** ./dist/server-unpacked/enums/PlatformEnum.js ***!
  \****************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.PlatformEnum = void 0;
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
var PlatformEnum;
(function (PlatformEnum) {
  PlatformEnum["CLIENT"] = "client";
  PlatformEnum["SERVER"] = "server";
})(PlatformEnum || (exports.PlatformEnum = PlatformEnum = {}));

/***/ }),

/***/ "./dist/server-unpacked/enums/StatusEnum.js":
/*!**************************************************!*\
  !*** ./dist/server-unpacked/enums/StatusEnum.js ***!
  \**************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.StatusEnum = void 0;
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
var StatusEnum;
(function (StatusEnum) {
  StatusEnum["PASSED"] = "passed";
  StatusEnum["FAILED"] = "failed";
})(StatusEnum || (exports.StatusEnum = StatusEnum = {}));

/***/ }),

/***/ "./dist/server-unpacked/enums/StorageEnum.js":
/*!***************************************************!*\
  !*** ./dist/server-unpacked/enums/StorageEnum.js ***!
  \***************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.StorageEnum = void 0;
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
var StorageEnum;
(function (StorageEnum) {
  StorageEnum[StorageEnum["STORAGE_UNDEFINED"] = 0] = "STORAGE_UNDEFINED";
  StorageEnum[StorageEnum["INCORRECT_DATA"] = 1] = "INCORRECT_DATA";
  StorageEnum[StorageEnum["NO_DATA_FOUND"] = 2] = "NO_DATA_FOUND";
  StorageEnum[StorageEnum["CAMPAIGN_PAUSED"] = 3] = "CAMPAIGN_PAUSED";
  StorageEnum[StorageEnum["VARIATION_NOT_FOUND"] = 4] = "VARIATION_NOT_FOUND";
  StorageEnum[StorageEnum["WHITELISTED_VARIATION"] = 5] = "WHITELISTED_VARIATION";
})(StorageEnum || (exports.StorageEnum = StorageEnum = {}));

/***/ }),

/***/ "./dist/server-unpacked/enums/UrlEnum.js":
/*!***********************************************!*\
  !*** ./dist/server-unpacked/enums/UrlEnum.js ***!
  \***********************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.UrlEnum = void 0;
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
var UrlEnum;
(function (UrlEnum) {
  UrlEnum["EVENTS"] = "/events/t";
  UrlEnum["ATTRIBUTE_CHECK"] = "/check-attribute";
  UrlEnum["GET_USER_DATA"] = "/get-user-details";
  UrlEnum["BATCH_EVENTS"] = "/server-side/batch-events-v2";
  UrlEnum["SET_ALIAS"] = "/user-alias/setUserAlias";
  UrlEnum["GET_ALIAS"] = "/user-alias/getAliasUserId";
})(UrlEnum || (exports.UrlEnum = UrlEnum = {}));

/***/ }),

/***/ "./dist/server-unpacked/enums/log-messages/index.js":
/*!**********************************************************!*\
  !*** ./dist/server-unpacked/enums/log-messages/index.js ***!
  \**********************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __importDefault = this && this.__importDefault || function (mod) {
  return mod && mod.__esModule ? mod : {
    "default": mod
  };
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.ErrorLogMessagesEnum = exports.InfoLogMessagesEnum = exports.DebugLogMessagesEnum = void 0;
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
var wingify_fme_sdk_log_messages_1 = __importDefault(__webpack_require__(/*! wingify-fme-sdk-log-messages */ "wingify-fme-sdk-log-messages"));
var resolvedMessages = wingify_fme_sdk_log_messages_1.default.default || wingify_fme_sdk_log_messages_1.default;
var DebugLogMessagesEnum = resolvedMessages.debugMessages;
exports.DebugLogMessagesEnum = DebugLogMessagesEnum;
var InfoLogMessagesEnum = resolvedMessages.infoMessages;
exports.InfoLogMessagesEnum = InfoLogMessagesEnum;
var ErrorLogMessagesEnum = resolvedMessages.errorMessagesV2;
exports.ErrorLogMessagesEnum = ErrorLogMessagesEnum;

/***/ }),

/***/ "./dist/server-unpacked/models/campaign/CampaignModel.js":
/*!***************************************************************!*\
  !*** ./dist/server-unpacked/models/campaign/CampaignModel.js ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.CampaignModel = void 0;
var MetricModel_1 = __webpack_require__(/*! ./MetricModel */ "./dist/server-unpacked/models/campaign/MetricModel.js");
var VariableModel_1 = __webpack_require__(/*! ./VariableModel */ "./dist/server-unpacked/models/campaign/VariableModel.js");
var VariationModel_1 = __webpack_require__(/*! ./VariationModel */ "./dist/server-unpacked/models/campaign/VariationModel.js");
var CampaignModel = /** @class */function () {
  function CampaignModel() {
    this.variations = [];
    this.metrics = [];
    this.variables = [];
  }
  CampaignModel.prototype.copy = function (campaignModel) {
    this.metrics = campaignModel.metrics;
    this.variations = campaignModel.variations;
    this.variables = campaignModel.variables;
    this.processCampaignKeys(campaignModel);
  };
  CampaignModel.prototype.modelFromDictionary = function (campaign) {
    this.processCampaignProperties(campaign);
    this.processCampaignKeys(campaign);
    return this;
  };
  CampaignModel.prototype.processCampaignProperties = function (campaign) {
    var _this = this;
    if (campaign.variables) {
      // campaign.var ||
      if (
      // (campaign.var && campaign.var.constructor === {}.constructor) ||
      campaign.variables.constructor === {}.constructor) {
        this.variables = [];
      } else {
        var variableList = campaign.variables; // campaign.var ||
        variableList.forEach(function (variable) {
          _this.variables.push(VariableModel_1.VariableModel.modelFromDictionary(variable));
        });
      }
    }
    if (campaign.variations) {
      // campaign.v ||
      if (
      // (campaign.v && campaign.v.constructor === {}.constructor) ||
      campaign.variations.constructor === {}.constructor) {
        this.variations = [];
      } else {
        var variationList = campaign.variations; // campaign.v ||
        variationList.forEach(function (variation) {
          _this.variations.push(new VariationModel_1.VariationModel().modelFromDictionary(variation));
        });
      }
    }
    if (campaign.metrics) {
      // campaign.m ||
      if (campaign.metrics && campaign.metrics.constructor === {}.constructor) {
        this.metrics = [];
      } else {
        var metricsList = campaign.metrics || [];
        metricsList.forEach(function (metric) {
          _this.metrics.push(new MetricModel_1.MetricModel().modelFromDictionary(metric));
        });
      }
    }
  };
  CampaignModel.prototype.processCampaignKeys = function (campaign) {
    this.id = campaign.id;
    this.percentTraffic = campaign.percentTraffic; // campaign.pT ||
    this.name = campaign.name; // campaign.n ||
    this.variationId = campaign.variationId; // campaign.vId ||
    this.campaignId = campaign.campaignId; // campaign.cId ||
    this.ruleKey = campaign.ruleKey; // campaign.rK ||
    this.isForcedVariationEnabled = campaign.isForcedVariationEnabled; // campaign.iFVE ||
    this.isUserListEnabled = campaign.isUserListEnabled; // campaign.iULE ||
    this.segments = campaign.segments;
    this.key = campaign.key; // campaign.k ||
    // this.priority = campaign.pr || campaign.priority;
    this.type = campaign.type; // campaign.t ||
    this.salt = campaign.salt;
  };
  CampaignModel.prototype.getId = function () {
    return this.id;
  };
  CampaignModel.prototype.getName = function () {
    return this.name;
  };
  CampaignModel.prototype.getSegments = function () {
    return this.segments;
  };
  CampaignModel.prototype.getTraffic = function () {
    return this.percentTraffic;
  };
  CampaignModel.prototype.getType = function () {
    return this.type;
  };
  CampaignModel.prototype.getIsForcedVariationEnabled = function () {
    return this.isForcedVariationEnabled;
  };
  CampaignModel.prototype.getIsUserListEnabled = function () {
    return this.isUserListEnabled;
  };
  CampaignModel.prototype.getKey = function () {
    return this.key;
  };
  CampaignModel.prototype.getMetrics = function () {
    return this.metrics;
  };
  CampaignModel.prototype.getVariations = function () {
    return this.variations;
  };
  CampaignModel.prototype.getVariables = function () {
    return this.variables;
  };
  CampaignModel.prototype.getRuleKey = function () {
    return this.ruleKey;
  };
  CampaignModel.prototype.getSalt = function () {
    return this.salt;
  };
  return CampaignModel;
}();
exports.CampaignModel = CampaignModel;

/***/ }),

/***/ "./dist/server-unpacked/models/campaign/FeatureModel.js":
/*!**************************************************************!*\
  !*** ./dist/server-unpacked/models/campaign/FeatureModel.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.FeatureModel = void 0;
var ImpactCampaignModel_1 = __webpack_require__(/*! ./ImpactCampaignModel */ "./dist/server-unpacked/models/campaign/ImpactCampaignModel.js");
var MetricModel_1 = __webpack_require__(/*! ./MetricModel */ "./dist/server-unpacked/models/campaign/MetricModel.js");
var RuleModel_1 = __webpack_require__(/*! ./RuleModel */ "./dist/server-unpacked/models/campaign/RuleModel.js");
var FeatureModel = /** @class */function () {
  function FeatureModel() {
    this.m = [];
    this.metrics = [];
    this.rules = [];
    this.impactCampaign = null;
    this.isDebuggerEnabled = false;
    this.rulesLinkedCampaign = [];
    this.isGatewayServiceRequired = false;
  }
  FeatureModel.prototype.modelFromDictionary = function (feature) {
    var _this = this;
    var _a, _b, _c;
    this.id = feature.id;
    this.key = feature.key;
    this.name = feature.name;
    this.type = feature.type;
    if (feature === null || feature === void 0 ? void 0 : feature.isDebuggerEnabled) {
      this.isDebuggerEnabled = feature.isDebuggerEnabled;
    }
    if (feature === null || feature === void 0 ? void 0 : feature.isGatewayServiceRequired) {
      this.isGatewayServiceRequired = feature.isGatewayServiceRequired;
    }
    if (feature.impactCampaign) {
      this.impactCampaign = new ImpactCampaignModel_1.ImpactCapmaignModel().modelFromDictionary(feature.impactCampaign);
    }
    if (feature.m && feature.m.constructor === {}.constructor || ((_a = feature.metrics) === null || _a === void 0 ? void 0 : _a.constructor) === {}.constructor) {
      this.metrics = [];
    } else {
      var metricList = feature.m || feature.metrics;
      metricList === null || metricList === void 0 ? void 0 : metricList.forEach(function (metric) {
        _this.metrics.push(new MetricModel_1.MetricModel().modelFromDictionary(metric));
      });
    }
    if (((_b = feature === null || feature === void 0 ? void 0 : feature.rules) === null || _b === void 0 ? void 0 : _b.constructor) === {}.constructor) {
      this.rules = [];
    } else {
      var ruleList = feature.rules;
      ruleList === null || ruleList === void 0 ? void 0 : ruleList.forEach(function (rule) {
        _this.rules.push(new RuleModel_1.RuleModel().modelFromDictionary(rule));
      });
    }
    if ((feature === null || feature === void 0 ? void 0 : feature.rulesLinkedCampaign) && ((_c = feature.rulesLinkedCampaign) === null || _c === void 0 ? void 0 : _c.constructor) !== {}.constructor) {
      var linkedCampaignList = feature.rulesLinkedCampaign;
      this.rulesLinkedCampaign = linkedCampaignList;
    }
    return this;
  };
  FeatureModel.prototype.getName = function () {
    return this.name;
  };
  FeatureModel.prototype.getType = function () {
    return this.type;
  };
  FeatureModel.prototype.getId = function () {
    return this.id;
  };
  FeatureModel.prototype.getKey = function () {
    return this.key;
  };
  FeatureModel.prototype.getRules = function () {
    return this.rules;
  };
  FeatureModel.prototype.getImpactCampaign = function () {
    return this.impactCampaign;
  };
  FeatureModel.prototype.getRulesLinkedCampaign = function () {
    return this.rulesLinkedCampaign;
  };
  FeatureModel.prototype.setRulesLinkedCampaign = function (rulesLinkedCampaign) {
    this.rulesLinkedCampaign = rulesLinkedCampaign;
  };
  FeatureModel.prototype.getMetrics = function () {
    return this.metrics;
  };
  FeatureModel.prototype.getIsGatewayServiceRequired = function () {
    return this.isGatewayServiceRequired;
  };
  FeatureModel.prototype.setIsGatewayServiceRequired = function (isGatewayServiceRequired) {
    this.isGatewayServiceRequired = isGatewayServiceRequired;
  };
  FeatureModel.prototype.getIsDebuggerEnabled = function () {
    return this.isDebuggerEnabled;
  };
  return FeatureModel;
}();
exports.FeatureModel = FeatureModel;

/***/ }),

/***/ "./dist/server-unpacked/models/campaign/HoldoutModel.js":
/*!**************************************************************!*\
  !*** ./dist/server-unpacked/models/campaign/HoldoutModel.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.HoldoutModel = void 0;
var MetricModel_1 = __webpack_require__(/*! ./MetricModel */ "./dist/server-unpacked/models/campaign/MetricModel.js");
var HoldoutModel = /** @class */function () {
  function HoldoutModel() {
    this.segments = {};
    this.featureIds = [];
    this.m = [];
    this.metrics = [];
    this.isGatewayServiceRequired = false;
    this.name = '';
  }
  HoldoutModel.prototype.modelFromDictionary = function (data) {
    var _this = this;
    var _a;
    if (!data) {
      return this;
    }
    this.id = data.id;
    this.segments = data.segments || {};
    this.percentTraffic = data.percentTraffic || 0;
    this.isGlobal = !!data.isGlobal;
    this.featureIds = Array.isArray(data.featureIds) ? data.featureIds : [];
    this.name = data.name || '';
    if (data === null || data === void 0 ? void 0 : data.isGatewayServiceRequired) {
      this.isGatewayServiceRequired = data.isGatewayServiceRequired;
    }
    if (data.m && data.m.constructor === {}.constructor || ((_a = data.metrics) === null || _a === void 0 ? void 0 : _a.constructor) === {}.constructor) {
      this.metrics = [];
    } else {
      var metricList = data.m || data.metrics;
      metricList === null || metricList === void 0 ? void 0 : metricList.forEach(function (metric) {
        _this.metrics.push(new MetricModel_1.MetricModel().modelFromDictionary(metric));
      });
    }
    return this;
  };
  HoldoutModel.prototype.getId = function () {
    return this.id;
  };
  HoldoutModel.prototype.getSegments = function () {
    return this.segments || {};
  };
  HoldoutModel.prototype.getPercentTraffic = function () {
    return this.percentTraffic;
  };
  HoldoutModel.prototype.getIsGlobal = function () {
    return this.isGlobal;
  };
  HoldoutModel.prototype.getFeatureIds = function () {
    return this.featureIds;
  };
  HoldoutModel.prototype.getMetrics = function () {
    return this.metrics;
  };
  HoldoutModel.prototype.getIsGatewayServiceRequired = function () {
    return this.isGatewayServiceRequired;
  };
  HoldoutModel.prototype.setIsGatewayServiceRequired = function (isGatewayServiceRequired) {
    this.isGatewayServiceRequired = isGatewayServiceRequired;
  };
  HoldoutModel.prototype.getName = function () {
    return this.name;
  };
  HoldoutModel.prototype.setName = function (name) {
    this.name = name;
  };
  return HoldoutModel;
}();
exports.HoldoutModel = HoldoutModel;

/***/ }),

/***/ "./dist/server-unpacked/models/campaign/ImpactCampaignModel.js":
/*!*********************************************************************!*\
  !*** ./dist/server-unpacked/models/campaign/ImpactCampaignModel.js ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.ImpactCapmaignModel = void 0;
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
var ImpactCapmaignModel = /** @class */function () {
  function ImpactCapmaignModel() {}
  ImpactCapmaignModel.prototype.modelFromDictionary = function (impactCampaign) {
    this.type = impactCampaign.type;
    this.campaignId = impactCampaign.campaignId;
    return this;
  };
  ImpactCapmaignModel.prototype.getCampaignId = function () {
    return this.campaignId;
  };
  ImpactCapmaignModel.prototype.getType = function () {
    return this.type;
  };
  return ImpactCapmaignModel;
}();
exports.ImpactCapmaignModel = ImpactCapmaignModel;

/***/ }),

/***/ "./dist/server-unpacked/models/campaign/MetricModel.js":
/*!*************************************************************!*\
  !*** ./dist/server-unpacked/models/campaign/MetricModel.js ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.MetricModel = void 0;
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
var MetricModel = /** @class */function () {
  function MetricModel() {}
  MetricModel.prototype.modelFromDictionary = function (metric) {
    this.identifier = metric.identifier || metric.key;
    this.id = metric.i || metric.id;
    this.type = metric.t || metric.type;
    return this;
  };
  MetricModel.prototype.getId = function () {
    return this.id;
  };
  MetricModel.prototype.getIdentifier = function () {
    return this.identifier;
  };
  MetricModel.prototype.getType = function () {
    return this.type;
  };
  return MetricModel;
}();
exports.MetricModel = MetricModel;

/***/ }),

/***/ "./dist/server-unpacked/models/campaign/RuleModel.js":
/*!***********************************************************!*\
  !*** ./dist/server-unpacked/models/campaign/RuleModel.js ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.RuleModel = void 0;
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
var RuleModel = /** @class */function () {
  function RuleModel() {}
  RuleModel.prototype.modelFromDictionary = function (rule) {
    this.type = rule.type;
    this.status = rule.status;
    this.variationId = rule.variationId;
    this.campaignId = rule.campaignId;
    this.ruleKey = rule.ruleKey;
    return this;
  };
  RuleModel.prototype.getCampaignId = function () {
    return this.campaignId;
  };
  RuleModel.prototype.getVariationId = function () {
    return this.variationId;
  };
  RuleModel.prototype.getStatus = function () {
    return this.status;
  };
  RuleModel.prototype.getType = function () {
    return this.type;
  };
  RuleModel.prototype.getRuleKey = function () {
    return this.ruleKey;
  };
  return RuleModel;
}();
exports.RuleModel = RuleModel;

/***/ }),

/***/ "./dist/server-unpacked/models/campaign/VariableModel.js":
/*!***************************************************************!*\
  !*** ./dist/server-unpacked/models/campaign/VariableModel.js ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.VariableModel = void 0;
var VariableModel = /** @class */function () {
  function VariableModel(id, type, key, value) {
    this.value = value;
    this.type = type;
    this.key = key;
    this.id = id;
  }
  VariableModel.modelFromDictionary = function (variable) {
    var _a, _b, _c;
    return new VariableModel((_a = variable.i) !== null && _a !== void 0 ? _a : variable.id, variable.type, (_b = variable.k) !== null && _b !== void 0 ? _b : variable.key, (_c = variable.val) !== null && _c !== void 0 ? _c : variable.value);
  };
  VariableModel.prototype.setValue = function (value) {
    this.value = value;
  };
  VariableModel.prototype.setKey = function (key) {
    this.key = key;
  };
  VariableModel.prototype.setType = function (type) {
    this.type = type;
  };
  VariableModel.prototype.getId = function () {
    return this.id;
  };
  VariableModel.prototype.getValue = function () {
    return this.value;
  };
  VariableModel.prototype.getType = function () {
    return this.type;
  };
  VariableModel.prototype.getKey = function () {
    return this.key;
  };
  return VariableModel;
}();
exports.VariableModel = VariableModel;

/***/ }),

/***/ "./dist/server-unpacked/models/campaign/VariationModel.js":
/*!****************************************************************!*\
  !*** ./dist/server-unpacked/models/campaign/VariationModel.js ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.VariationModel = void 0;
var VariableModel_1 = __webpack_require__(/*! ./VariableModel */ "./dist/server-unpacked/models/campaign/VariableModel.js");
var VariationModel = /** @class */function () {
  function VariationModel() {
    this.variables = [];
    this.variations = [];
  }
  VariationModel.prototype.modelFromDictionary = function (variation) {
    var _this = this;
    this.id = variation.i || variation.id;
    this.key = variation.n || variation.key || variation.name;
    this.weight = variation.w || variation.weight;
    this.ruleKey = variation.ruleKey;
    this.salt = variation.salt;
    this.type = variation.type;
    this.setStartRange(variation.startRangeVariation);
    this.setEndRange(variation.endRangeVariation);
    if (variation.seg || variation.segments) {
      this.segments = variation.seg || variation.segments;
    }
    if (variation.whitelistedSegments) {
      this.whitelistedSegments = variation.whitelistedSegments;
    }
    if (variation.variables) {
      if (variation.variables.constructor === {}.constructor) {
        this.variables = [];
      } else {
        var variableList = variation.variables;
        variableList.forEach(function (variable) {
          _this.variables.push(VariableModel_1.VariableModel.modelFromDictionary(variable));
        });
      }
    }
    if (variation.variations) {
      if (variation.variations.constructor === {}.constructor) {
        this.variations = [];
      } else {
        var variationList = variation.variations;
        variationList.forEach(function (variation) {
          _this.variations.push(new VariationModel().modelFromDictionary(variation));
        });
      }
    }
    return this;
  };
  VariationModel.prototype.setStartRange = function (startRange) {
    this.startRangeVariation = startRange;
  };
  VariationModel.prototype.setEndRange = function (endRange) {
    this.endRangeVariation = endRange;
  };
  VariationModel.prototype.setWeight = function (weight) {
    this.weight = weight;
  };
  VariationModel.prototype.getId = function () {
    return this.id;
  };
  VariationModel.prototype.getKey = function () {
    return this.key;
  };
  VariationModel.prototype.getRuleKey = function () {
    return this.ruleKey;
  };
  VariationModel.prototype.getWeight = function () {
    return this.weight;
  };
  VariationModel.prototype.getSegments = function () {
    return this.segments;
  };
  // Force In (Rollout + Personalize) and Force Out (Rollout only) user lists from settings.
  VariationModel.prototype.getWhitelistedSegments = function () {
    return this.whitelistedSegments;
  };
  VariationModel.prototype.getStartRangeVariation = function () {
    return this.startRangeVariation;
  };
  VariationModel.prototype.getEndRangeVariation = function () {
    return this.endRangeVariation;
  };
  VariationModel.prototype.getVariables = function () {
    return this.variables;
  };
  VariationModel.prototype.getVariations = function () {
    return this.variations;
  };
  VariationModel.prototype.getType = function () {
    return this.type;
  };
  VariationModel.prototype.getSalt = function () {
    return this.salt;
  };
  return VariationModel;
}();
exports.VariationModel = VariationModel;

/***/ }),

/***/ "./dist/server-unpacked/models/edge/EdgeConfigModel.js":
/*!*************************************************************!*\
  !*** ./dist/server-unpacked/models/edge/EdgeConfigModel.js ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.EdgeConfigModel = void 0;
var constants_1 = __webpack_require__(/*! ../../constants */ "./dist/server-unpacked/constants/index.js");
/**
 * Model for the edge config.
 */
var EdgeConfigModel = /** @class */function () {
  function EdgeConfigModel() {
    this.shouldWaitForTrackingCalls = true;
  }
  /**
   * Models the edge config from a dictionary.
   * @param edgeConfigModel - The edge config dictionary.
   * @returns {this} - The edge config model.
   */
  EdgeConfigModel.prototype.modelFromDictionary = function (edgeConfigModel) {
    if (edgeConfigModel.shouldWaitForTrackingCalls) {
      this.shouldWaitForTrackingCalls = edgeConfigModel.shouldWaitForTrackingCalls;
    }
    if (edgeConfigModel.maxEventsToBatch) {
      this.maxEventsToBatch = edgeConfigModel.maxEventsToBatch;
    } else {
      this.maxEventsToBatch = constants_1.Constants.MAX_EVENTS_PER_REQUEST;
    }
    return this;
  };
  /**
   * Checks if the SDK should wait for a network response.
   * @returns {boolean} - True if the SDK should wait for a network response, false otherwise.
   */
  EdgeConfigModel.prototype.getShouldWaitForTrackingCalls = function () {
    return this.shouldWaitForTrackingCalls;
  };
  /**
   * Gets the maximum number of events to batch.
   * @returns {number} - The maximum number of events to batch.
   */
  EdgeConfigModel.prototype.getMaxEventsToBatch = function () {
    return this.maxEventsToBatch;
  };
  return EdgeConfigModel;
}();
exports.EdgeConfigModel = EdgeConfigModel;

/***/ }),

/***/ "./dist/server-unpacked/models/schemas/SettingsSchemaValidation.js":
/*!*************************************************************************!*\
  !*** ./dist/server-unpacked/models/schemas/SettingsSchemaValidation.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SettingsSchema = void 0;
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
var superstruct_1 = __webpack_require__(/*! superstruct */ "superstruct");
var SettingsSchema = /** @class */function () {
  function SettingsSchema() {
    this.initializeSchemas();
  }
  SettingsSchema.prototype.initializeSchemas = function () {
    this.campaignMetricSchema = (0, superstruct_1.type)({
      id: (0, superstruct_1.union)([(0, superstruct_1.number)(), (0, superstruct_1.string)()]),
      type: (0, superstruct_1.string)(),
      identifier: (0, superstruct_1.string)(),
      mca: (0, superstruct_1.optional)((0, superstruct_1.union)([(0, superstruct_1.number)(), (0, superstruct_1.string)()])),
      hasProps: (0, superstruct_1.optional)((0, superstruct_1.boolean)()),
      revenueProp: (0, superstruct_1.optional)((0, superstruct_1.string)())
    });
    this.variableObjectSchema = (0, superstruct_1.type)({
      id: (0, superstruct_1.union)([(0, superstruct_1.number)(), (0, superstruct_1.string)()]),
      type: (0, superstruct_1.string)(),
      key: (0, superstruct_1.string)(),
      value: (0, superstruct_1.union)([(0, superstruct_1.number)(), (0, superstruct_1.string)(), (0, superstruct_1.boolean)(), (0, superstruct_1.object)()])
    });
    this.campaignVariationSchema = (0, superstruct_1.type)({
      id: (0, superstruct_1.union)([(0, superstruct_1.number)(), (0, superstruct_1.string)()]),
      name: (0, superstruct_1.string)(),
      weight: (0, superstruct_1.union)([(0, superstruct_1.number)(), (0, superstruct_1.string)()]),
      segments: (0, superstruct_1.optional)((0, superstruct_1.object)()),
      whitelistedSegments: (0, superstruct_1.optional)((0, superstruct_1.object)()),
      variables: (0, superstruct_1.optional)((0, superstruct_1.array)(this.variableObjectSchema)),
      startRangeVariation: (0, superstruct_1.optional)((0, superstruct_1.number)()),
      endRangeVariation: (0, superstruct_1.optional)((0, superstruct_1.number)()),
      salt: (0, superstruct_1.optional)((0, superstruct_1.string)())
    });
    this.campaignObjectSchema = (0, superstruct_1.type)({
      id: (0, superstruct_1.union)([(0, superstruct_1.number)(), (0, superstruct_1.string)()]),
      type: (0, superstruct_1.string)(),
      key: (0, superstruct_1.string)(),
      percentTraffic: (0, superstruct_1.optional)((0, superstruct_1.number)()),
      status: (0, superstruct_1.string)(),
      variations: (0, superstruct_1.array)(this.campaignVariationSchema),
      segments: (0, superstruct_1.object)(),
      isForcedVariationEnabled: (0, superstruct_1.optional)((0, superstruct_1.boolean)()),
      isAlwaysCheckSegment: (0, superstruct_1.optional)((0, superstruct_1.boolean)()),
      name: (0, superstruct_1.string)(),
      salt: (0, superstruct_1.optional)((0, superstruct_1.string)())
    });
    this.ruleSchema = (0, superstruct_1.type)({
      type: (0, superstruct_1.string)(),
      ruleKey: (0, superstruct_1.string)(),
      campaignId: (0, superstruct_1.number)(),
      variationId: (0, superstruct_1.optional)((0, superstruct_1.number)())
    });
    this.featureSchema = (0, superstruct_1.type)({
      id: (0, superstruct_1.union)([(0, superstruct_1.number)(), (0, superstruct_1.string)()]),
      key: (0, superstruct_1.string)(),
      status: (0, superstruct_1.string)(),
      name: (0, superstruct_1.string)(),
      type: (0, superstruct_1.string)(),
      metrics: (0, superstruct_1.array)(this.campaignMetricSchema),
      impactCampaign: (0, superstruct_1.optional)((0, superstruct_1.object)()),
      rules: (0, superstruct_1.optional)((0, superstruct_1.array)(this.ruleSchema)),
      variables: (0, superstruct_1.optional)((0, superstruct_1.array)(this.variableObjectSchema))
    });
    this.holdoutSchema = (0, superstruct_1.type)({
      metrics: (0, superstruct_1.array)(this.campaignMetricSchema),
      segments: (0, superstruct_1.object)(),
      featureIds: (0, superstruct_1.array)((0, superstruct_1.number)()),
      isGlobal: (0, superstruct_1.boolean)(),
      name: (0, superstruct_1.string)(),
      id: (0, superstruct_1.union)([(0, superstruct_1.number)(), (0, superstruct_1.string)()]),
      percentTraffic: (0, superstruct_1.number)()
    });
    // holdouts: optional. Backend sends {} when no holdouts; [] or [holdout, ...] when 1+ present.
    // Union: either an array (each item validated by holdoutSchema) or a strict empty object {}.
    var holdoutsSchema = (0, superstruct_1.union)([(0, superstruct_1.array)(this.holdoutSchema), (0, superstruct_1.refine)((0, superstruct_1.object)(), 'EmptyObject', function (v) {
      return Object.keys(v).length === 0;
    })]);
    var runtimeSamplingSchema = (0, superstruct_1.object)({
      server: (0, superstruct_1.optional)((0, superstruct_1.number)()),
      client: (0, superstruct_1.optional)((0, superstruct_1.number)()),
      serverless: (0, superstruct_1.optional)((0, superstruct_1.number)())
    });
    var runtimeAlwaysApplySamplingSchema = (0, superstruct_1.object)({
      server: (0, superstruct_1.optional)((0, superstruct_1.boolean)()),
      client: (0, superstruct_1.optional)((0, superstruct_1.boolean)()),
      serverless: (0, superstruct_1.optional)((0, superstruct_1.boolean)())
    });
    this.settingsSchema = (0, superstruct_1.type)({
      sdkKey: (0, superstruct_1.optional)((0, superstruct_1.string)()),
      version: (0, superstruct_1.union)([(0, superstruct_1.number)(), (0, superstruct_1.string)()]),
      accountId: (0, superstruct_1.union)([(0, superstruct_1.number)(), (0, superstruct_1.string)()]),
      usageStatsAccountId: (0, superstruct_1.optional)((0, superstruct_1.number)()),
      features: (0, superstruct_1.optional)((0, superstruct_1.array)(this.featureSchema)),
      holdouts: (0, superstruct_1.optional)(holdoutsSchema),
      campaigns: (0, superstruct_1.array)(this.campaignObjectSchema),
      groups: (0, superstruct_1.optional)((0, superstruct_1.object)()),
      campaignGroups: (0, superstruct_1.optional)((0, superstruct_1.object)()),
      collectionPrefix: (0, superstruct_1.optional)((0, superstruct_1.string)()),
      retiredFlagKeys: (0, superstruct_1.optional)((0, superstruct_1.object)()),
      sampling: (0, superstruct_1.optional)((0, superstruct_1.object)({
        usage: (0, superstruct_1.optional)(runtimeSamplingSchema),
        debug: (0, superstruct_1.optional)(runtimeSamplingSchema)
      })),
      alwaysApplySampling: (0, superstruct_1.optional)(runtimeAlwaysApplySamplingSchema),
      sdkMetaInfo: (0, superstruct_1.optional)((0, superstruct_1.type)({
        wasInitializedEarlier: (0, superstruct_1.optional)((0, superstruct_1.boolean)()),
        panic: (0, superstruct_1.optional)((0, superstruct_1.union)([(0, superstruct_1.number)(), (0, superstruct_1.string)()])),
        refresh: (0, superstruct_1.optional)((0, superstruct_1.union)([(0, superstruct_1.number)(), (0, superstruct_1.string)()]))
      })),
      pollInterval: (0, superstruct_1.optional)((0, superstruct_1.number)())
    });
  };
  SettingsSchema.prototype.isSettingsValid = function (settings) {
    if (!settings) {
      return false;
    }
    var error = (0, superstruct_1.validate)(settings, this.settingsSchema)[0];
    return !error;
  };
  return SettingsSchema;
}();
exports.SettingsSchema = SettingsSchema;

/***/ }),

/***/ "./dist/server-unpacked/models/settings/SettingsModel.js":
/*!***************************************************************!*\
  !*** ./dist/server-unpacked/models/settings/SettingsModel.js ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SettingsModel = void 0;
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
var CampaignModel_1 = __webpack_require__(/*! ../campaign/CampaignModel */ "./dist/server-unpacked/models/campaign/CampaignModel.js");
var FeatureModel_1 = __webpack_require__(/*! ../campaign/FeatureModel */ "./dist/server-unpacked/models/campaign/FeatureModel.js");
var HoldoutModel_1 = __webpack_require__(/*! ../campaign/HoldoutModel */ "./dist/server-unpacked/models/campaign/HoldoutModel.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var SettingsModel = /** @class */function () {
  function SettingsModel(settings) {
    var _this = this;
    this.f = [];
    this.features = [];
    this.c = [];
    this.campaigns = [];
    this.campaignGroups = {};
    this.cG = {};
    this.groups = {};
    this.g = {};
    this.holdouts = [];
    this.retiredFlagKeys = {};
    this.sdkKey = settings.sK || settings.sdkKey;
    this.accountId = settings.a || settings.accountId;
    this.version = settings.v || settings.version;
    this.collectionPrefix = settings.collectionPrefix;
    this.usageStatsAccountId = settings.usageStatsAccountId;
    // devMode is an optional parameter, so we need to check if it is defined
    if (settings.devMode) {
      this.devMode = settings.devMode;
    }
    if (settings.f && settings.f.constructor !== {}.constructor || settings.features && settings.features.constructor !== {}.constructor) {
      var featureList = settings.f || settings.features;
      featureList.forEach(function (feature) {
        _this.features.push(new FeatureModel_1.FeatureModel().modelFromDictionary(feature));
      });
    }
    if (settings.c && settings.c.constructor !== {}.constructor || settings.campaigns && settings.campaigns.constructor !== {}.constructor) {
      var campaignList = settings.c || settings.campaigns;
      campaignList.forEach(function (campaign) {
        _this.campaigns.push(new CampaignModel_1.CampaignModel().modelFromDictionary(campaign));
      });
    }
    if (settings.cG || settings.campaignGroups) {
      this.campaignGroups = settings.cG || settings.campaignGroups;
    }
    if (settings.g || settings.groups) {
      this.groups = settings.g || settings.groups;
    }
    if (settings.pollInterval) {
      this.pollInterval = settings.pollInterval;
    }
    if (settings.isWebConnectivityEnabled) {
      this.isWebConnectivityEnabled = settings.isWebConnectivityEnabled;
    }
    if (settings.isMAU !== undefined) {
      this.isMAU = settings.isMAU;
    }
    if (Array.isArray(settings.holdouts)) {
      var holdoutsArray = settings.holdouts;
      holdoutsArray.forEach(function (holdout) {
        _this.holdouts.push(new HoldoutModel_1.HoldoutModel().modelFromDictionary(holdout));
      });
    }
    // Initialize retired flags mapping when settings provide an object map (flag key → event names)
    if ((0, DataTypeUtil_1.isObject)(settings.retiredFlagKeys)) {
      this.retiredFlagKeys = settings.retiredFlagKeys;
    }
    return this;
  }
  SettingsModel.prototype.getFeatures = function () {
    return this.features;
  };
  SettingsModel.prototype.getCampaigns = function () {
    return this.campaigns;
  };
  SettingsModel.prototype.getSdkkey = function () {
    return this.sdkKey;
  };
  SettingsModel.prototype.getAccountId = function () {
    return this.accountId;
  };
  SettingsModel.prototype.getVersion = function () {
    return this.version;
  };
  SettingsModel.prototype.getCollectionPrefix = function () {
    return this.collectionPrefix;
  };
  SettingsModel.prototype.getCampaignGroups = function () {
    return this.campaignGroups;
  };
  SettingsModel.prototype.getGroups = function () {
    return this.groups;
  };
  SettingsModel.prototype.setPollInterval = function (value) {
    this.pollInterval = value;
  };
  SettingsModel.prototype.getPollInterval = function () {
    return this.pollInterval;
  };
  SettingsModel.prototype.getUsageStatsAccountId = function () {
    return this.usageStatsAccountId;
  };
  SettingsModel.prototype.getIsWebConnectivityEnabled = function () {
    return this.isWebConnectivityEnabled;
  };
  SettingsModel.prototype.getHoldouts = function () {
    return Array.isArray(this.holdouts) ? this.holdouts : [];
  };
  SettingsModel.prototype.getDevMode = function () {
    return this.devMode === true;
  };
  SettingsModel.prototype.getIsTrackingUsageEnabled = function () {
    return this.isMAU === true;
  };
  /**
   * Gets the retired flags mapping containing flag keys and their associated events.
   * Returns an empty object if no retired flags are configured.
   *
   * @returns {Record<string, Array<string>>} Map of retired flag key to associated event names
   */
  SettingsModel.prototype.getRetiredFlagKeys = function () {
    return (0, DataTypeUtil_1.isObject)(this.retiredFlagKeys) ? this.retiredFlagKeys : {};
  };
  /**
   * Gets all retired flag key names from the retired flags mapping.
   *
   * @returns {Array<string>} Array of retired flag key names
   */
  SettingsModel.prototype.getRetiredFlagKeyNames = function () {
    var retiredFlagKeysMapping = this.getRetiredFlagKeys();
    // Every key in the map represents an intentionally retired flag
    return Object.keys(retiredFlagKeysMapping);
  };
  /**
   * Gets all event names from retired flags, flattened into a single array.
   * Useful for quickly checking if an event belongs to any retired flag.
   *
   * @returns {Array<string>} Array of all event names from retired flags (may contain duplicates)
   */
  SettingsModel.prototype.getRetiredEventNames = function () {
    var retiredFlagKeysMapping = this.getRetiredFlagKeys();
    var allEventNames = [];
    // Collect events from each flag; skip non-array values so bad settings cannot crash APIs
    Object.values(retiredFlagKeysMapping).forEach(function (eventNamesList) {
      if ((0, DataTypeUtil_1.isArray)(eventNamesList)) {
        allEventNames.push.apply(allEventNames, eventNamesList);
      }
    });
    return allEventNames;
  };
  return SettingsModel;
}();
exports.SettingsModel = SettingsModel;

/***/ }),

/***/ "./dist/server-unpacked/models/user/ContextModel.js":
/*!**********************************************************!*\
  !*** ./dist/server-unpacked/models/user/ContextModel.js ***!
  \**********************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __assign = this && this.__assign || function () {
  __assign = Object.assign || function (t) {
    for (var s, i = 1, n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
    }
    return t;
  };
  return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.ContextModel = void 0;
var ContextWingifyModel_1 = __webpack_require__(/*! ./ContextWingifyModel */ "./dist/server-unpacked/models/user/ContextWingifyModel.js");
var UuidUtil_1 = __webpack_require__(/*! ../../utils/UuidUtil */ "./dist/server-unpacked/utils/UuidUtil.js");
var FunctionUtil_1 = __webpack_require__(/*! ../../utils/FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
var ContextModel = /** @class */function () {
  function ContextModel() {}
  ContextModel.prototype.modelFromDictionary = function (context, options) {
    var _a, _b, _c, _d;
    this.id = context.id;
    this.userAgent = context.userAgent;
    this.ipAddress = context.ipAddress;
    // if sdk is running in js environment and userAgent is not given then we use navigator.userAgent
    // Check if sdk running in browser and not in edge/serverless environment
    if (typeof process === 'undefined' && typeof XMLHttpRequest !== 'undefined' && !context.userAgent) {
      this.userAgent = navigator.userAgent;
    }
    if (context === null || context === void 0 ? void 0 : context.customVariables) {
      this.customVariables = context.customVariables;
    }
    if (context === null || context === void 0 ? void 0 : context.variationTargetingVariables) {
      this.variationTargetingVariables = context.variationTargetingVariables;
    }
    if ((context === null || context === void 0 ? void 0 : context._wingify) || (context === null || context === void 0 ? void 0 : context._vwo)) {
      this._wingify = new ContextWingifyModel_1.ContextWingifyModel().modelFromDictionary(context._wingify || context._vwo);
    }
    if (context === null || context === void 0 ? void 0 : context.postSegmentationVariables) {
      this.postSegmentationVariables = context.postSegmentationVariables;
    }
    if (context === null || context === void 0 ? void 0 : context.bucketingSeed) {
      this.bucketingSeed = context.bucketingSeed;
    }
    if (context === null || context === void 0 ? void 0 : context.platformVariables) {
      this.platformVariables = __assign({}, context.platformVariables);
    }
    if (context === null || context === void 0 ? void 0 : context.isDevMode) {
      this.isDevMode = context.isDevMode === true;
    }
    // Only an explicit false is stored. A missing field stays treated as consented.
    if ((context === null || context === void 0 ? void 0 : context.hasConsented) === false) {
      this.hasConsented = false;
    }
    // if uuid is provided in the context, use it, otherwise generate a new uuid
    this._wingify_uuid = (_a = context === null || context === void 0 ? void 0 : context.uuid) !== null && _a !== void 0 ? _a : (0, UuidUtil_1.getUUID)((_c = (_b = context === null || context === void 0 ? void 0 : context.id) === null || _b === void 0 ? void 0 : _b.toString()) !== null && _c !== void 0 ? _c : "".concat(options === null || options === void 0 ? void 0 : options.accountId, "_").concat(options === null || options === void 0 ? void 0 : options.sdkKey), (_d = options === null || options === void 0 ? void 0 : options.accountId) === null || _d === void 0 ? void 0 : _d.toString());
    // If sessionId is provided in the context, use it, otherwise generate a new one
    if (context === null || context === void 0 ? void 0 : context.sessionId) {
      this.sessionId = context.sessionId;
    } else {
      this.sessionId = (0, FunctionUtil_1.getCurrentUnixTimestamp)();
    }
    return this;
  };
  ContextModel.prototype.getId = function () {
    var _a;
    return (_a = this.id) === null || _a === void 0 ? void 0 : _a.toString();
  };
  ContextModel.prototype.getUserAgent = function () {
    return this.userAgent;
  };
  ContextModel.prototype.getIpAddress = function () {
    return this.ipAddress;
  };
  ContextModel.prototype.getCustomVariables = function () {
    return this.customVariables;
  };
  ContextModel.prototype.setCustomVariables = function (customVariables) {
    this.customVariables = customVariables;
  };
  ContextModel.prototype.getVariationTargetingVariables = function () {
    return this.variationTargetingVariables;
  };
  ContextModel.prototype.setVariationTargetingVariables = function (variationTargetingVariables) {
    this.variationTargetingVariables = variationTargetingVariables;
  };
  ContextModel.prototype.getVwo = function () {
    return this._wingify;
  };
  ContextModel.prototype.setVwo = function (_wingify) {
    this._wingify = _wingify;
  };
  ContextModel.prototype.getPostSegmentationVariables = function () {
    return this.postSegmentationVariables;
  };
  ContextModel.prototype.setPostSegmentationVariables = function (postSegmentationVariables) {
    this.postSegmentationVariables = postSegmentationVariables;
  };
  ContextModel.prototype.getUuid = function () {
    return this._wingify_uuid;
  };
  ContextModel.prototype.getSessionId = function () {
    return this.sessionId;
  };
  ContextModel.prototype.getBucketingSeed = function () {
    var _a;
    return (_a = this.bucketingSeed) === null || _a === void 0 ? void 0 : _a.toString();
  };
  ContextModel.prototype.getPlatformVariables = function () {
    return this.platformVariables;
  };
  ContextModel.prototype.setPlatformVariables = function (platformVariables) {
    this.platformVariables = platformVariables;
  };
  ContextModel.prototype.getIsDevMode = function () {
    return this.isDevMode === true;
  };
  /**
   * Whether the user has consented to data being sent to Wingify servers (true by default).
   *
   * @returns {boolean} False only when consent was explicitly denied.
   */
  ContextModel.prototype.getHasConsented = function () {
    // Undefined means the caller omitted consent, which is treated as allowed.
    return this.hasConsented !== false;
  };
  return ContextModel;
}();
exports.ContextModel = ContextModel;

/***/ }),

/***/ "./dist/server-unpacked/models/user/ContextWingifyModel.js":
/*!*****************************************************************!*\
  !*** ./dist/server-unpacked/models/user/ContextWingifyModel.js ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.ContextWingifyModel = void 0;
var ContextWingifyModel = /** @class */function () {
  function ContextWingifyModel() {}
  ContextWingifyModel.prototype.modelFromDictionary = function (context) {
    if (context === null || context === void 0 ? void 0 : context.location) {
      this.location = context.location;
    }
    if (context === null || context === void 0 ? void 0 : context.userAgent) {
      this.userAgent = context.userAgent;
    }
    return this;
  };
  ContextWingifyModel.prototype.getLocation = function () {
    return this.location;
  };
  ContextWingifyModel.prototype.getUaInfo = function () {
    return this.userAgent;
  };
  return ContextWingifyModel;
}();
exports.ContextWingifyModel = ContextWingifyModel;

/***/ }),

/***/ "./dist/server-unpacked/packages/decision-maker/index.js":
/*!***************************************************************!*\
  !*** ./dist/server-unpacked/packages/decision-maker/index.js ***!
  \***************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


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
var __importDefault = this && this.__importDefault || function (mod) {
  return mod && mod.__esModule ? mod : {
    "default": mod
  };
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.DecisionMaker = void 0;
var murmurhash_1 = __importDefault(__webpack_require__(/*! murmurhash */ "murmurhash"));
var Hasher = murmurhash_1.default;
if (!Hasher.v3) {
  Hasher.v3 = Hasher;
}
var SEED_VALUE = 1; // Seed value for the hash function
var DecisionMaker = /** @class */function () {
  function DecisionMaker() {}
  /**
   * Generates a bucket value based on the hash value, maximum value, and an optional multiplier.
   *
   * @param {number} hashValue - The hash value used for calculation
   * @param {number} maxValue - The maximum value for bucket scaling
   * @param {number} [multiplier=1] - Optional multiplier to adjust the value
   * @returns {number} - The calculated bucket value
   */
  DecisionMaker.prototype.generateBucketValue = function (hashValue, maxValue, multiplier) {
    if (multiplier === void 0) {
      multiplier = 1;
    }
    // Calculate the ratio based on the hash value
    var ratio = hashValue / Math.pow(2, 32);
    // Calculate the multiplied value
    var multipliedValue = (maxValue * ratio + 1) * multiplier;
    // Round down to get the final value
    var value = Math.floor(multipliedValue);
    return value;
  };
  /**
   * Gets the bucket value for a user based on the hash key and maximum value.
   *
   * @param {string} hashKey - The hash key for the user
   * @param {number} [maxValue=100] - The maximum value for bucket scaling
   * @returns {number} - The calculated bucket value for the user
   */
  DecisionMaker.prototype.getBucketValueForUser = function (hashKey, maxValue) {
    if (maxValue === void 0) {
      maxValue = 100;
    }
    var hashValue = Hasher.v3(hashKey, SEED_VALUE); // Calculate the hash value
    var bucketValue = this.generateBucketValue(hashValue, maxValue); // Calculate the bucket value
    return bucketValue; // Return the calculated bucket value
  };
  /**
   * Calculates the bucket value for a given string with optional multiplier and maximum value.
   *
   * @param {string} str - The input string to calculate the bucket value for
   * @param {number} [multiplier=1] - Optional multiplier to adjust the value
   * @param {number} [maxValue=10000] - The maximum value for bucket scaling
   * @returns {number} - The calculated bucket value
   */
  DecisionMaker.prototype.calculateBucketValue = function (str, multiplier, maxValue) {
    if (multiplier === void 0) {
      multiplier = 1;
    }
    if (maxValue === void 0) {
      maxValue = 10000;
    }
    var hashValue = this.generateHashValue(str); // Generate the hash value for the input string
    return this.generateBucketValue(hashValue, maxValue, multiplier); // Generate and return the bucket value
  };
  /**
   * Generates the hash value for a given hash key using murmurHash v3.
   *
   * @param {string} hashKey - The hash key for which the hash value is generated
   * @returns {number} - The generated hash value
   */
  DecisionMaker.prototype.generateHashValue = function (hashKey) {
    return Hasher.v3(hashKey, SEED_VALUE); // Return the hash value generated using murmurHash
  };
  return DecisionMaker;
}();
exports.DecisionMaker = DecisionMaker;

/***/ }),

/***/ "./dist/server-unpacked/packages/logger/LogMessageBuilder.js":
/*!*******************************************************************!*\
  !*** ./dist/server-unpacked/packages/logger/LogMessageBuilder.js ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.LogMessageBuilder = void 0;
var LogLevelEnum_1 = __webpack_require__(/*! ./enums/LogLevelEnum */ "./dist/server-unpacked/packages/logger/enums/LogLevelEnum.js");
var AnsiColorEnum = {
  BOLD: '\x1b[1m',
  CYAN: '\x1b[36m',
  GREEN: '\x1b[32m',
  LIGHTBLUE: '\x1b[94m',
  RED: '\x1b[31m',
  RESET: '\x1b[0m',
  WHITE: '\x1b[30m',
  YELLOW: '\x1b[33m'
};
/**
 * Implements the ILogMessageBuilder interface to provide a concrete log message builder.
 */
var LogMessageBuilder = /** @class */function () {
  /**
   * Constructs a new LogMessageBuilder instance.
   * @param {Record<string, any>} loggerConfig - Configuration for the logger.
   * @param {Record<string, any>} transportConfig - Configuration for the transport mechanism.
   */
  function LogMessageBuilder(loggerConfig, transportConfig) {
    this.loggerConfig = loggerConfig;
    this.transportConfig = transportConfig;
    // Set the prefix, defaulting to an empty string if not provided.
    this.prefix = this.transportConfig.prefix || this.loggerConfig.prefix || '';
    // Set the date and time format, defaulting to the logger's format if the transport's format is not provided.
    this.dateTimeFormat = this.transportConfig.dateTimeFormat || this.loggerConfig.dateTimeFormat;
  }
  /**
   * Formats a log message combining level, prefix, date/time, and the actual message.
   * @param {string} level - The log level.
   * @param {string} message - The message to log.
   * @returns {string} The formatted log message.
   */
  LogMessageBuilder.prototype.formatMessage = function (level, message) {
    return "[".concat(this.getFormattedLevel(level), "]: ").concat(this.getFormattedPrefix(this.prefix), " ").concat(this.getFormattedDateTime(), " ").concat(message);
  };
  LogMessageBuilder.prototype.getFormattedPrefix = function (prefix) {
    if (this.loggerConfig.isAnsiColorEnabled) {
      return "".concat(AnsiColorEnum.BOLD).concat(AnsiColorEnum.GREEN).concat(prefix).concat(AnsiColorEnum.RESET);
    }
    return "".concat(prefix);
  };
  /**
   * Returns the formatted log level with appropriate coloring based on the log level.
   * @param {string} level - The log level.
   * @returns {string} The formatted log level.
   */
  LogMessageBuilder.prototype.getFormattedLevel = function (level) {
    var _a, _b;
    var upperCaseLevel = level.toUpperCase();
    var LogLevelColorInfoEnum;
    if (this.loggerConfig.isAnsiColorEnabled) {
      LogLevelColorInfoEnum = (_a = {}, _a[LogLevelEnum_1.LogLevelEnum.TRACE] = "".concat(AnsiColorEnum.BOLD).concat(AnsiColorEnum.WHITE).concat(upperCaseLevel).concat(AnsiColorEnum.RESET), _a[LogLevelEnum_1.LogLevelEnum.DEBUG] = "".concat(AnsiColorEnum.BOLD).concat(AnsiColorEnum.LIGHTBLUE).concat(upperCaseLevel).concat(AnsiColorEnum.RESET), _a[LogLevelEnum_1.LogLevelEnum.INFO] = "".concat(AnsiColorEnum.BOLD).concat(AnsiColorEnum.CYAN).concat(upperCaseLevel).concat(AnsiColorEnum.RESET), _a[LogLevelEnum_1.LogLevelEnum.WARN] = "".concat(AnsiColorEnum.BOLD).concat(AnsiColorEnum.YELLOW).concat(upperCaseLevel).concat(AnsiColorEnum.RESET), _a[LogLevelEnum_1.LogLevelEnum.ERROR] = "".concat(AnsiColorEnum.BOLD).concat(AnsiColorEnum.RED).concat(upperCaseLevel).concat(AnsiColorEnum.RESET), _a);
    } else {
      LogLevelColorInfoEnum = (_b = {}, _b[LogLevelEnum_1.LogLevelEnum.TRACE] = upperCaseLevel, _b[LogLevelEnum_1.LogLevelEnum.DEBUG] = upperCaseLevel, _b[LogLevelEnum_1.LogLevelEnum.INFO] = upperCaseLevel, _b[LogLevelEnum_1.LogLevelEnum.WARN] = upperCaseLevel, _b[LogLevelEnum_1.LogLevelEnum.ERROR] = upperCaseLevel, _b);
    }
    return LogLevelColorInfoEnum[level];
  };
  /**
   * Retrieves the current date and time formatted according to the specified format.
   * @returns {string} The formatted date and time.
   */
  LogMessageBuilder.prototype.getFormattedDateTime = function () {
    return this.dateTimeFormat();
  };
  return LogMessageBuilder;
}();
exports.LogMessageBuilder = LogMessageBuilder;

/***/ }),

/***/ "./dist/server-unpacked/packages/logger/Logger.js":
/*!********************************************************!*\
  !*** ./dist/server-unpacked/packages/logger/Logger.js ***!
  \********************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.Logger = void 0;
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
/**
 * Abstract class representing a logger.
 * This class provides the structure for logging mechanisms and should be extended by specific logger implementations.
 */
var Logger = /** @class */function () {
  function Logger() {}
  return Logger;
}();
exports.Logger = Logger;

/***/ }),

/***/ "./dist/server-unpacked/packages/logger/core/LogManager.js":
/*!*****************************************************************!*\
  !*** ./dist/server-unpacked/packages/logger/core/LogManager.js ***!
  \*****************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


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
var __extends = this && this.__extends || function () {
  var extendStatics = function (d, b) {
    extendStatics = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (d, b) {
      d.__proto__ = b;
    } || function (d, b) {
      for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
    };
    return extendStatics(d, b);
  };
  return function (d, b) {
    if (typeof b !== "function" && b !== null) throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
    extendStatics(d, b);
    function __() {
      this.constructor = d;
    }
    d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
  };
}();
var __assign = this && this.__assign || function () {
  __assign = Object.assign || function (t) {
    for (var s, i = 1, n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
    }
    return t;
  };
  return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.LogManager = void 0;
var uuid_1 = __webpack_require__(/*! uuid */ "uuid");
var Logger_1 = __webpack_require__(/*! ../Logger */ "./dist/server-unpacked/packages/logger/Logger.js");
var TransportManager_1 = __webpack_require__(/*! ./TransportManager */ "./dist/server-unpacked/packages/logger/core/TransportManager.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../../../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var LogLevelEnum_1 = __webpack_require__(/*! ../enums/LogLevelEnum */ "./dist/server-unpacked/packages/logger/enums/LogLevelEnum.js");
var LogMessageUtil_1 = __webpack_require__(/*! ../../../utils/LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
var log_messages_1 = __webpack_require__(/*! ../../../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var DebuggerCategoryEnum_1 = __webpack_require__(/*! ../../../enums/DebuggerCategoryEnum */ "./dist/server-unpacked/enums/DebuggerCategoryEnum.js");
var DebuggerServiceUtil_1 = __webpack_require__(/*! ../../../utils/DebuggerServiceUtil */ "./dist/server-unpacked/utils/DebuggerServiceUtil.js");
var FunctionUtil_1 = __webpack_require__(/*! ../../../utils/FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
var constants_1 = __webpack_require__(/*! ../../../constants */ "./dist/server-unpacked/constants/index.js");
/**
 * LogManager class provides logging functionality with support for multiple transports.
 * It is designed as a singleton to ensure a single instance throughout the application.
 */
var LogManager = /** @class */function (_super) {
  __extends(LogManager, _super);
  /**
   * Constructor for LogManager.
   * @param {Record<string, any>} config - Configuration object for LogManager.
   */
  function LogManager(config) {
    var _this = _super.call(this) || this;
    _this.name = constants_1.Constants.LOGGER_NAME; // Default logger name
    _this.requestId = (0, uuid_1.v4)(); // Unique request ID generated for each instance
    _this.level = LogLevelEnum_1.LogLevelEnum.ERROR; // Default logging level
    _this.prefix = constants_1.Constants.LOG_PREFIX; // Default prefix for log messages
    _this.shouldLogToStandardOutput = false;
    _this.config = config;
    // Initialize configuration with defaults or provided values
    _this.config.name = config.name || _this.name;
    _this.config.requestId = config.requestId || _this.requestId;
    _this.config.level = config.level || _this.level;
    _this.config.prefix = config.prefix || _this.prefix;
    _this.config.dateTimeFormat = config.dateTimeFormat || _this.dateTimeFormat;
    _this.config.shouldLogToStandardOutput = config.shouldLogToStandardOutput || _this.shouldLogToStandardOutput;
    _this.transportManager = new TransportManager_1.LogTransportManager(_this.config);
    _this.handleTransports();
    return _this;
  }
  LogManager.prototype.dateTimeFormat = function () {
    return new Date().toISOString(); // Default date-time format for log messages
  };
  LogManager.prototype.injectServiceContainer = function (serviceContainer) {
    this.serviceContainer = serviceContainer;
  };
  /**
   * Handles the initialization and setup of transports based on configuration.
   */
  LogManager.prototype.handleTransports = function () {
    var transports = this.config.transports;
    if (transports === null || transports === void 0 ? void 0 : transports.length) {
      this.addTransports(this.config.transports);
    } else if (this.config.transport && (0, DataTypeUtil_1.isObject)(this.config.transport)) {
      this.addTransport(this.config.transport);
    }
  };
  /**
   * Adds a single transport to the LogManager.
   * @param {Record<any, any>} transport - The transport object to add.
   */
  LogManager.prototype.addTransport = function (transport) {
    this.transportManager.addTransport(transport);
  };
  /**
   * Adds multiple transports to the LogManager.
   * @param {Array<Record<any, any>>} transports - The list of transport objects to add.
   */
  LogManager.prototype.addTransports = function (transports) {
    for (var i = 0; i < transports.length; i++) {
      this.addTransport(transports[i]);
    }
  };
  /**
   * Logs a trace message.
   * @param {string} message - The message to log at trace level.
   */
  LogManager.prototype.trace = function (message) {
    this.transportManager.log(LogLevelEnum_1.LogLevelEnum.TRACE, message);
  };
  /**
   * Logs a debug message.
   * @param {string} message - The message to log at debug level.
   */
  LogManager.prototype.debug = function (message) {
    this.transportManager.log(LogLevelEnum_1.LogLevelEnum.DEBUG, message);
  };
  /**
   * Logs an informational message.
   * @param {string} message - The message to log at info level.
   */
  LogManager.prototype.info = function (message) {
    this.transportManager.log(LogLevelEnum_1.LogLevelEnum.INFO, message);
  };
  /**
   * Logs a warning message.
   * @param {string} message - The message to log at warn level.
   */
  LogManager.prototype.warn = function (message) {
    this.transportManager.log(LogLevelEnum_1.LogLevelEnum.WARN, message);
  };
  /**
   * Logs an error message.
   * @param {string} message - The message to log at error level.
   */
  LogManager.prototype.error = function (message) {
    this.transportManager.log(LogLevelEnum_1.LogLevelEnum.ERROR, message);
  };
  /**
   * Middleware method that stores error in DebuggerService and logs it.
   * @param {boolean} shouldSendToWingify - Whether to send the error to Wingify.
   * @param {string} category - The category of the error.
   */
  LogManager.prototype.errorLog = function (template, data, debugData, shouldSendToWingify) {
    if (data === void 0) {
      data = {};
    }
    if (debugData === void 0) {
      debugData = {};
    }
    if (shouldSendToWingify === void 0) {
      shouldSendToWingify = true;
    }
    try {
      var message = (0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum[template], data);
      this.error(message);
      if (shouldSendToWingify && this.serviceContainer) {
        var debugEventProps = __assign(__assign(__assign({}, debugData), data), {
          msg_t: template,
          msg: message,
          lt: LogLevelEnum_1.LogLevelEnum.ERROR.toString(),
          cg: DebuggerCategoryEnum_1.DebuggerCategoryEnum.ERROR
        });
        // send debug event to Wingify
        (0, DebuggerServiceUtil_1.sendDebugEventToWingify)(this.serviceContainer, debugEventProps);
      }
    } catch (err) {
      console.error('Got error while logging error' + (0, FunctionUtil_1.getFormattedErrorMessage)(err));
    }
  };
  return LogManager;
}(Logger_1.Logger);
exports.LogManager = LogManager;

/***/ }),

/***/ "./dist/server-unpacked/packages/logger/core/TransportManager.js":
/*!***********************************************************************!*\
  !*** ./dist/server-unpacked/packages/logger/core/TransportManager.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.LogTransportManager = exports.LogLevelNumberEnum = void 0;
var LogLevelEnum_1 = __webpack_require__(/*! ../enums/LogLevelEnum */ "./dist/server-unpacked/packages/logger/enums/LogLevelEnum.js");
var LogMessageBuilder_1 = __webpack_require__(/*! ../LogMessageBuilder */ "./dist/server-unpacked/packages/logger/LogMessageBuilder.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../../../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var ConsoleTransport_1 = __webpack_require__(/*! ../transports/ConsoleTransport */ "./dist/server-unpacked/packages/logger/transports/ConsoleTransport.js");
var LogLevelNumberEnum;
(function (LogLevelNumberEnum) {
  LogLevelNumberEnum[LogLevelNumberEnum["TRACE"] = 0] = "TRACE";
  LogLevelNumberEnum[LogLevelNumberEnum["DEBUG"] = 1] = "DEBUG";
  LogLevelNumberEnum[LogLevelNumberEnum["INFO"] = 2] = "INFO";
  LogLevelNumberEnum[LogLevelNumberEnum["WARN"] = 3] = "WARN";
  LogLevelNumberEnum[LogLevelNumberEnum["ERROR"] = 4] = "ERROR";
})(LogLevelNumberEnum || (exports.LogLevelNumberEnum = LogLevelNumberEnum = {}));
/**
 * Manages logging transports and delegates logging messages to them based on configuration.
 * Implements the IlogTransport interface.
 */
var LogTransportManager = /** @class */function () {
  /**
   * Initializes the manager with a configuration object.
   * @param {Record<string, any>} config - Configuration settings for the log manager.
   */
  function LogTransportManager(config) {
    this.transports = [];
    this.config = config;
    this.consoleTransport = new ConsoleTransport_1.ConsoleTransport({
      level: config.level
    });
  }
  /**
   * Adds a new transport to the manager.
   * @param {Record<string, any>} transport - The transport object to be added.
   */
  LogTransportManager.prototype.addTransport = function (transport) {
    this.transports.push(transport);
  };
  /**
   * Determines if the log should be processed based on the transport and configuration levels.
   * @param {string} transportLevel - The log level set for the transport.
   * @param {string} configLevel - The log level set in the configuration.
   * @returns {boolean} - Returns true if the log level is appropriate for logging, false otherwise.
   */
  LogTransportManager.prototype.shouldLog = function (transportLevel, configLevel) {
    // Default to the most specific level available
    // transportLevel = transportLevel || configLevel || this.config.level;
    var targetLevel = LogLevelNumberEnum[transportLevel.toUpperCase()];
    var desiredLevel = LogLevelNumberEnum[(configLevel || this.config.level).toUpperCase()];
    return targetLevel >= desiredLevel;
  };
  /**
   * Logs a message at TRACE level.
   * @param {string} message - The message to log.
   */
  LogTransportManager.prototype.trace = function (message) {
    this.log(LogLevelEnum_1.LogLevelEnum.TRACE, message);
  };
  /**
   * Logs a message at DEBUG level.
   * @param {string} message - The message to log.
   */
  LogTransportManager.prototype.debug = function (message) {
    this.log(LogLevelEnum_1.LogLevelEnum.DEBUG, message);
  };
  /**
   * Logs a message at INFO level.
   * @param {string} message - The message to log.
   */
  LogTransportManager.prototype.info = function (message) {
    this.log(LogLevelEnum_1.LogLevelEnum.INFO, message);
  };
  /**
   * Logs a message at WARN level.
   * @param {string} message - The message to log.
   */
  LogTransportManager.prototype.warn = function (message) {
    this.log(LogLevelEnum_1.LogLevelEnum.WARN, message);
  };
  /**
   * Logs a message at ERROR level.
   * @param {string} message - The message to log.
   */
  LogTransportManager.prototype.error = function (message) {
    this.log(LogLevelEnum_1.LogLevelEnum.ERROR, message);
  };
  /**
   * Delegates the logging of messages to the appropriate transports.
   * @param {string} level - The level at which to log the message.
   * @param {string} message - The message to log.
   */
  LogTransportManager.prototype.log = function (level, message) {
    var logMessageBuilder = new LogMessageBuilder_1.LogMessageBuilder(this.config, this.consoleTransport);
    var formattedMessage = logMessageBuilder.formatMessage(level, message);
    // handling console log
    // always log to console if config.level is set
    if (this.config.level) {
      if (this.transports.length === 0 || this.transports.length > 0 && this.config.shouldLogToStandardOutput) {
        if (this.shouldLog(level, this.config.level)) {
          this.consoleTransport[level](formattedMessage);
        }
      }
    }
    // handling transports
    // log to transports -- use transport level if set, otherwise use config.level (in shouldLog function)
    for (var i = 0; i < this.transports.length; i++) {
      if (this.shouldLog(level, this.transports[i].level)) {
        if (this.transports[i].log && (0, DataTypeUtil_1.isFunction)(this.transports[i].log)) {
          // Use custom log handler if available
          this.transports[i].log(level, message);
        }
      }
    }
  };
  return LogTransportManager;
}();
exports.LogTransportManager = LogTransportManager;

/***/ }),

/***/ "./dist/server-unpacked/packages/logger/enums/LogLevelEnum.js":
/*!********************************************************************!*\
  !*** ./dist/server-unpacked/packages/logger/enums/LogLevelEnum.js ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.LogLevelEnum = void 0;
var LogLevelEnum;
(function (LogLevelEnum) {
  LogLevelEnum["TRACE"] = "trace";
  LogLevelEnum["DEBUG"] = "debug";
  LogLevelEnum["INFO"] = "info";
  LogLevelEnum["WARN"] = "warn";
  LogLevelEnum["ERROR"] = "error";
})(LogLevelEnum || (exports.LogLevelEnum = LogLevelEnum = {}));

/***/ }),

/***/ "./dist/server-unpacked/packages/logger/index.js":
/*!*******************************************************!*\
  !*** ./dist/server-unpacked/packages/logger/index.js ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.LogLevelEnum = exports.LogManager = void 0;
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
var LogManager_1 = __webpack_require__(/*! ./core/LogManager */ "./dist/server-unpacked/packages/logger/core/LogManager.js");
Object.defineProperty(exports, "LogManager", ({
  enumerable: true,
  get: function () {
    return LogManager_1.LogManager;
  }
}));
var LogLevelEnum_1 = __webpack_require__(/*! ./enums/LogLevelEnum */ "./dist/server-unpacked/packages/logger/enums/LogLevelEnum.js");
Object.defineProperty(exports, "LogLevelEnum", ({
  enumerable: true,
  get: function () {
    return LogLevelEnum_1.LogLevelEnum;
  }
}));

/***/ }),

/***/ "./dist/server-unpacked/packages/logger/transports/ConsoleTransport.js":
/*!*****************************************************************************!*\
  !*** ./dist/server-unpacked/packages/logger/transports/ConsoleTransport.js ***!
  \*****************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.ConsoleTransport = void 0;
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
var LogLevelEnum_1 = __webpack_require__(/*! ../enums/LogLevelEnum */ "./dist/server-unpacked/packages/logger/enums/LogLevelEnum.js");
/**
 * ConsoleTransport class implements the Logger interface to provide logging functionality.
 * It outputs logs to the console based on the log level set in the configuration.
 */
var ConsoleTransport = /** @class */function () {
  /**
   * Constructor initializes the ConsoleTransport with a configuration object.
   * @param {Record<string, any>} config - Configuration settings for the logger, including 'level'.
   */
  function ConsoleTransport(config) {
    if (config === void 0) {
      config = {};
    }
    this.config = config; // Store the configuration
    this.level = this.config.level; // Set the logging level from the configuration
  }
  /**
   * Logs a trace message.
   * @param {string} message - The message to log.
   */
  ConsoleTransport.prototype.trace = function (message) {
    this.consoleLog(LogLevelEnum_1.LogLevelEnum.TRACE, message);
  };
  /**
   * Logs a debug message.
   * @param {string} message - The message to log.
   */
  ConsoleTransport.prototype.debug = function (message) {
    this.consoleLog(LogLevelEnum_1.LogLevelEnum.DEBUG, message);
  };
  /**
   * Logs an informational message.
   * @param {string} message - The message to log.
   */
  ConsoleTransport.prototype.info = function (message) {
    this.consoleLog(LogLevelEnum_1.LogLevelEnum.INFO, message);
  };
  /**
   * Logs a warning message.
   * @param {string} message - The message to log.
   */
  ConsoleTransport.prototype.warn = function (message) {
    this.consoleLog(LogLevelEnum_1.LogLevelEnum.WARN, message);
  };
  /**
   * Logs an error message.
   * @param {string} message - The message to log.
   */
  ConsoleTransport.prototype.error = function (message) {
    this.consoleLog(LogLevelEnum_1.LogLevelEnum.ERROR, message);
  };
  /**
   * Generic log function that logs messages to the console based on the log level.
   * @param {string} level - The log level under which the message should be logged.
   * @param {string} message - The message to log.
   */
  ConsoleTransport.prototype.consoleLog = function (level, message) {
    console[level](message); // Use console's logging function dynamically based on the level
  };
  return ConsoleTransport;
}();
exports.ConsoleTransport = ConsoleTransport;

/***/ }),

/***/ "./dist/server-unpacked/packages/network-layer/client/NetworkBrowserClient.js":
/*!************************************************************************************!*\
  !*** ./dist/server-unpacked/packages/network-layer/client/NetworkBrowserClient.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.NetworkBrowserClient = void 0;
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
var XMLUtil_1 = __webpack_require__(/*! ../../../utils/XMLUtil */ "./dist/server-unpacked/utils/XMLUtil.js");
var PromiseUtil_1 = __webpack_require__(/*! ../../../utils/PromiseUtil */ "./dist/server-unpacked/utils/PromiseUtil.js");
var ResponseModel_1 = __webpack_require__(/*! ../models/ResponseModel */ "./dist/server-unpacked/packages/network-layer/models/ResponseModel.js");
var FunctionUtil_1 = __webpack_require__(/*! ../../../utils/FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
var LogMessageUtil_1 = __webpack_require__(/*! ../../../utils/LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
var log_messages_1 = __webpack_require__(/*! ../../../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../../../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var NetworkTransportModeEnum_1 = __webpack_require__(/*! ../../../enums/NetworkTransportModeEnum */ "./dist/server-unpacked/enums/NetworkTransportModeEnum.js");
var EventEnum_1 = __webpack_require__(/*! ../../../enums/EventEnum */ "./dist/server-unpacked/enums/EventEnum.js");
/**
 * Implements the NetworkClientInterface to handle network requests.
 */
var NetworkBrowserClient = /** @class */function () {
  function NetworkBrowserClient(logManager, networkTransportMode) {
    if (networkTransportMode === void 0) {
      networkTransportMode = NetworkTransportModeEnum_1.NetworkTransportModeEnum.SEND_BEACON;
    }
    this.logManager = logManager;
    this.networkTransportMode = networkTransportMode;
  }
  /**
   * Performs a GET request using the provided RequestModel.
   * @param {RequestModel} requestModel - The model containing request options.
   * @returns {Promise<ResponseModel>} A promise that resolves to a ResponseModel.
   */
  NetworkBrowserClient.prototype.GET = function (requestModel) {
    var deferred = new PromiseUtil_1.Deferred();
    (0, XMLUtil_1.sendGetCall)({
      requestModel: requestModel,
      successCallback: function (responseModel) {
        deferred.resolve(responseModel);
      },
      errorCallback: function (responseModel) {
        deferred.reject(responseModel);
      }
    }, this.logManager);
    return deferred.promise;
  };
  /**
   * Performs a POST request using navigator.sendBeacon. If the request is not queued, it will be performed using XHR.
   * @param {RequestModel} request - The model containing request options.
   * @returns {Promise<ResponseModel>} A promise that resolves or rejects with a ResponseModel.
   */
  NetworkBrowserClient.prototype.POST = function (requestModel) {
    var deferred = new PromiseUtil_1.Deferred();
    // The panic-mode heartbeat ping MUST use XHR (not sendBeacon) so that
    // the DaCDN response body is readable and applyDaCdnControlFromNetworkResponse
    // can update isPanicModeActive accordingly.
    if (requestModel.getEventName() === EventEnum_1.EventEnum.COLLECT_CONTROL_PING) {
      return this.POST_XHR(requestModel);
    }
    // if networkTransportMode is SEND_BEACON, and navigator.sendBeacon is defined, use beacon
    // sendBeacon can be undefined for internet explorer 11 - so we will fallback to XHR
    if (this.networkTransportMode.toLowerCase() !== NetworkTransportModeEnum_1.NetworkTransportModeEnum.XHR.toLowerCase() && typeof navigator !== 'undefined' &&
    // not using DataTypeUtil.isUndefined because we want to check for the existence of navigator object in non-browser environments
    typeof navigator.sendBeacon === 'function') {
      var responseModel = new ResponseModel_1.ResponseModel();
      try {
        this.logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.USING_API_WITH_PROCESS, {
          api: NetworkTransportModeEnum_1.NetworkTransportModeEnum.SEND_BEACON,
          process: 'undefined'
        }));
        var networkOptions = requestModel.getOptions();
        var url = "".concat(networkOptions.scheme, "://").concat(networkOptions.hostname).concat(networkOptions.path);
        if (networkOptions.port) {
          url = "".concat(networkOptions.scheme, "://").concat(networkOptions.hostname, ":").concat(networkOptions.port).concat(networkOptions.path);
        }
        var body = networkOptions.body;
        var postBody = (0, DataTypeUtil_1.isString)(body) ? body : JSON.stringify(body || {});
        // sendBeacon returns a boolean indicating if the request was queued
        var queued = navigator.sendBeacon(url, postBody);
        if (!queued) {
          // if the request was not queued, fallback to XHR
          return this.POST_XHR(requestModel);
        } else {
          // if the request was queued, resolve the promise with a success response
          responseModel.setStatusCode(200);
          responseModel.setData(undefined);
          deferred.resolve(responseModel);
          return deferred.promise;
        }
      } catch (error) {
        var err = (0, FunctionUtil_1.getFormattedErrorMessage)(error);
        this.logManager.errorLog('SEND_BEACON_ERROR', {
          err: err
        }, {}, false);
        responseModel.setStatusCode(0);
        responseModel.setError(err);
        deferred.reject(responseModel);
        return deferred.promise;
      }
    } else {
      this.logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.USING_API_WITH_PROCESS, {
        api: NetworkTransportModeEnum_1.NetworkTransportModeEnum.XHR,
        process: 'undefined'
      }));
      // if networkTransportMode is not SEND_BEACON, fallback to XHR
      return this.POST_XHR(requestModel);
    }
  };
  /**
   * Performs a POST request using XHR.
   * @param {RequestModel} requestModel - The model containing request options.
   * @returns {Promise<ResponseModel>} A promise that resolves or rejects with a ResponseModel.
   */
  NetworkBrowserClient.prototype.POST_XHR = function (requestModel) {
    var deferred = new PromiseUtil_1.Deferred();
    (0, XMLUtil_1.sendPostCall)({
      requestModel: requestModel,
      successCallback: function (responseModel) {
        deferred.resolve(responseModel);
      },
      errorCallback: function (responseModel) {
        deferred.reject(responseModel);
      }
    }, this.logManager);
    return deferred.promise;
  };
  return NetworkBrowserClient;
}();
exports.NetworkBrowserClient = NetworkBrowserClient;

/***/ }),

/***/ "./dist/server-unpacked/packages/network-layer/client/NetworkClient.js":
/*!*****************************************************************************!*\
  !*** ./dist/server-unpacked/packages/network-layer/client/NetworkClient.js ***!
  \*****************************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __createBinding = this && this.__createBinding || (Object.create ? function (o, m, k, k2) {
  if (k2 === undefined) k2 = k;
  var desc = Object.getOwnPropertyDescriptor(m, k);
  if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
    desc = {
      enumerable: true,
      get: function () {
        return m[k];
      }
    };
  }
  Object.defineProperty(o, k2, desc);
} : function (o, m, k, k2) {
  if (k2 === undefined) k2 = k;
  o[k2] = m[k];
});
var __setModuleDefault = this && this.__setModuleDefault || (Object.create ? function (o, v) {
  Object.defineProperty(o, "default", {
    enumerable: true,
    value: v
  });
} : function (o, v) {
  o["default"] = v;
});
var __importStar = this && this.__importStar || function () {
  var ownKeys = function (o) {
    ownKeys = Object.getOwnPropertyNames || function (o) {
      var ar = [];
      for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
      return ar;
    };
    return ownKeys(o);
  };
  return function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
    __setModuleDefault(result, mod);
    return result;
  };
}();
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.NetworkClient = void 0;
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
var http = __importStar(__webpack_require__(/*! http */ "http"));
var https = __importStar(__webpack_require__(/*! https */ "https"));
var PromiseUtil_1 = __webpack_require__(/*! ../../../utils/PromiseUtil */ "./dist/server-unpacked/utils/PromiseUtil.js");
var Url_1 = __webpack_require__(/*! ../../../constants/Url */ "./dist/server-unpacked/constants/Url.js");
var ResponseModel_1 = __webpack_require__(/*! ../models/ResponseModel */ "./dist/server-unpacked/packages/network-layer/models/ResponseModel.js");
var EventEnum_1 = __webpack_require__(/*! ../../../enums/EventEnum */ "./dist/server-unpacked/enums/EventEnum.js");
var HttpStatusCodeEnum_1 = __webpack_require__(/*! ../../../enums/HttpStatusCodeEnum */ "./dist/server-unpacked/enums/HttpStatusCodeEnum.js");
var FunctionUtil_1 = __webpack_require__(/*! ../../../utils/FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
/**
 * If `trimmedBody` is non-empty, parses it as JSON; on invalid JSON returns `rawBody` unchanged for callers that tolerate plain-text payloads.
 *
 * @param trimmedBody - Whitespace-trimmed response body string to attempt JSON parsing on.
 * @param rawBody - Original raw response body returned as-is when JSON parsing fails.
 * @returns Parsed JSON object on success, `rawBody` string on invalid JSON, or `undefined` when `trimmedBody` is empty.
 */
function parseTrimmedJson(trimmedBody, rawBody) {
  if (trimmedBody.length === 0) {
    return undefined;
  }
  try {
    return JSON.parse(trimmedBody);
  } catch (_a) {
    return rawBody;
  }
}
/**
 * Implements the NetworkClientInterface to handle network requests.
 */
var NetworkClient = /** @class */function () {
  function NetworkClient(logManager, httpsAgentConfig) {
    this.logManager = logManager;
    this.httpsAgentConfig = httpsAgentConfig;
    this.httpAgent = new http.Agent(httpsAgentConfig);
    this.httpsAgent = new https.Agent(httpsAgentConfig);
  }
  /**
   * Performs a GET request using the provided RequestModel.
   * @param {RequestModel} requestModel - The model containing request options.
   * @returns {Promise<ResponseModel>} A promise that resolves to a ResponseModel.
   */
  NetworkClient.prototype.GET = function (requestModel) {
    var _this = this;
    var attemptRequest = function (attempt) {
      var deferred = new PromiseUtil_1.Deferred();
      // Extract network options from the request model.
      var networkOptions = requestModel.getOptions();
      var responseModel = new ResponseModel_1.ResponseModel();
      try {
        // Choose HTTP or HTTPS client based on the scheme.
        var httpClient = networkOptions.scheme === Url_1.HTTPS ? https : http;
        // Set the agent based on the scheme.
        if (networkOptions.scheme === Url_1.HTTPS) {
          networkOptions.agent = _this.httpsAgent;
        } else {
          networkOptions.agent = _this.httpAgent;
        }
        // Perform the HTTP GET request.
        var req = httpClient.get(networkOptions, function (res) {
          responseModel.setStatusCode(res.statusCode);
          var contentType = res.headers['content-type'];
          var error;
          var rawData = '';
          // Check for expected content-type.
          if (!/^application\/json/.test(contentType)) {
            error = "Invalid content-type.\nExpected application/json but received ".concat(contentType, ". Status Code: ").concat(res === null || res === void 0 ? void 0 : res.statusCode);
          }
          if (error) {
            // Log error and consume response data to free up memory.
            res.resume();
            return _this.retryOrReject(error, attempt, deferred, networkOptions, attemptRequest, requestModel, responseModel);
          }
          res.setEncoding('utf8');
          // Collect data chunks.
          res.on('data', function (chunk) {
            rawData += chunk;
          });
          // Handle the end of the response.
          res.on('end', function () {
            try {
              var parsedData = JSON.parse(rawData);
              // Check for successful response status (2xx).
              if (responseModel.getStatusCode() < HttpStatusCodeEnum_1.HttpStatusCodeEnum.OK || responseModel.getStatusCode() >= HttpStatusCodeEnum_1.HttpStatusCodeEnum.MULTIPLE_CHOICES) {
                var error_1 = "".concat(rawData, ", Status Code: ").concat(responseModel.getStatusCode());
                // Bad request: fail immediately without retry.
                if (responseModel.getStatusCode() === HttpStatusCodeEnum_1.HttpStatusCodeEnum.BAD_REQUEST) {
                  responseModel.setError(error_1);
                  responseModel.setTotalAttempts(attempt);
                  deferred.reject(responseModel);
                  return;
                }
                return _this.retryOrReject(error_1, attempt, deferred, networkOptions, attemptRequest, requestModel, responseModel);
              }
              // send log to vwo, if request is successful and attempt is greater than 0
              if (attempt > 0) {
                responseModel.setTotalAttempts(attempt);
                responseModel.setError(requestModel.getLastError());
              }
              responseModel.setData(parsedData);
              deferred.resolve(responseModel);
            } catch (err) {
              return _this.retryOrReject(err, attempt, deferred, networkOptions, attemptRequest, requestModel, responseModel);
            }
          });
        });
        // Handle request timeout.
        req.on('timeout', function () {
          return _this.retryOrReject(new Error('timeout'), attempt, deferred, networkOptions, attemptRequest, requestModel, responseModel);
        });
        req.on('error', function (err) {
          return _this.retryOrReject(err, attempt, deferred, networkOptions, attemptRequest, requestModel, responseModel);
        });
      } catch (err) {
        _this.retryOrReject(err, attempt, deferred, networkOptions, attemptRequest, requestModel, responseModel);
      }
      return deferred.promise;
    };
    return attemptRequest(0);
  };
  /**
   * Performs a POST request using the provided RequestModel.
   * @param {RequestModel} request - The model containing request options.
   * @returns {Promise<ResponseModel>} A promise that resolves or rejects with a ResponseModel.
   */
  NetworkClient.prototype.POST = function (request) {
    var _this = this;
    var attemptRequest = function (attempt) {
      var deferred = new PromiseUtil_1.Deferred();
      var networkOptions = request.getOptions();
      var responseModel = new ResponseModel_1.ResponseModel();
      try {
        // Choose HTTP or HTTPS client based on the scheme.
        var httpClient = networkOptions.scheme === Url_1.HTTPS ? https : http;
        // Set the agent based on the scheme.
        if (networkOptions.scheme === Url_1.HTTPS) {
          networkOptions.agent = _this.httpsAgent;
        } else {
          networkOptions.agent = _this.httpAgent;
        }
        // Perform the HTTP POST request.
        var req = httpClient.request(networkOptions, function (res) {
          var rawData = '';
          res.setEncoding('utf8');
          // Collect data chunks.
          res.on('data', function (chunk) {
            rawData += chunk;
          });
          // Handle the end of the response.
          res.on('end', function () {
            try {
              responseModel.setStatusCode(res.statusCode);
              if (res.headers) {
                responseModel.setHeaders(res.headers);
              }
              var trimmedResponseBody = rawData.trim();
              var parsedData = parseTrimmedJson(trimmedResponseBody, rawData);
              if (res.statusCode === HttpStatusCodeEnum_1.HttpStatusCodeEnum.OK) {
                if (attempt > 0) {
                  responseModel.setTotalAttempts(attempt);
                  responseModel.setError(request.getLastError());
                } else {
                  responseModel.setTotalAttempts(attempt);
                }
                responseModel.setData(parsedData);
                deferred.resolve(responseModel);
                return;
              }
              var error = "Raw Data: ".concat(rawData, ", Status Code: ").concat(res.statusCode);
              // Bad request: fail immediately without retry.
              if (res.statusCode === HttpStatusCodeEnum_1.HttpStatusCodeEnum.BAD_REQUEST) {
                responseModel.setError(error);
                responseModel.setTotalAttempts(attempt);
                deferred.reject(responseModel);
                return;
              }
              return _this.retryOrReject(error, attempt, deferred, networkOptions, attemptRequest, request, responseModel);
            } catch (err) {
              return _this.retryOrReject(err, attempt, deferred, networkOptions, attemptRequest, request, responseModel);
            }
          });
        });
        // Handle request timeout.
        req.on('timeout', function () {
          var error = "Timeout: ".concat(networkOptions.timeout);
          return _this.retryOrReject(error, attempt, deferred, networkOptions, attemptRequest, request, responseModel);
        });
        req.on('error', function (err) {
          return _this.retryOrReject(err, attempt, deferred, networkOptions, attemptRequest, request, responseModel);
        });
        // Write data to the request body and end the request.
        req.write(JSON.stringify(networkOptions.body));
        req.end();
      } catch (err) {
        _this.retryOrReject(err, attempt, deferred, networkOptions, attemptRequest, request, responseModel);
      }
      return deferred.promise;
    };
    return attemptRequest(0);
  };
  /**
   * Helper function to retry or reject
   * @param {any} error - The error to retry or reject
   * @param {number} attempt - The attempt number
   * @param {any} deferred - The deferred object
   * @param {string} operation - The operation to retry or reject
   * @param {Function} attemptRequest - The function to attempt the request
   */
  NetworkClient.prototype.retryOrReject = function (error, attempt, deferred, networkOptions, attemptRequest, request, responseModel) {
    var retryConfig = request.getRetryConfig();
    var extraData = request.getExtraInfo();
    var endpoint = String(networkOptions.path).split('?')[0];
    var delay = retryConfig.initialDelay * Math.pow(retryConfig.backoffMultiplier, attempt) * 1000;
    if (retryConfig.shouldRetry && attempt < retryConfig.maxRetries) {
      this.logManager.errorLog('ATTEMPTING_RETRY_FOR_FAILED_NETWORK_CALL', {
        endPoint: endpoint,
        err: (0, FunctionUtil_1.getFormattedErrorMessage)(error),
        delay: delay / 1000,
        attempt: attempt + 1,
        maxRetries: retryConfig.maxRetries
      }, extraData, false);
      request.setLastError(error);
      setTimeout(function () {
        attemptRequest(attempt + 1).then(deferred.resolve).catch(deferred.reject);
      }, delay);
    } else {
      if (!String(networkOptions.path).includes(EventEnum_1.EventEnum.DEBUGGER_EVENT)) {
        this.logManager.errorLog('NETWORK_CALL_FAILURE_AFTER_MAX_RETRIES', {
          extraData: endpoint,
          attempts: attempt,
          err: (0, FunctionUtil_1.getFormattedErrorMessage)(error)
        }, extraData, false);
      }
      responseModel.setTotalAttempts(attempt);
      responseModel.setError(error);
      deferred.reject(responseModel);
    }
  };
  return NetworkClient;
}();
exports.NetworkClient = NetworkClient;

/***/ }),

/***/ "./dist/server-unpacked/packages/network-layer/client/NetworkServerLessClient.js":
/*!***************************************************************************************!*\
  !*** ./dist/server-unpacked/packages/network-layer/client/NetworkServerLessClient.js ***!
  \***************************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.NetworkServerLessClient = void 0;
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
var FetchUtil_1 = __webpack_require__(/*! ../../../utils/FetchUtil */ "./dist/server-unpacked/utils/FetchUtil.js");
var PromiseUtil_1 = __webpack_require__(/*! ../../../utils/PromiseUtil */ "./dist/server-unpacked/utils/PromiseUtil.js");
/**
 * Implements the NetworkClientInterface to handle network requests.
 */
var NetworkServerLessClient = /** @class */function () {
  function NetworkServerLessClient(logManager) {
    this.logManager = logManager;
  }
  /**
   * Performs a GET request using the provided RequestModel.
   * @param {RequestModel} requestModel - The model containing request options.
   * @returns {Promise<ResponseModel>} A promise that resolves to a ResponseModel.
   */
  NetworkServerLessClient.prototype.GET = function (requestModel) {
    var deferred = new PromiseUtil_1.Deferred();
    (0, FetchUtil_1.sendGetCall)(requestModel, this.logManager).then(function (data) {
      deferred.resolve(data);
    }).catch(function (error) {
      deferred.reject(error);
    });
    return deferred.promise;
  };
  /**
   * Performs a POST request using the provided RequestModel.
   * @param {RequestModel} request - The model containing request options.
   * @returns {Promise<ResponseModel>} A promise that resolves or rejects with a ResponseModel.
   */
  NetworkServerLessClient.prototype.POST = function (request) {
    var deferred = new PromiseUtil_1.Deferred();
    (0, FetchUtil_1.sendPostCall)(request, this.logManager).then(function (data) {
      deferred.resolve(data);
    }).catch(function (error) {
      deferred.reject(error);
    });
    return deferred.promise;
  };
  return NetworkServerLessClient;
}();
exports.NetworkServerLessClient = NetworkServerLessClient;

/***/ }),

/***/ "./dist/server-unpacked/packages/network-layer/handlers/RequestHandler.js":
/*!********************************************************************************!*\
  !*** ./dist/server-unpacked/packages/network-layer/handlers/RequestHandler.js ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.RequestHandler = void 0;
/**
 * A class responsible for creating and modifying request models based on a global configuration.
 */
var RequestHandler = /** @class */function () {
  function RequestHandler() {}
  /**
   * Creates a new request by merging properties from a base request and a configuration model.
   * If both the request URL and the base URL from the configuration are missing, it returns null.
   * Otherwise, it merges the properties from the configuration into the request if they are not already set.
   *
   * @param {RequestModel} request - The initial request model.
   * @param {GlobalRequestModel} config - The global request configuration model.
   * @returns {RequestModel} The merged request model or null if both URLs are missing.
   */
  RequestHandler.prototype.createRequest = function (request, config) {
    // Check if both the request URL and the configuration base URL are missing
    if ((config.getBaseUrl() === null || config.getBaseUrl() === undefined) && (request.getUrl() === null || request.getUrl() === undefined)) {
      return null; // Return null if no URL is specified
    }
    // Set the request URL, defaulting to the configuration base URL if not set
    request.setUrl(request.getUrl() || config.getBaseUrl());
    // Set the request timeout, defaulting to the configuration timeout if not set
    request.setTimeout(request.getTimeout() || config.getTimeout());
    // Set the request body, defaulting to the configuration body if not set
    request.setBody(request.getBody() || config.getBody());
    // Set the request headers, defaulting to the configuration headers if not set
    request.setHeaders(request.getHeaders() || config.getHeaders());
    // Initialize request query parameters, defaulting to an empty object if not set
    var requestQueryParams = request.getQuery() || {};
    // Initialize configuration query parameters, defaulting to an empty object if not set
    var configQueryParams = config.getQuery() || {};
    // Merge configuration query parameters into the request query parameters if they don't exist
    for (var queryKey in configQueryParams) {
      if (!Object.prototype.hasOwnProperty.call(requestQueryParams, queryKey)) {
        requestQueryParams[queryKey] = configQueryParams[queryKey];
      }
    }
    // Set the merged query parameters back to the request
    request.setQuery(requestQueryParams);
    return request; // Return the modified request
  };
  return RequestHandler;
}();
exports.RequestHandler = RequestHandler;

/***/ }),

/***/ "./dist/server-unpacked/packages/network-layer/index.js":
/*!**************************************************************!*\
  !*** ./dist/server-unpacked/packages/network-layer/index.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.ResponseModel = exports.RequestModel = exports.GlobalRequestModel = exports.NetworkManager = void 0;
var NetworkManager_1 = __webpack_require__(/*! ./manager/NetworkManager */ "./dist/server-unpacked/packages/network-layer/manager/NetworkManager.js");
Object.defineProperty(exports, "NetworkManager", ({
  enumerable: true,
  get: function () {
    return NetworkManager_1.NetworkManager;
  }
}));
var GlobalRequestModel_1 = __webpack_require__(/*! ./models/GlobalRequestModel */ "./dist/server-unpacked/packages/network-layer/models/GlobalRequestModel.js");
Object.defineProperty(exports, "GlobalRequestModel", ({
  enumerable: true,
  get: function () {
    return GlobalRequestModel_1.GlobalRequestModel;
  }
}));
var RequestModel_1 = __webpack_require__(/*! ./models/RequestModel */ "./dist/server-unpacked/packages/network-layer/models/RequestModel.js");
Object.defineProperty(exports, "RequestModel", ({
  enumerable: true,
  get: function () {
    return RequestModel_1.RequestModel;
  }
}));
var ResponseModel_1 = __webpack_require__(/*! ./models/ResponseModel */ "./dist/server-unpacked/packages/network-layer/models/ResponseModel.js");
Object.defineProperty(exports, "ResponseModel", ({
  enumerable: true,
  get: function () {
    return ResponseModel_1.ResponseModel;
  }
}));

/***/ }),

/***/ "./dist/server-unpacked/packages/network-layer/manager/NetworkManager.js":
/*!*******************************************************************************!*\
  !*** ./dist/server-unpacked/packages/network-layer/manager/NetworkManager.js ***!
  \*******************************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __assign = this && this.__assign || function () {
  __assign = Object.assign || function (t) {
    for (var s, i = 1, n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
    }
    return t;
  };
  return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.NetworkManager = void 0;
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
var PromiseUtil_1 = __webpack_require__(/*! ../../../utils/PromiseUtil */ "./dist/server-unpacked/utils/PromiseUtil.js");
var RequestHandler_1 = __webpack_require__(/*! ../handlers/RequestHandler */ "./dist/server-unpacked/packages/network-layer/handlers/RequestHandler.js");
var GlobalRequestModel_1 = __webpack_require__(/*! ../models/GlobalRequestModel */ "./dist/server-unpacked/packages/network-layer/models/GlobalRequestModel.js");
var constants_1 = __webpack_require__(/*! ../../../constants */ "./dist/server-unpacked/constants/index.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../../../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var NetworkServerLessClient_1 = __webpack_require__(/*! ../client/NetworkServerLessClient */ "./dist/server-unpacked/packages/network-layer/client/NetworkServerLessClient.js");
var NetworkBrowserClient_1 = __webpack_require__(/*! ../client/NetworkBrowserClient */ "./dist/server-unpacked/packages/network-layer/client/NetworkBrowserClient.js");
var LogMessageUtil_1 = __webpack_require__(/*! ../../../utils/LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
var log_messages_1 = __webpack_require__(/*! ../../../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var Url_1 = __webpack_require__(/*! ../../../constants/Url */ "./dist/server-unpacked/constants/Url.js");
var NetworkTransportModeEnum_1 = __webpack_require__(/*! ../../../enums/NetworkTransportModeEnum */ "./dist/server-unpacked/enums/NetworkTransportModeEnum.js");
var NetworkManager = /** @class */function () {
  function NetworkManager(logManager, client, retryConfig, shouldWaitForTrackingCalls, httpsAgentConfig, networkTransportMode) {
    if (shouldWaitForTrackingCalls === void 0) {
      shouldWaitForTrackingCalls = false;
    }
    if (networkTransportMode === void 0) {
      networkTransportMode = NetworkTransportModeEnum_1.NetworkTransportModeEnum.SEND_BEACON;
    }
    this.logManager = logManager;
    // Merge the default HTTPS agent configuration with the provided configuration
    var mergedHttpsAgentConfig = __assign(__assign({}, constants_1.Constants.DEFAULT_HTTPS_AGENT), httpsAgentConfig || {});
    // Validate the merged HTTPS agent configuration
    this.httpsAgentConfig = this.validateHttpsAgentConfig(mergedHttpsAgentConfig);
    // Only set retry configuration if it's not already initialized or if a new config is provided
    if (!this.retryConfig || retryConfig) {
      // Define default retry configuration
      var defaultRetryConfig = constants_1.Constants.DEFAULT_RETRY_CONFIG;
      // Merge provided retryConfig with defaults, giving priority to provided values
      var mergedConfig = __assign(__assign({}, defaultRetryConfig), retryConfig || {});
      // Validate the merged configuration
      this.retryConfig = this.validateRetryConfig(mergedConfig);
      // If shouldWaitForTrackingCalls is true, set shouldRetry to false
      // This is because we don't want to retry the request if the SDK is waiting for a network response (serverless mode)
      if (shouldWaitForTrackingCalls) {
        this.retryConfig.shouldRetry = false;
      }
    }
    // if env is undefined, we are in browser
    if (typeof process === 'undefined') {
      // if XMLHttpRequest is undefined, we are in serverless
      if (typeof XMLHttpRequest === 'undefined') {
        this.client = client || new NetworkServerLessClient_1.NetworkServerLessClient(this.logManager);
      } else {
        // if XMLHttpRequest is defined, we are in browser
        this.client = client || new NetworkBrowserClient_1.NetworkBrowserClient(this.logManager, networkTransportMode); // Use provided client or default to NetworkBrowserClient
      }
    } else {
      // if env is defined, we expect to be in Node
      // In CommonJS builds `require` exists; in pure ESM it does not.
      if (true) {
        this.logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.USING_API_WITH_PROCESS, {
          api: Url_1.HTTPS_PROTOCOL,
          process: 'defined'
        }));
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        var NetworkClient = (__webpack_require__(/*! ../client/NetworkClient */ "./dist/server-unpacked/packages/network-layer/client/NetworkClient.js").NetworkClient);
        this.client = client || new NetworkClient(this.logManager, this.httpsAgentConfig); // Use provided client or default to NetworkClient
      } else {}
    }
    this.config = new GlobalRequestModel_1.GlobalRequestModel(null, null, null, null); // Initialize with default config
  }
  /**
   * Validates the retry configuration parameters
   * @param {IRetryConfig} retryConfig - The retry configuration to validate
   * @returns {IRetryConfig} The validated retry configuration with corrected values
   */
  NetworkManager.prototype.validateRetryConfig = function (retryConfig) {
    var validatedConfig = __assign({}, retryConfig);
    // Validate shouldRetry: should be a boolean value
    if (!(0, DataTypeUtil_1.isBoolean)(validatedConfig.shouldRetry)) {
      validatedConfig.shouldRetry = constants_1.Constants.DEFAULT_RETRY_CONFIG.shouldRetry;
      this.isInvalidRetryConfig = true;
    }
    // Validate maxRetries: should be a non-negative integer and should not be less than 1
    if (!(0, DataTypeUtil_1.isNumber)(validatedConfig.maxRetries) || !Number.isInteger(validatedConfig.maxRetries) || validatedConfig.maxRetries < 1) {
      validatedConfig.maxRetries = constants_1.Constants.DEFAULT_RETRY_CONFIG.maxRetries;
      this.isInvalidRetryConfig = true;
    }
    // Validate initialDelay: should be a non-negative integer and should not be less than 1
    if (!(0, DataTypeUtil_1.isNumber)(validatedConfig.initialDelay) || !Number.isInteger(validatedConfig.initialDelay) || validatedConfig.initialDelay < 1) {
      validatedConfig.initialDelay = constants_1.Constants.DEFAULT_RETRY_CONFIG.initialDelay;
      this.isInvalidRetryConfig = true;
    }
    // Validate backoffMultiplier: should be a non-negative integer and should not be less than 2
    if (!(0, DataTypeUtil_1.isNumber)(validatedConfig.backoffMultiplier) || !Number.isInteger(validatedConfig.backoffMultiplier) || validatedConfig.backoffMultiplier < 2) {
      validatedConfig.backoffMultiplier = constants_1.Constants.DEFAULT_RETRY_CONFIG.backoffMultiplier;
      this.isInvalidRetryConfig = true;
    }
    return this.isInvalidRetryConfig ? constants_1.Constants.DEFAULT_RETRY_CONFIG : validatedConfig;
  };
  /**
   * Validates the HTTPS agent configuration parameters.
   * maxSockets must be >= 50, maxFreeSockets >= 10, timeout >= 30000.
   * Invalid or missing values fall back to Constants.DEFAULT_HTTPS_AGENT.
   * @param {IHttpsAgentConfig} httpsAgentConfig - The HTTPS agent configuration to validate
   * @returns {IHttpsAgentConfig} The validated HTTPS agent configuration
   */
  NetworkManager.prototype.validateHttpsAgentConfig = function (httpsAgentConfig) {
    // Create a copy of the provided HTTPS agent configuration
    var validatedConfig = __assign({}, httpsAgentConfig);
    // Get the default HTTPS agent configuration
    var defaults = constants_1.Constants.DEFAULT_HTTPS_AGENT;
    // Validate the maxSockets configuration
    if (!(0, DataTypeUtil_1.isNumber)(validatedConfig.maxSockets) || !Number.isInteger(validatedConfig.maxSockets) || validatedConfig.maxSockets < constants_1.Constants.MIN_SOCKETS) {
      validatedConfig.maxSockets = defaults.maxSockets;
    }
    // Validate the maxFreeSockets configuration
    if (!(0, DataTypeUtil_1.isNumber)(validatedConfig.maxFreeSockets) || !Number.isInteger(validatedConfig.maxFreeSockets) || validatedConfig.maxFreeSockets < constants_1.Constants.MIN_FREE_SOCKETS) {
      validatedConfig.maxFreeSockets = defaults.maxFreeSockets;
    }
    // Validate the timeout configuration
    if (!(0, DataTypeUtil_1.isNumber)(validatedConfig.timeout) || !Number.isInteger(validatedConfig.timeout) || validatedConfig.timeout < constants_1.Constants.MIN_TIMEOUT) {
      validatedConfig.timeout = defaults.timeout;
    }
    return validatedConfig;
  };
  /**
   * Retrieves the current retry configuration.
   * @returns {boolean} Whether the retry configuration is invalid.
   */
  NetworkManager.prototype.getIsInvalidRetryConfig = function () {
    return this.isInvalidRetryConfig;
  };
  /**
   * Retrieves the current retry configuration.
   * @returns {IRetryConfig} A copy of the current retry configuration.
   */
  NetworkManager.prototype.getRetryConfig = function () {
    return __assign({}, this.retryConfig);
  };
  /**
   * Injects the service container into the network manager.
   * @param {ServiceContainer} serviceContainer - The service container to inject.
   */
  NetworkManager.prototype.injectServiceContainer = function (serviceContainer) {
    this.serviceContainer = serviceContainer;
  };
  /**
   * Sets the global configuration for network requests.
   * @param {GlobalRequestModel} config - The configuration to set.
   */
  NetworkManager.prototype.setConfig = function (config) {
    this.config = config; // Set the global request configuration
  };
  /**
   * Retrieves the current global configuration.
   * @returns {GlobalRequestModel} The current configuration.
   */
  NetworkManager.prototype.getConfig = function () {
    return this.config; // Return the global request configuration
  };
  /**
   * Creates a network request model by merging specific request data with global config.
   * @param {RequestModel} request - The specific request data.
   * @returns {RequestModel} The merged request model.
   */
  NetworkManager.prototype.createRequest = function (request) {
    var options = new RequestHandler_1.RequestHandler().createRequest(request, this.config); // Merge and create request
    return options;
  };
  /**
   * Performs a GET request using the provided request model.
   * @param {RequestModel} request - The request model.
   * @returns {Promise<ResponseModel>} A promise that resolves to the response model.
   */
  NetworkManager.prototype.get = function (request) {
    var deferred = new PromiseUtil_1.Deferred(); // Create a new deferred promise
    var networkOptions = this.createRequest(request); // Create network request options
    if (!networkOptions.getUrl()) {
      deferred.reject(new Error('no url found')); // Reject if no URL is found
    } else {
      this.client.GET(networkOptions).then(function (response) {
        deferred.resolve(response); // Resolve with the response
      }).catch(function (errorResponse) {
        deferred.reject(errorResponse); // Reject with the error response
      });
    }
    return deferred.promise; // Return the promise
  };
  /**
   * Performs a POST request using the provided request model.
   * @param {RequestModel} request - The request model.
   * @returns {Promise<ResponseModel>} A promise that resolves to the response model.
   */
  NetworkManager.prototype.post = function (request) {
    var deferred = new PromiseUtil_1.Deferred(); // Create a new deferred promise
    var networkOptions = this.createRequest(request); // Create network request options
    if (!networkOptions.getUrl()) {
      deferred.reject(new Error('no url found')); // Reject if no URL is found
    } else {
      this.client.POST(networkOptions).then(function (response) {
        deferred.resolve(response); // Resolve with the response
      }).catch(function (error) {
        deferred.reject(error); // Reject with the error
      });
    }
    return deferred.promise; // Return the promise
  };
  return NetworkManager;
}();
exports.NetworkManager = NetworkManager;

/***/ }),

/***/ "./dist/server-unpacked/packages/network-layer/models/GlobalRequestModel.js":
/*!**********************************************************************************!*\
  !*** ./dist/server-unpacked/packages/network-layer/models/GlobalRequestModel.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.GlobalRequestModel = void 0;
var constants_1 = __webpack_require__(/*! ../../../constants */ "./dist/server-unpacked/constants/index.js");
/**
 * Represents a model for global HTTP requests configuration.
 * This class encapsulates all necessary details such as URL, query parameters, body, headers,
 * timeout settings, and development mode flag.
 */
var GlobalRequestModel = /** @class */function () {
  /**
   * Constructs an instance of the GlobalRequestModel.
   * @param url The base URL of the HTTP request.
   * @param query Query parameters as a record of key-value pairs.
   * @param body Body of the request as a record of key-value pairs.
   * @param headers HTTP headers as a record of key-value pairs.
   */
  function GlobalRequestModel(url, query, body, headers) {
    this.timeout = constants_1.Constants.EVENTS_CALL_TIMEOUT; // Default timeout for the HTTP request in milliseconds
    this.url = url;
    this.query = query;
    this.body = body;
    this.headers = headers;
  }
  /**
   * Sets the query parameters for the HTTP request.
   * @param query A record of key-value pairs representing the query parameters.
   */
  GlobalRequestModel.prototype.setQuery = function (query) {
    this.query = query;
  };
  /**
   * Retrieves the query parameters of the HTTP request.
   * @returns A record of key-value pairs representing the query parameters.
   */
  GlobalRequestModel.prototype.getQuery = function () {
    return this.query;
  };
  /**
   * Sets the body of the HTTP request.
   * @param body A record of key-value pairs representing the body content.
   */
  GlobalRequestModel.prototype.setBody = function (body) {
    this.body = body;
  };
  /**
   * Retrieves the body of the HTTP request.
   * @returns A record of key-value pairs representing the body content.
   */
  GlobalRequestModel.prototype.getBody = function () {
    return this.body;
  };
  /**
   * Sets the base URL of the HTTP request.
   * @param url The base URL as a string.
   */
  GlobalRequestModel.prototype.setBaseUrl = function (url) {
    this.url = url;
  };
  /**
   * Retrieves the base URL of the HTTP request.
   * @returns The base URL as a string.
   */
  GlobalRequestModel.prototype.getBaseUrl = function () {
    return this.url;
  };
  /**
   * Sets the timeout duration for the HTTP request.
   * @param timeout Timeout in milliseconds.
   */
  GlobalRequestModel.prototype.setTimeout = function (timeout) {
    this.timeout = timeout;
  };
  /**
   * Retrieves the timeout duration of the HTTP request.
   * @returns Timeout in milliseconds.
   */
  GlobalRequestModel.prototype.getTimeout = function () {
    return this.timeout;
  };
  /**
   * Sets the HTTP headers for the request.
   * @param headers A record of key-value pairs representing the HTTP headers.
   */
  GlobalRequestModel.prototype.setHeaders = function (headers) {
    this.headers = headers;
  };
  /**
   * Retrieves the HTTP headers of the request.
   * @returns A record of key-value pairs representing the HTTP headers.
   */
  GlobalRequestModel.prototype.getHeaders = function () {
    return this.headers;
  };
  /**
   * Sets the development mode status for the request.
   * @param isDevelopmentMode Boolean flag indicating if the request is in development mode.
   */
  GlobalRequestModel.prototype.setDevelopmentMode = function (isDevelopmentMode) {
    this.isDevelopmentMode = isDevelopmentMode;
  };
  /**
   * Retrieves the development mode status of the request.
   * @returns Boolean indicating if the request is in development mode.
   */
  GlobalRequestModel.prototype.getDevelopmentMode = function () {
    return this.isDevelopmentMode;
  };
  return GlobalRequestModel;
}();
exports.GlobalRequestModel = GlobalRequestModel;

/***/ }),

/***/ "./dist/server-unpacked/packages/network-layer/models/RequestModel.js":
/*!****************************************************************************!*\
  !*** ./dist/server-unpacked/packages/network-layer/models/RequestModel.js ***!
  \****************************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __assign = this && this.__assign || function () {
  __assign = Object.assign || function (t) {
    for (var s, i = 1, n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
    }
    return t;
  };
  return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.RequestModel = void 0;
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
var HttpMethodEnum_1 = __webpack_require__(/*! ../../../enums/HttpMethodEnum */ "./dist/server-unpacked/enums/HttpMethodEnum.js");
var Url_1 = __webpack_require__(/*! ../../../constants/Url */ "./dist/server-unpacked/constants/Url.js");
var constants_1 = __webpack_require__(/*! ../../../constants */ "./dist/server-unpacked/constants/index.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../../../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var FunctionUtil_1 = __webpack_require__(/*! ../../../utils/FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
/**
 * Represents a model for HTTP requests.
 * This class encapsulates all necessary details such as URL, method, path, query parameters, body, headers,
 * scheme, port, and timeout settings.
 */
var RequestModel = /** @class */function () {
  /**
   * Constructs an instance of the RequestModel.
   * @param url The base URL of the HTTP request.
   * @param method HTTP method, default is 'GET'.
   * @param path URL path.
   * @param query Query parameters as a record of key-value pairs.
   * @param body Body of the request as a record of key-value pairs.
   * @param headers HTTP headers as a record of key-value pairs.
   * @param scheme Protocol scheme, default is 'http'.
   * @param port Port number, default is 80.
   */
  function RequestModel(url, method, path, query, body, headers, scheme, port, retryConfig) {
    if (method === void 0) {
      method = HttpMethodEnum_1.HttpMethodEnum.GET;
    }
    if (scheme === void 0) {
      scheme = Url_1.HTTPS;
    }
    this.whiteListedKeys = ['eventName', 'uuid', 'campaignId', 'eventProperties'];
    this.url = url;
    this.method = method;
    this.path = path;
    this.query = query;
    this.body = body;
    this.headers = headers;
    this.scheme = scheme;
    this.port = port;
    this.retryConfig = retryConfig || constants_1.Constants.DEFAULT_RETRY_CONFIG;
  }
  /**
   * Retrieves the HTTP method.
   * @returns The HTTP method as a string.
   */
  RequestModel.prototype.getMethod = function () {
    return this.method;
  };
  /**
   * Sets the HTTP method.
   * @param method The HTTP method to set.
   */
  RequestModel.prototype.setMethod = function (method) {
    this.method = method;
  };
  /**
   * Retrieves the body of the HTTP request.
   * @returns A record of key-value pairs representing the body content.
   */
  RequestModel.prototype.getBody = function () {
    return this.body;
  };
  /**
   * Sets the body of the HTTP request.
   * @param body A record of key-value pairs representing the body content.
   */
  RequestModel.prototype.setBody = function (body) {
    this.body = body;
  };
  /**
   * Sets the query parameters for the HTTP request.
   * @param query A record of key-value pairs representing the query parameters.
   */
  RequestModel.prototype.setQuery = function (query) {
    this.query = query;
  };
  /**
   * Retrieves the query parameters of the HTTP request.
   * @returns A record of key-value pairs representing the query parameters.
   */
  RequestModel.prototype.getQuery = function () {
    return this.query;
  };
  /**
   * Sets the HTTP headers for the request.
   * @param headers A record of key-value pairs representing the HTTP headers.
   */
  RequestModel.prototype.setHeaders = function (headers) {
    this.headers = headers;
    return this;
  };
  /**
   * Retrieves the HTTP headers of the request.
   * @returns A record of key-value pairs representing the HTTP headers.
   */
  RequestModel.prototype.getHeaders = function () {
    return this.headers;
  };
  /**
   * Sets the timeout duration for the HTTP request.
   * @param timeout Timeout in milliseconds.
   */
  RequestModel.prototype.setTimeout = function (timeout) {
    this.timeout = timeout;
    return this;
  };
  /**
   * Retrieves the timeout duration of the HTTP request.
   * @returns Timeout in milliseconds.
   */
  RequestModel.prototype.getTimeout = function () {
    return this.timeout;
  };
  /**
   * Retrieves the base URL of the HTTP request.
   * @returns The base URL as a string.
   */
  RequestModel.prototype.getUrl = function () {
    return this.url;
  };
  /**
   * Sets the base URL of the HTTP request.
   * @param url The base URL as a string.
   */
  RequestModel.prototype.setUrl = function (url) {
    this.url = url;
    return this;
  };
  /**
   * Retrieves the scheme of the HTTP request.
   * @returns The scheme as a string.
   */
  RequestModel.prototype.getScheme = function () {
    return this.scheme;
  };
  /**
   * Sets the scheme of the HTTP request.
   * @param scheme The scheme to set (http or https).
   */
  RequestModel.prototype.setScheme = function (scheme) {
    this.scheme = scheme;
    return this;
  };
  /**
   * Retrieves the port number of the HTTP request.
   * @returns The port number as an integer.
   */
  RequestModel.prototype.getPort = function () {
    return this.port;
  };
  /**
   * Sets the port number for the HTTP request.
   * @param port The port number to set.
   */
  RequestModel.prototype.setPort = function (port) {
    this.port = port;
    return this;
  };
  /**
   * Retrieves the path of the HTTP request.
   * @returns The path as a string.
   */
  RequestModel.prototype.getPath = function () {
    return this.path;
  };
  /**
   * Sets the path of the HTTP request.
   * @param path The path to set.
   */
  RequestModel.prototype.setPath = function (path) {
    this.path = path;
    return this;
  };
  /**
   * Retrieves the retry configuration.
   * @returns The retry configuration.
   */
  RequestModel.prototype.getRetryConfig = function () {
    return __assign({}, this.retryConfig);
  };
  /**
   * Sets the retry configuration.
   * @param retryConfig The retry configuration to set.
   */
  RequestModel.prototype.setRetryConfig = function (retryConfig) {
    this.retryConfig = retryConfig;
    return this;
  };
  /**
   * Sets the event name.
   * @param eventName The event name to set.
   */
  RequestModel.prototype.setEventName = function (eventName) {
    this.eventName = eventName;
    return this;
  };
  /**
   * Retrieves the event name.
   * @returns The event name as a string.
   */
  RequestModel.prototype.getEventName = function () {
    return this.eventName;
  };
  /**
   * Sets the UUID.
   * @param uuid The UUID to set.
   */
  RequestModel.prototype.setUuid = function (uuid) {
    this.uuid = uuid;
    return this;
  };
  /**
   * Retrieves the UUID.
   * @returns The UUID as a string.
   */
  RequestModel.prototype.getUuid = function () {
    return this.uuid;
  };
  /**
   * Sets the campaign ID.
   * @param campaignId The campaign ID to set.
   */
  RequestModel.prototype.setCampaignId = function (campaignId) {
    this.campaignId = campaignId;
    return this;
  };
  /**
   * Retrieves the campaign ID.
   * @returns The campaign ID as a string.
   */
  RequestModel.prototype.getCampaignId = function () {
    return this.campaignId;
  };
  /**
   * Sets the event properties.
   * @param eventProperties The event properties to set.
   */
  RequestModel.prototype.setEventProperties = function (eventProperties) {
    this.eventProperties = eventProperties;
    return this;
  };
  /**
   * Retrieves the event properties.
  /**
   * Retrieves the event properties.
   * @returns The event properties.
   */
  RequestModel.prototype.getEventProperties = function () {
    return this.eventProperties;
  };
  /**
   * Sets the last error message.
  /**
   * Retrieves the last error message.
   * @returns The last error message.
   */
  RequestModel.prototype.getLastError = function () {
    return this.lastError;
  };
  /**
   * Sets the last error message.
  /**
   * Sets the last error message.
   * @param lastError The last error message to set.
   */
  RequestModel.prototype.setLastError = function (lastError) {
    this.lastError = (0, FunctionUtil_1.getFormattedErrorMessage)(lastError);
    return this;
  };
  /**
   * Constructs the options for the HTTP request based on the current state of the model.
   * This method is used to prepare the request options for execution.
   * @returns A record containing all relevant options for the HTTP request.
   */
  RequestModel.prototype.getOptions = function () {
    var queryParams = '';
    for (var key in this.query) {
      var queryString = "".concat(key, "=").concat(this.query[key], "&");
      queryParams += queryString;
    }
    var _a = this.url.split('/'),
      hostname = _a[0],
      collectionPrefix = _a[1];
    var options = {
      hostname: hostname
    };
    if (this.scheme) {
      options.scheme = this.scheme;
    }
    if (this.port) {
      options.port = this.port;
    }
    if (this.headers) {
      options.headers = this.headers;
    }
    if (this.method) {
      options.method = this.method;
    }
    if (this.body) {
      var postBody = JSON.stringify(this.body);
      options.headers = options.headers || {};
      options.headers['Content-Type'] = 'application/json';
      if (typeof Buffer === 'undefined') {
        options.headers['Content-Length'] = new TextEncoder().encode(postBody).length;
      } else {
        options.headers['Content-Length'] = Buffer.byteLength(postBody);
      }
      options.body = this.body;
    }
    if (this.path) {
      if (queryParams !== '') {
        options.path = this.path + '?' + queryParams || '';
      } else {
        options.path = this.path;
      }
    }
    if (collectionPrefix) {
      options.path = "/".concat(collectionPrefix) + options.path;
    }
    if (this.timeout) {
      options.timeout = this.timeout;
    }
    if (options.path.charAt(options.path.length - 1) === '&') {
      options.path = options.path.substring(0, options.path.length - 1);
    }
    options.retryConfig = this.retryConfig;
    return options;
  };
  /**
   * Retrieves the extra information of the HTTP request.
   * @returns A record of key-value pairs representing the extra information.
   */
  RequestModel.prototype.getExtraInfo = function () {
    var _this = this;
    // return eventName, uuid, campaignId if they are not null and not undefined
    return Object.fromEntries(Object.entries(this).filter(function (_a) {
      var key = _a[0],
        value = _a[1];
      return !(0, DataTypeUtil_1.isNull)(value) && !(0, DataTypeUtil_1.isUndefined)(value) && _this.whiteListedKeys.includes(key);
    }));
  };
  return RequestModel;
}();
exports.RequestModel = RequestModel;

/***/ }),

/***/ "./dist/server-unpacked/packages/network-layer/models/ResponseModel.js":
/*!*****************************************************************************!*\
  !*** ./dist/server-unpacked/packages/network-layer/models/ResponseModel.js ***!
  \*****************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.ResponseModel = void 0;
var FunctionUtil_1 = __webpack_require__(/*! ../../../utils/FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
/**
 * Represents the response model for network operations.
 * This class encapsulates details about the HTTP response including status code, headers, data, and errors.
 */
var ResponseModel = /** @class */function () {
  function ResponseModel() {}
  /**
   * Sets the status code of the response.
   * @param {number} statusCode - The HTTP status code
   */
  ResponseModel.prototype.setStatusCode = function (statusCode) {
    this.statusCode = statusCode;
  };
  /**
   * Sets the headers of the response.
   * @param {Record<string, string>} headers - The headers of the response
   */
  ResponseModel.prototype.setHeaders = function (headers) {
    this.headers = headers;
  };
  /**
   * Sets the data of the response.
   * @param {dynamic} data - The data payload of the response
   */
  ResponseModel.prototype.setData = function (data) {
    this.data = data;
  };
  /**
   * Sets the error object of the response.
   * @param {dynamic} error - The error object if the request failed
   */
  ResponseModel.prototype.setError = function (error) {
    this.error = (0, FunctionUtil_1.getFormattedErrorMessage)(error);
  };
  /**
   * Retrieves the headers of the response.
   * @returns {Record<string, string>} The headers of the response
   */
  ResponseModel.prototype.getHeaders = function () {
    return this.headers;
  };
  /**
   * Retrieves the data payload of the response.
   * @returns {dynamic} The data payload of the response
   */
  ResponseModel.prototype.getData = function () {
    return this.data;
  };
  /**
   * Retrieves the status code of the response.
   * @returns {number} The HTTP status code
   */
  ResponseModel.prototype.getStatusCode = function () {
    return this.statusCode;
  };
  /**
   * Retrieves the error object of the response.
   * @returns {dynamic} The error object if the request failed
   */
  ResponseModel.prototype.getError = function () {
    return this.error;
  };
  /**
   * Sets the total number of attempts made to send the request.
   * @param {number} totalAttempts - The total number of attempts made to send the request
   */
  ResponseModel.prototype.setTotalAttempts = function (totalAttempts) {
    this.totalAttempts = totalAttempts;
  };
  /**
   * Retrieves the total number of attempts made to send the request.
   * @returns {number} The total number of attempts made to send the request
   */
  ResponseModel.prototype.getTotalAttempts = function () {
    return this.totalAttempts;
  };
  return ResponseModel;
}();
exports.ResponseModel = ResponseModel;

/***/ }),

/***/ "./dist/server-unpacked/packages/segmentation-evaluator/constants/SurveyDslKeyPattern.js":
/*!***********************************************************************************************!*\
  !*** ./dist/server-unpacked/packages/segmentation-evaluator/constants/SurveyDslKeyPattern.js ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SURVEY_DSL_KEY_PATTERN = exports.SURVEY_EVENT_PREFIX = void 0;
var SurveyEventNameEnum_1 = __webpack_require__(/*! ../enums/SurveyEventNameEnum */ "./dist/server-unpacked/packages/segmentation-evaluator/enums/SurveyEventNameEnum.js");
/** Prefix shared by Pulse survey DSL keys and `_vwo_eventHist` event types. */
exports.SURVEY_EVENT_PREFIX = 'vwo_survey';
var SURVEY_EVENT_NAME_ALTERNATION = Object.values(SurveyEventNameEnum_1.SurveyEventNameEnum).join('|');
/**
 * Pulse survey DSL leaf: `{surveyId}_vwo_survey{Event}_{questionId}`.
 * Survey id and question id are optional.
 */
exports.SURVEY_DSL_KEY_PATTERN = new RegExp("^(?:(\\d+)_)?".concat(exports.SURVEY_EVENT_PREFIX, "(").concat(SURVEY_EVENT_NAME_ALTERNATION, ")(?:_(\\d+))?$"));

/***/ }),

/***/ "./dist/server-unpacked/packages/segmentation-evaluator/core/SegmentationManger.js":
/*!*****************************************************************************************!*\
  !*** ./dist/server-unpacked/packages/segmentation-evaluator/core/SegmentationManger.js ***!
  \*****************************************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SegmentationManager = void 0;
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
var SegmentEvaluator_1 = __webpack_require__(/*! ../evaluators/SegmentEvaluator */ "./dist/server-unpacked/packages/segmentation-evaluator/evaluators/SegmentEvaluator.js");
var GatewayServiceUtil_1 = __webpack_require__(/*! ../../../utils/GatewayServiceUtil */ "./dist/server-unpacked/utils/GatewayServiceUtil.js");
var UrlEnum_1 = __webpack_require__(/*! ../../../enums/UrlEnum */ "./dist/server-unpacked/enums/UrlEnum.js");
var ContextWingifyModel_1 = __webpack_require__(/*! ../../../models/user/ContextWingifyModel */ "./dist/server-unpacked/models/user/ContextWingifyModel.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../../../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var ApiEnum_1 = __webpack_require__(/*! ../../../enums/ApiEnum */ "./dist/server-unpacked/enums/ApiEnum.js");
var FunctionUtil_1 = __webpack_require__(/*! ../../../utils/FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
var SegmentOperandEvaluator_1 = __webpack_require__(/*! ../evaluators/SegmentOperandEvaluator */ "./dist/server-unpacked/packages/segmentation-evaluator/evaluators/SegmentOperandEvaluator.js");
var SurveyEventOperandEvaluator_1 = __webpack_require__(/*! ../evaluators/SurveyEventOperandEvaluator */ "./dist/server-unpacked/packages/segmentation-evaluator/evaluators/SurveyEventOperandEvaluator.js");
var SegmentOperatorValueEnum_1 = __webpack_require__(/*! ../enums/SegmentOperatorValueEnum */ "./dist/server-unpacked/packages/segmentation-evaluator/enums/SegmentOperatorValueEnum.js");
var SegmentationManager = /** @class */function () {
  /**
   * Constructor for SegmentationManager.
   */
  function SegmentationManager() {
    this.evaluator = new SegmentEvaluator_1.SegmentEvaluator();
  }
  /**
   * Sets the contextual data for the segmentation process.
   * @param {any} settings - The settings data.
   * @param {any} feature - The feature data including segmentation needs.
   * @param {any} context - The context data for the evaluation.
   */
  SegmentationManager.prototype.setContextualData = function (serviceContainer, feature, context) {
    return __awaiter(this, void 0, void 0, function () {
      var settings, holdouts, isGatewayServiceRequiredForHoldouts, queryParams, params, _wingify, err_1;
      return __generator(this, function (_a) {
        switch (_a.label) {
          case 0:
            this.evaluator.serviceContainer = serviceContainer; // Set settings in evaluator
            this.evaluator.context = context; // Set context in evaluator
            this.evaluator.feature = feature; // Set feature in evaluator
            this.evaluator.segmentOperandEvaluator = new SegmentOperandEvaluator_1.SegmentOperandEvaluator(serviceContainer);
            // A user can answer a survey between two getFlag calls, so drop the cached read and let this call re-read.
            this.evaluator.surveyEventStore.resetCache();
            this.evaluator.surveyEventOperandEvaluator = new SurveyEventOperandEvaluator_1.SurveyEventOperandEvaluator(serviceContainer, this.evaluator.surveyEventStore);
            // if both user agent and ip is null then we should not get data from gateway service
            if ((context === null || context === void 0 ? void 0 : context.getUserAgent()) === null && (context === null || context === void 0 ? void 0 : context.getIpAddress()) === null) {
              return [2 /*return*/];
            }
            settings = serviceContainer.getSettings();
            holdouts = settings.getHoldouts() || [];
            isGatewayServiceRequiredForHoldouts = holdouts.filter(function (holdout) {
              return holdout.getIsGatewayServiceRequired() === true;
            }).length > 0;
            if (!(feature.getIsGatewayServiceRequired() === true || isGatewayServiceRequiredForHoldouts)) return [3 /*break*/, 4];
            if (!(serviceContainer.getSettingsService().isGatewayServiceProvided && ((0, DataTypeUtil_1.isUndefined)(context.getVwo()) || context.getVwo() === null))) return [3 /*break*/, 4];
            queryParams = {};
            if (context === null || context === void 0 ? void 0 : context.getUserAgent()) {
              queryParams['userAgent'] = context.getUserAgent();
            }
            if (context === null || context === void 0 ? void 0 : context.getIpAddress()) {
              queryParams['ipAddress'] = context.getIpAddress();
            }
            _a.label = 1;
          case 1:
            _a.trys.push([1, 3,, 4]);
            params = (0, GatewayServiceUtil_1.getQueryParams)(queryParams);
            return [4 /*yield*/, (0, GatewayServiceUtil_1.getFromGatewayService)(serviceContainer, params, UrlEnum_1.UrlEnum.GET_USER_DATA, context)];
          case 2:
            _wingify = _a.sent();
            context.setVwo(new ContextWingifyModel_1.ContextWingifyModel().modelFromDictionary(_wingify));
            this.evaluator.context = context;
            return [3 /*break*/, 4];
          case 3:
            err_1 = _a.sent();
            serviceContainer.getLogManager().errorLog('ERROR_SETTING_SEGMENTATION_CONTEXT', {
              err: (0, FunctionUtil_1.getFormattedErrorMessage)(err_1)
            }, {
              an: ApiEnum_1.ApiEnum.GET_FLAG,
              uuid: context.getUuid(),
              sId: context.getSessionId()
            });
            return [3 /*break*/, 4];
          case 4:
            return [2 /*return*/];
        }
      });
    });
  };
  /**
   * Validates the segmentation against provided DSL and properties.
   * @param {Record<string, dynamic>} dsl - The segmentation DSL.
   * @param {Record<any, dynamic>} properties - The properties to validate against.
   * @param {SettingsModel} settings - The settings model.
   * @param {any} context - Optional context.
   * @returns {Promise<boolean>} True if segmentation is valid, otherwise false.
   */
  SegmentationManager.prototype.validateSegmentation = function (dsl, properties) {
    return __awaiter(this, void 0, void 0, function () {
      var _a, _b;
      return __generator(this, function (_c) {
        switch (_c.label) {
          case 0:
            // If the DSL contains any campaignVariation node but no webTestingCampaigns was provided, fail immediately.
            // This covers NOT/OR/AND wrappers too — there is no web testing data to evaluate against.
            if (this.hasCampaignVariationNode(dsl) && !((_b = (_a = this.evaluator.context) === null || _a === void 0 ? void 0 : _a.getPlatformVariables()) === null || _b === void 0 ? void 0 : _b.webTestingCampaigns)) {
              return [2 /*return*/, false];
            }
            return [4 /*yield*/, this.evaluator.isSegmentationValid(dsl, properties)];
          case 1:
            return [2 /*return*/, _c.sent()];
        }
      });
    });
  };
  /**
   * Recursively checks if any node in the DSL tree is a campaignVariation operand.
   * @param {Record<string, dynamic>} dsl - The segmentation DSL to check.
   * @returns {boolean} True if the DSL contains a campaignVariation node, otherwise false.
   */
  SegmentationManager.prototype.hasCampaignVariationNode = function (dsl) {
    if (!(0, DataTypeUtil_1.isObject)(dsl)) return false;
    for (var _i = 0, _a = Object.keys(dsl); _i < _a.length; _i++) {
      var operator = _a[_i];
      if (operator === SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.WEB_CAMPAIGN_VARIATION) return true;
      var operand = dsl[operator];
      if (Array.isArray(operand)) {
        for (var _b = 0, operand_1 = operand; _b < operand_1.length; _b++) {
          var subDsl = operand_1[_b];
          if (this.hasCampaignVariationNode(subDsl)) return true;
        }
      } else if ((0, DataTypeUtil_1.isObject)(operand)) {
        if (this.hasCampaignVariationNode(operand)) return true;
      }
    }
    return false;
  };
  return SegmentationManager;
}();
exports.SegmentationManager = SegmentationManager;

/***/ }),

/***/ "./dist/server-unpacked/packages/segmentation-evaluator/enums/SegmentOperandRegexEnum.js":
/*!***********************************************************************************************!*\
  !*** ./dist/server-unpacked/packages/segmentation-evaluator/enums/SegmentOperandRegexEnum.js ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SegmentOperandRegexEnum = void 0;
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
var SegmentOperandRegexEnum;
(function (SegmentOperandRegexEnum) {
  SegmentOperandRegexEnum["LOWER"] = "^lower";
  SegmentOperandRegexEnum["LOWER_MATCH"] = "^lower\\((.*)\\)";
  SegmentOperandRegexEnum["WILDCARD"] = "^wildcard";
  SegmentOperandRegexEnum["WILDCARD_MATCH"] = "^wildcard\\((.*)\\)";
  SegmentOperandRegexEnum["REGEX"] = "^regex";
  SegmentOperandRegexEnum["REGEX_MATCH"] = "^regex\\((.*)\\)";
  SegmentOperandRegexEnum["STARTING_STAR"] = "^\\*";
  SegmentOperandRegexEnum["ENDING_STAR"] = "\\*$";
  SegmentOperandRegexEnum["GREATER_THAN_MATCH"] = "^gt\\((\\d+(?:\\.\\d+)*|\\.\\d+)\\)";
  SegmentOperandRegexEnum["GREATER_THAN_EQUAL_TO_MATCH"] = "^gte\\((\\d+(?:\\.\\d+)*|\\.\\d+)\\)";
  SegmentOperandRegexEnum["LESS_THAN_MATCH"] = "^lt\\((\\d+(?:\\.\\d+)*|\\.\\d+)\\)";
  SegmentOperandRegexEnum["LESS_THAN_EQUAL_TO_MATCH"] = "^lte\\((\\d+(?:\\.\\d+)*|\\.\\d+)\\)";
})(SegmentOperandRegexEnum || (exports.SegmentOperandRegexEnum = SegmentOperandRegexEnum = {}));

/***/ }),

/***/ "./dist/server-unpacked/packages/segmentation-evaluator/enums/SegmentOperandValueEnum.js":
/*!***********************************************************************************************!*\
  !*** ./dist/server-unpacked/packages/segmentation-evaluator/enums/SegmentOperandValueEnum.js ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SegmentOperandValueEnum = void 0;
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
var SegmentOperandValueEnum;
(function (SegmentOperandValueEnum) {
  SegmentOperandValueEnum[SegmentOperandValueEnum["LOWER_VALUE"] = 1] = "LOWER_VALUE";
  SegmentOperandValueEnum[SegmentOperandValueEnum["STARTING_ENDING_STAR_VALUE"] = 2] = "STARTING_ENDING_STAR_VALUE";
  SegmentOperandValueEnum[SegmentOperandValueEnum["STARTING_STAR_VALUE"] = 3] = "STARTING_STAR_VALUE";
  SegmentOperandValueEnum[SegmentOperandValueEnum["ENDING_STAR_VALUE"] = 4] = "ENDING_STAR_VALUE";
  SegmentOperandValueEnum[SegmentOperandValueEnum["REGEX_VALUE"] = 5] = "REGEX_VALUE";
  SegmentOperandValueEnum[SegmentOperandValueEnum["EQUAL_VALUE"] = 6] = "EQUAL_VALUE";
  SegmentOperandValueEnum[SegmentOperandValueEnum["GREATER_THAN_VALUE"] = 7] = "GREATER_THAN_VALUE";
  SegmentOperandValueEnum[SegmentOperandValueEnum["GREATER_THAN_EQUAL_TO_VALUE"] = 8] = "GREATER_THAN_EQUAL_TO_VALUE";
  SegmentOperandValueEnum[SegmentOperandValueEnum["LESS_THAN_VALUE"] = 9] = "LESS_THAN_VALUE";
  SegmentOperandValueEnum[SegmentOperandValueEnum["LESS_THAN_EQUAL_TO_VALUE"] = 10] = "LESS_THAN_EQUAL_TO_VALUE";
})(SegmentOperandValueEnum || (exports.SegmentOperandValueEnum = SegmentOperandValueEnum = {}));

/***/ }),

/***/ "./dist/server-unpacked/packages/segmentation-evaluator/enums/SegmentOperatorValueEnum.js":
/*!************************************************************************************************!*\
  !*** ./dist/server-unpacked/packages/segmentation-evaluator/enums/SegmentOperatorValueEnum.js ***!
  \************************************************************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SegmentOperatorValueEnum = void 0;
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
var SegmentOperatorValueEnum;
(function (SegmentOperatorValueEnum) {
  SegmentOperatorValueEnum["AND"] = "and";
  SegmentOperatorValueEnum["NOT"] = "not";
  SegmentOperatorValueEnum["OR"] = "or";
  SegmentOperatorValueEnum["CUSTOM_VARIABLE"] = "custom_variable";
  SegmentOperatorValueEnum["USER"] = "user";
  SegmentOperatorValueEnum["COUNTRY"] = "country";
  SegmentOperatorValueEnum["REGION"] = "region";
  SegmentOperatorValueEnum["CITY"] = "city";
  SegmentOperatorValueEnum["OPERATING_SYSTEM"] = "os";
  SegmentOperatorValueEnum["DEVICE_TYPE"] = "device_type";
  SegmentOperatorValueEnum["DEVICE"] = "device";
  SegmentOperatorValueEnum["BROWSER_AGENT"] = "browser_string";
  SegmentOperatorValueEnum["UA"] = "ua";
  SegmentOperatorValueEnum["FEATURE_ID"] = "featureId";
  SegmentOperatorValueEnum["IP"] = "ip_address";
  SegmentOperatorValueEnum["BROWSER_VERSION"] = "browser_version";
  SegmentOperatorValueEnum["OS_VERSION"] = "os_version";
  // Pre-segment on Web Testing campaign/variation assignment.
  SegmentOperatorValueEnum["WEB_CAMPAIGN_VARIATION"] = "campaignVariation";
})(SegmentOperatorValueEnum || (exports.SegmentOperatorValueEnum = SegmentOperatorValueEnum = {}));

/***/ }),

/***/ "./dist/server-unpacked/packages/segmentation-evaluator/enums/SurveyEventNameEnum.js":
/*!*******************************************************************************************!*\
  !*** ./dist/server-unpacked/packages/segmentation-evaluator/enums/SurveyEventNameEnum.js ***!
  \*******************************************************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SurveyEventNameEnum = void 0;
/** Event names that appear in Pulse survey DSL keys, after `vwo_survey`. */
var SurveyEventNameEnum;
(function (SurveyEventNameEnum) {
  SurveyEventNameEnum["DISPLAYED"] = "Displayed";
  SurveyEventNameEnum["ATTEMPTED"] = "Attempted";
  SurveyEventNameEnum["COMPLETED"] = "Completed";
  SurveyEventNameEnum["CLOSED"] = "Closed";
  SurveyEventNameEnum["REACHED_THANKYOU"] = "ReachedThankyou";
  SurveyEventNameEnum["QUESTION_DISPLAYED"] = "QuestionDisplayed";
  SurveyEventNameEnum["QUESTION_ATTEMPTED"] = "QuestionAttempted";
  SurveyEventNameEnum["QUESTION_SUBMITTED"] = "QuestionSubmitted";
})(SurveyEventNameEnum || (exports.SurveyEventNameEnum = SurveyEventNameEnum = {}));

/***/ }),

/***/ "./dist/server-unpacked/packages/segmentation-evaluator/evaluators/SegmentEvaluator.js":
/*!*********************************************************************************************!*\
  !*** ./dist/server-unpacked/packages/segmentation-evaluator/evaluators/SegmentEvaluator.js ***!
  \*********************************************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SegmentEvaluator = void 0;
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
var StorageDecorator_1 = __webpack_require__(/*! ../../../decorators/StorageDecorator */ "./dist/server-unpacked/decorators/StorageDecorator.js");
var StorageService_1 = __webpack_require__(/*! ../../../services/StorageService */ "./dist/server-unpacked/services/StorageService.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../../../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var SegmentOperatorValueEnum_1 = __webpack_require__(/*! ../enums/SegmentOperatorValueEnum */ "./dist/server-unpacked/packages/segmentation-evaluator/enums/SegmentOperatorValueEnum.js");
var SegmentUtil_1 = __webpack_require__(/*! ../utils/SegmentUtil */ "./dist/server-unpacked/packages/segmentation-evaluator/utils/SegmentUtil.js");
var SurveyEventOperandEvaluator_1 = __webpack_require__(/*! ./SurveyEventOperandEvaluator */ "./dist/server-unpacked/packages/segmentation-evaluator/evaluators/SurveyEventOperandEvaluator.js");
var SurveySegmentDslAdapter_1 = __webpack_require__(/*! ./SurveySegmentDslAdapter */ "./dist/server-unpacked/packages/segmentation-evaluator/evaluators/SurveySegmentDslAdapter.js");
var SurveyEventStoreUtil_1 = __webpack_require__(/*! ../utils/SurveyEventStoreUtil */ "./dist/server-unpacked/packages/segmentation-evaluator/utils/SurveyEventStoreUtil.js");
var ApiEnum_1 = __webpack_require__(/*! ../../../enums/ApiEnum */ "./dist/server-unpacked/enums/ApiEnum.js");
var FunctionUtil_1 = __webpack_require__(/*! ../../../utils/FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
var PulsePreSegmentationUtil_1 = __webpack_require__(/*! ../../../utils/PulsePreSegmentationUtil */ "./dist/server-unpacked/utils/PulsePreSegmentationUtil.js");
var SegmentEvaluator = /** @class */function () {
  function SegmentEvaluator() {
    this.surveyEventStore = new SurveyEventStoreUtil_1.SurveyEventStore();
  }
  /**
   * Validates if the segmentation defined in the DSL is applicable based on the provided properties.
   * @param dsl The domain-specific language defining the segmentation rules.
   * @param properties The properties against which the DSL rules are evaluated.
   * @returns A Promise resolving to a boolean indicating if the segmentation is valid.
   */
  SegmentEvaluator.prototype.isSegmentationValid = function (dsl, properties) {
    return __awaiter(this, void 0, void 0, function () {
      var surveyOperand, _a, key, value, operator, subDsl, _b, customVariableSurveyResult;
      return __generator(this, function (_c) {
        switch (_c.label) {
          case 0:
            surveyOperand = SurveySegmentDslAdapter_1.SurveySegmentDslAdapter.normalizeToSurveyOperand(dsl);
            if (surveyOperand) {
              return [2 /*return*/, this.evaluateSurveyOperand(surveyOperand) === true];
            }
            _a = (0, SegmentUtil_1.getKeyValue)(dsl), key = _a.key, value = _a.value;
            operator = key;
            subDsl = value;
            _b = operator;
            switch (_b) {
              case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.NOT:
                return [3 /*break*/, 1];
              case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.AND:
                return [3 /*break*/, 3];
              case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.OR:
                return [3 /*break*/, 5];
              case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.CUSTOM_VARIABLE:
                return [3 /*break*/, 7];
              case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.USER:
                return [3 /*break*/, 9];
              case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.UA:
                return [3 /*break*/, 10];
              case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.IP:
                return [3 /*break*/, 11];
              case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.BROWSER_VERSION:
                return [3 /*break*/, 12];
              case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.OS_VERSION:
                return [3 /*break*/, 13];
              case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.WEB_CAMPAIGN_VARIATION:
                return [3 /*break*/, 14];
            }
            return [3 /*break*/, 15];
          case 1:
            return [4 /*yield*/, this.isSegmentationValid(subDsl, properties)];
          case 2:
            return [2 /*return*/, !_c.sent()];
          case 3:
            return [4 /*yield*/, this.every(subDsl, properties)];
          case 4:
            return [2 /*return*/, _c.sent()];
          case 5:
            return [4 /*yield*/, this.some(subDsl, properties)];
          case 6:
            return [2 /*return*/, _c.sent()];
          case 7:
            customVariableSurveyResult = this.evaluateSurveyOperand(subDsl);
            if (customVariableSurveyResult !== null) {
              return [2 /*return*/, customVariableSurveyResult];
            }
            return [4 /*yield*/, this.segmentOperandEvaluator.evaluateCustomVariableDSL(subDsl, properties, this.context)];
          case 8:
            return [2 /*return*/, _c.sent()];
          case 9:
            return [2 /*return*/, this.segmentOperandEvaluator.evaluateUserDSL(subDsl, properties)];
          case 10:
            return [2 /*return*/, this.segmentOperandEvaluator.evaluateUserAgentDSL(subDsl, this.context)];
          case 11:
            return [2 /*return*/, this.segmentOperandEvaluator.evaluateStringOperandDSL(subDsl, this.context, SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.IP)];
          case 12:
            return [2 /*return*/, this.segmentOperandEvaluator.evaluateStringOperandDSL(subDsl, this.context, SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.BROWSER_VERSION)];
          case 13:
            return [2 /*return*/, this.segmentOperandEvaluator.evaluateStringOperandDSL(subDsl, this.context, SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.OS_VERSION)];
          case 14:
            return [2 /*return*/, this.segmentOperandEvaluator.evaluateCampaignVariationDSL(subDsl, this.context)];
          case 15:
            return [2 /*return*/, false];
        }
      });
    });
  };
  /**
   * Evaluates if any of the DSL nodes are valid using the OR logic.
   * @param dslNodes Array of DSL nodes to evaluate.
   * @param customVariables Custom variables provided for evaluation.
   * @returns A Promise resolving to a boolean indicating if any of the nodes are valid.
   */
  SegmentEvaluator.prototype.some = function (dslNodes, customVariables) {
    return __awaiter(this, void 0, void 0, function () {
      var uaParserMap, keyCount, isUaParser, _i, dslNodes_1, dsl, _loop_1, this_1, _a, _b, _c, _d, key, state_1, uaParserResult, err_1;
      return __generator(this, function (_e) {
        switch (_e.label) {
          case 0:
            uaParserMap = {};
            keyCount = 0;
            isUaParser = false;
            _i = 0, dslNodes_1 = dslNodes;
            _e.label = 1;
          case 1:
            if (!(_i < dslNodes_1.length)) return [3 /*break*/, 12];
            dsl = dslNodes_1[_i];
            _loop_1 = function (key) {
              var value, valuesArray, featureIdObject, featureIdKey_1, featureIdValue, features, feature, featureKey, result;
              return __generator(this, function (_f) {
                switch (_f.label) {
                  case 0:
                    // Check for user agent related keys
                    if (key === SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.OPERATING_SYSTEM || key === SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.BROWSER_AGENT || key === SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.DEVICE_TYPE || key === SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.DEVICE) {
                      isUaParser = true;
                      value = dsl[key];
                      if (!uaParserMap[key]) {
                        uaParserMap[key] = [];
                      }
                      valuesArray = Array.isArray(value) ? value : [value];
                      valuesArray.forEach(function (val) {
                        if (typeof val === 'string') {
                          uaParserMap[key].push(val);
                        }
                      });
                      keyCount++; // Increment count of keys encountered
                    }
                    if (!(key === SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.FEATURE_ID)) return [3 /*break*/, 3];
                    featureIdObject = dsl[key];
                    featureIdKey_1 = Object.keys(featureIdObject)[0];
                    featureIdValue = featureIdObject[featureIdKey_1];
                    if (!(featureIdValue === 'on' || featureIdValue === 'off')) return [3 /*break*/, 3];
                    features = this_1.serviceContainer.getSettings().getFeatures();
                    feature = features.find(function (feature) {
                      return feature.getId() === parseInt(featureIdKey_1);
                    });
                    if (!feature) return [3 /*break*/, 2];
                    featureKey = feature.getKey();
                    return [4 /*yield*/, this_1.checkInUserStorage(this_1.serviceContainer.getSettings(), featureKey, this_1.context)];
                  case 1:
                    result = _f.sent();
                    // if the result is false, then we need to return true as feature is not present in the user storage
                    if (featureIdValue === 'off') {
                      return [2 /*return*/, {
                        value: !result
                      }];
                    }
                    return [2 /*return*/, {
                      value: result
                    }];
                  case 2:
                    this_1.serviceContainer.getLogManager().errorLog('FEATURE_NOT_FOUND_WITH_ID', {
                      featureId: featureIdKey_1
                    }, {
                      an: ApiEnum_1.ApiEnum.GET_FLAG,
                      uuid: this_1.context.getUuid(),
                      sId: this_1.context.getSessionId()
                    });
                    return [2 /*return*/, {
                      value: null
                    }];
                  case 3:
                    return [2 /*return*/];
                }
              });
            };
            this_1 = this;
            _a = dsl;
            _b = [];
            for (_c in _a) _b.push(_c);
            _d = 0;
            _e.label = 2;
          case 2:
            if (!(_d < _b.length)) return [3 /*break*/, 5];
            _c = _b[_d];
            if (!(_c in _a)) return [3 /*break*/, 4];
            key = _c;
            return [5 /*yield**/, _loop_1(key)];
          case 3:
            state_1 = _e.sent();
            if (typeof state_1 === "object") return [2 /*return*/, state_1.value];
            _e.label = 4;
          case 4:
            _d++;
            return [3 /*break*/, 2];
          case 5:
            if (!(isUaParser && keyCount === dslNodes.length)) return [3 /*break*/, 9];
            _e.label = 6;
          case 6:
            _e.trys.push([6, 8,, 9]);
            return [4 /*yield*/, this.checkUserAgentParser(uaParserMap)];
          case 7:
            uaParserResult = _e.sent();
            return [2 /*return*/, uaParserResult];
          case 8:
            err_1 = _e.sent();
            this.serviceContainer.getLogManager().errorLog('USER_AGENT_VALIDATION_ERROR', {
              err: (0, FunctionUtil_1.getFormattedErrorMessage)(err_1)
            }, {
              an: ApiEnum_1.ApiEnum.GET_FLAG,
              uuid: this.context.getUuid(),
              sId: this.context.getSessionId()
            });
            return [3 /*break*/, 9];
          case 9:
            return [4 /*yield*/, this.isSegmentationValid(dsl, customVariables)];
          case 10:
            // Recursively check each DSL node
            if (_e.sent()) {
              return [2 /*return*/, true];
            }
            _e.label = 11;
          case 11:
            _i++;
            return [3 /*break*/, 1];
          case 12:
            return [2 /*return*/, false];
        }
      });
    });
  };
  /**
   * Evaluates all DSL nodes using the AND logic.
   * @param dslNodes Array of DSL nodes to evaluate.
   * @param customVariables Custom variables provided for evaluation.
   * @returns A Promise resolving to a boolean indicating if all nodes are valid.
   */
  SegmentEvaluator.prototype.every = function (dslNodes, customVariables) {
    return __awaiter(this, void 0, void 0, function () {
      var locationMap, _i, dslNodes_2, dsl, segmentResult, res;
      return __generator(this, function (_a) {
        switch (_a.label) {
          case 0:
            locationMap = {};
            _i = 0, dslNodes_2 = dslNodes;
            _a.label = 1;
          case 1:
            if (!(_i < dslNodes_2.length)) return [3 /*break*/, 7];
            dsl = dslNodes_2[_i];
            if (!(SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.COUNTRY in dsl || SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.REGION in dsl || SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.CITY in dsl)) return [3 /*break*/, 4];
            this.addLocationValuesToMap(dsl, locationMap);
            if (!(Object.keys(locationMap).length === dslNodes.length)) return [3 /*break*/, 3];
            return [4 /*yield*/, this.checkLocationPreSegmentation(locationMap)];
          case 2:
            segmentResult = _a.sent();
            return [2 /*return*/, segmentResult];
          case 3:
            return [3 /*break*/, 6];
          case 4:
            return [4 /*yield*/, this.isSegmentationValid(dsl, customVariables)];
          case 5:
            res = _a.sent();
            if (!res) {
              return [2 /*return*/, false];
            }
            _a.label = 6;
          case 6:
            _i++;
            return [3 /*break*/, 1];
          case 7:
            return [2 /*return*/, true];
        }
      });
    });
  };
  /**
   * Adds location values from a DSL node to a map.
   * @param dsl DSL node containing location data.
   * @param locationMap Map to store location data.
   */
  SegmentEvaluator.prototype.addLocationValuesToMap = function (dsl, locationMap) {
    // Add country, region, and city information to the location map if present
    if (SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.COUNTRY in dsl) {
      locationMap[SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.COUNTRY] = dsl[SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.COUNTRY];
    }
    if (SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.REGION in dsl) {
      locationMap[SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.REGION] = dsl[SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.REGION];
    }
    if (SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.CITY in dsl) {
      locationMap[SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.CITY] = dsl[SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.CITY];
    }
  };
  /**
   * Checks if the user's location matches the expected location criteria.
   * @param locationMap Map of expected location values.
   * @returns A Promise resolving to a boolean indicating if the location matches.
   */
  SegmentEvaluator.prototype.checkLocationPreSegmentation = function (locationMap) {
    return __awaiter(this, void 0, void 0, function () {
      var _a, _b, _c, _d, _e, _f, _g, _h, _j;
      return __generator(this, function (_k) {
        // Ensure user's IP address is available
        if (((_a = this.context) === null || _a === void 0 ? void 0 : _a.getIpAddress()) === undefined && typeof process !== 'undefined') {
          this.serviceContainer.getLogManager().errorLog('INVALID_IP_ADDRESS_IN_CONTEXT_FOR_PRE_SEGMENTATION', {}, {
            an: ApiEnum_1.ApiEnum.GET_FLAG,
            uuid: this.context.getUuid(),
            sId: this.context.getSessionId()
          });
          return [2 /*return*/, false];
        }
        // Check if location data is available and matches the expected values
        if (!((_c = (_b = this.context) === null || _b === void 0 ? void 0 : _b.getVwo()) === null || _c === void 0 ? void 0 : _c.getLocation()) || ((_e = (_d = this.context) === null || _d === void 0 ? void 0 : _d.getVwo()) === null || _e === void 0 ? void 0 : _e.getLocation()) === undefined || ((_g = (_f = this.context) === null || _f === void 0 ? void 0 : _f.getVwo()) === null || _g === void 0 ? void 0 : _g.getLocation()) === null) {
          return [2 /*return*/, false];
        }
        return [2 /*return*/, this.valuesMatch(locationMap, (_j = (_h = this.context) === null || _h === void 0 ? void 0 : _h.getVwo()) === null || _j === void 0 ? void 0 : _j.getLocation())];
      });
    });
  };
  /**
   * Checks if the user's device information matches the expected criteria.
   * @param uaParserMap Map of expected user agent values.
   * @returns A Promise resolving to a boolean indicating if the user agent matches.
   */
  SegmentEvaluator.prototype.checkUserAgentParser = function (uaParserMap) {
    return __awaiter(this, void 0, void 0, function () {
      var _a, _b, _c, _d, _e, _f, _g, _h;
      return __generator(this, function (_j) {
        // Ensure user's user agent is available
        if (!((_a = this.context) === null || _a === void 0 ? void 0 : _a.getUserAgent()) || ((_b = this.context) === null || _b === void 0 ? void 0 : _b.getUserAgent()) === undefined) {
          this.serviceContainer.getLogManager().errorLog('INVALID_USER_AGENT_IN_CONTEXT_FOR_PRE_SEGMENTATION', {}, {
            an: ApiEnum_1.ApiEnum.GET_FLAG,
            uuid: this.context.getUuid(),
            sId: this.context.getSessionId()
          });
          return [2 /*return*/, false];
        }
        // Check if user agent data is available and matches the expected values
        if (!((_d = (_c = this.context) === null || _c === void 0 ? void 0 : _c.getVwo()) === null || _d === void 0 ? void 0 : _d.getUaInfo()) || ((_f = (_e = this.context) === null || _e === void 0 ? void 0 : _e.getVwo()) === null || _f === void 0 ? void 0 : _f.getUaInfo()) === undefined) {
          return [2 /*return*/, false];
        }
        return [2 /*return*/, this.checkValuePresent(uaParserMap, (_h = (_g = this.context) === null || _g === void 0 ? void 0 : _g.getVwo()) === null || _h === void 0 ? void 0 : _h.getUaInfo())];
      });
    });
  };
  /**
   * Checks if the feature is enabled for the user by querying the storage.
   * @param settings The settings model containing configuration.
   * @param featureKey The key of the feature to check.
   * @param user The user object to check against.
   * @returns A Promise resolving to a boolean indicating if the feature is enabled for the user.
   */
  SegmentEvaluator.prototype.checkInUserStorage = function (settings, featureKey, context) {
    return __awaiter(this, void 0, void 0, function () {
      var storageService, storedData;
      return __generator(this, function (_a) {
        switch (_a.label) {
          case 0:
            storageService = new StorageService_1.StorageService(this.serviceContainer);
            return [4 /*yield*/, new StorageDecorator_1.StorageDecorator().getFeatureFromStorage(featureKey, context, storageService, this.serviceContainer)];
          case 1:
            storedData = _a.sent();
            // Check if the stored data is an object and not empty
            if ((0, DataTypeUtil_1.isObject)(storedData) && Object.keys(storedData).length > 0) {
              return [2 /*return*/, true];
            } else {
              return [2 /*return*/, false];
            }
            return [2 /*return*/];
        }
      });
    });
  };
  /**
   * Checks if the actual values match the expected values specified in the map.
   * @param expectedMap A map of expected values for different keys.
   * @param actualMap A map of actual values to compare against.
   * @returns A Promise resolving to a boolean indicating if all actual values match the expected values.
   */
  SegmentEvaluator.prototype.checkValuePresent = function (expectedMap, actualMap) {
    return __awaiter(this, void 0, void 0, function () {
      var _loop_2, key, state_2;
      return __generator(this, function (_a) {
        _loop_2 = function (key) {
          if (Object.prototype.hasOwnProperty.call(expectedMap, key)) {
            var expectedValues_2 = expectedMap[key];
            // convert expected values to lowercase
            expectedValues_2.forEach(function (value, index) {
              expectedValues_2[index] = value.toLowerCase();
            });
            var actualValue = actualMap[key];
            // Handle wildcard patterns for all keys
            for (var _i = 0, expectedValues_1 = expectedValues_2; _i < expectedValues_1.length; _i++) {
              var val = expectedValues_1[_i];
              // Check if the value is a wildcard pattern and matches the actual value using regex
              if (val.startsWith('wildcard(') && val.endsWith(')')) {
                // Extract pattern from wildcard string
                var wildcardPattern = val.slice(9, -1);
                // Convert wildcard pattern to regex and check if it matches the actual value
                var regex = new RegExp(wildcardPattern.replace(/\*/g, '.*'), 'i'); // Convert wildcard pattern to regex, 'i' for case-insensitive
                // Check if the actual value matches the regex pattern for the key
                if (regex.test(actualValue)) {
                  return {
                    value: true
                  };
                }
              }
            }
            // this will be checked for all cases where wildcard is not present
            if (expectedValues_2.includes(actualValue === null || actualValue === void 0 ? void 0 : actualValue.toLowerCase())) {
              return {
                value: true
              };
            }
          }
        };
        for (key in actualMap) {
          state_2 = _loop_2(key);
          if (typeof state_2 === "object") return [2 /*return*/, state_2.value];
        }
        return [2 /*return*/, false]; // No matches found
      });
    });
  };
  /**
   * Compares expected location values with user's location to determine a match.
   * @param expectedLocationMap A map of expected location values.
   * @param userLocation The user's actual location.
   * @returns A boolean indicating if the user's location matches the expected values.
   */
  SegmentEvaluator.prototype.valuesMatch = function (expectedLocationMap, userLocation) {
    return __awaiter(this, void 0, void 0, function () {
      var _i, _a, _b, key, value, normalizedValue1, normalizedValue2;
      return __generator(this, function (_c) {
        for (_i = 0, _a = Object.entries(expectedLocationMap); _i < _a.length; _i++) {
          _b = _a[_i], key = _b[0], value = _b[1];
          if (key in userLocation) {
            normalizedValue1 = this.normalizeValue(value);
            normalizedValue2 = this.normalizeValue(userLocation[key]);
            if (normalizedValue1 !== normalizedValue2) {
              return [2 /*return*/, false];
            }
          } else {
            return [2 /*return*/, false];
          }
        }
        return [2 /*return*/, true]; // If all values match, return true
      });
    });
  };
  /**
   * Normalizes a value to a consistent format for comparison.
   * @param value The value to normalize.
   * @returns The normalized value.
   */
  SegmentEvaluator.prototype.normalizeValue = function (value) {
    if (value === null || value === undefined) {
      return null;
    }
    // Remove quotes and trim whitespace
    return value.toString().replace(/^"|"$/g, '').trim();
  };
  /**
   * Evaluates a Pulse survey operand against SmartCode localStorage events.
   * @param surveyOperand - Bare or custom_variable survey `{ key: value }` leaf.
   * @returns {boolean | null} Match result, or null when the operand is not a survey key.
   */
  SegmentEvaluator.prototype.evaluateSurveyOperand = function (surveyOperand) {
    var _a, _b, _c;
    if (!SurveyEventOperandEvaluator_1.SurveyEventOperandEvaluator.isSurveyEventKey(Object.keys(surveyOperand || {})[0] || '')) {
      return null;
    }
    // Checked per leaf against the evaluated user's uuid, not a flag set earlier in getFlag:
    // parallel getFlag calls share this evaluator and would overwrite such a flag across awaits.
    var isPulsePreSegmentEnabled = ((_b = (_a = this.serviceContainer) === null || _a === void 0 ? void 0 : _a.getWingifyOptions()) === null || _b === void 0 ? void 0 : _b.isPulsePreSegmentEnabled) === true;
    if (!isPulsePreSegmentEnabled || !(0, PulsePreSegmentationUtil_1.isPulseVisitorVerified)((_c = this.context) === null || _c === void 0 ? void 0 : _c.getUuid())) {
      return false;
    }
    // if the surveyEventOperandEvaluator is not set, then create a new instance
    if (!this.surveyEventOperandEvaluator && this.serviceContainer) {
      this.surveyEventOperandEvaluator = new SurveyEventOperandEvaluator_1.SurveyEventOperandEvaluator(this.serviceContainer, this.surveyEventStore);
    }
    if (!this.surveyEventOperandEvaluator) {
      return false;
    }
    // evaluate the survey operand
    return this.surveyEventOperandEvaluator.evaluate(surveyOperand);
  };
  return SegmentEvaluator;
}();
exports.SegmentEvaluator = SegmentEvaluator;

/***/ }),

/***/ "./dist/server-unpacked/packages/segmentation-evaluator/evaluators/SegmentOperandEvaluator.js":
/*!****************************************************************************************************!*\
  !*** ./dist/server-unpacked/packages/segmentation-evaluator/evaluators/SegmentOperandEvaluator.js ***!
  \****************************************************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SegmentOperandEvaluator = void 0;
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
var SegmentUtil_1 = __webpack_require__(/*! ../utils/SegmentUtil */ "./dist/server-unpacked/packages/segmentation-evaluator/utils/SegmentUtil.js");
var WebTestingSegmentUtil_1 = __webpack_require__(/*! ../utils/WebTestingSegmentUtil */ "./dist/server-unpacked/packages/segmentation-evaluator/utils/WebTestingSegmentUtil.js");
var SegmentOperandValueEnum_1 = __webpack_require__(/*! ../enums/SegmentOperandValueEnum */ "./dist/server-unpacked/packages/segmentation-evaluator/enums/SegmentOperandValueEnum.js");
var SegmentOperandRegexEnum_1 = __webpack_require__(/*! ../enums/SegmentOperandRegexEnum */ "./dist/server-unpacked/packages/segmentation-evaluator/enums/SegmentOperandRegexEnum.js");
var SegmentOperatorValueEnum_1 = __webpack_require__(/*! ../enums/SegmentOperatorValueEnum */ "./dist/server-unpacked/packages/segmentation-evaluator/enums/SegmentOperatorValueEnum.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../../../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var GatewayServiceUtil_1 = __webpack_require__(/*! ../../../utils/GatewayServiceUtil */ "./dist/server-unpacked/utils/GatewayServiceUtil.js");
var UrlEnum_1 = __webpack_require__(/*! ../../../enums/UrlEnum */ "./dist/server-unpacked/enums/UrlEnum.js");
var ApiEnum_1 = __webpack_require__(/*! ../../../enums/ApiEnum */ "./dist/server-unpacked/enums/ApiEnum.js");
var FunctionUtil_1 = __webpack_require__(/*! ../../../utils/FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
/**
 * SegmentOperandEvaluator class provides methods to evaluate different types of DSL (Domain Specific Language)
 * expressions based on the segment conditions defined for custom variables, user IDs, and user agents.
 */
var SegmentOperandEvaluator = /** @class */function () {
  function SegmentOperandEvaluator(serviceContainer) {
    this.serviceContainer = serviceContainer;
  }
  /**
   * Evaluates a custom variable DSL expression.
   * @param {Record<string, dynamic>} dslOperandValue - The DSL expression for the custom variable.
   * @param {Record<string, dynamic>} properties - The properties object containing the actual values to be matched against.
   * @returns {Promise<boolean>} - A promise that resolves to a boolean indicating if the DSL condition is met.
   */
  SegmentOperandEvaluator.prototype.evaluateCustomVariableDSL = function (dslOperandValue, properties, context) {
    return __awaiter(this, void 0, void 0, function () {
      var _a, key, value, operandKey, operand, listIdRegex, match, tagValue, attributeValue, listId, queryParamsObj, res, error_1, tagValue, _b, operandType, operandValue, processedValues;
      return __generator(this, function (_c) {
        switch (_c.label) {
          case 0:
            _a = (0, SegmentUtil_1.getKeyValue)(dslOperandValue), key = _a.key, value = _a.value;
            operandKey = key;
            operand = value;
            // Check if the property exists
            if (!Object.prototype.hasOwnProperty.call(properties, operandKey)) {
              return [2 /*return*/, false];
            }
            if (!operand.includes('inlist')) return [3 /*break*/, 5];
            listIdRegex = /inlist\(([^)]+)\)/;
            match = operand.match(listIdRegex);
            if (!match || match.length < 2) {
              this.serviceContainer.getLogManager().errorLog('INVALID_ATTRIBUTE_LIST_FORMAT', {}, {
                an: ApiEnum_1.ApiEnum.GET_FLAG,
                uuid: context.getUuid(),
                sId: context.getSessionId()
              });
              return [2 /*return*/, false];
            }
            tagValue = properties[operandKey];
            attributeValue = this.preProcessTagValue(tagValue);
            listId = match[1];
            queryParamsObj = {
              attribute: attributeValue,
              listId: listId
            };
            _c.label = 1;
          case 1:
            _c.trys.push([1, 3,, 4]);
            return [4 /*yield*/, (0, GatewayServiceUtil_1.getFromGatewayService)(this.serviceContainer, queryParamsObj, UrlEnum_1.UrlEnum.ATTRIBUTE_CHECK, context)];
          case 2:
            res = _c.sent();
            if (!res || res === undefined || res === 'false' || res.status === 0) {
              return [2 /*return*/, false];
            }
            return [2 /*return*/, res];
          case 3:
            error_1 = _c.sent();
            this.serviceContainer.getLogManager().errorLog('ERROR_FETCHING_DATA_FROM_GATEWAY', {
              err: (0, FunctionUtil_1.getFormattedErrorMessage)(error_1)
            }, {
              an: ApiEnum_1.ApiEnum.GET_FLAG,
              uuid: context.getUuid(),
              sId: context.getSessionId()
            });
            return [2 /*return*/, false];
          case 4:
            return [3 /*break*/, 6];
          case 5:
            tagValue = properties[operandKey];
            tagValue = this.preProcessTagValue(tagValue);
            _b = this.preProcessOperandValue(operand), operandType = _b.operandType, operandValue = _b.operandValue;
            processedValues = this.processValues(operandValue, tagValue);
            tagValue = processedValues.tagValue;
            return [2 /*return*/, this.extractResult(operandType, processedValues.operandValue, tagValue)];
          case 6:
            return [2 /*return*/];
        }
      });
    });
  };
  /**
   * Evaluates a user DSL expression to check if a user ID is in a specified list.
   * @param {Record<string, any>} dslOperandValue - The DSL expression containing user IDs.
   * @param {Record<string, dynamic>} properties - The properties object containing the actual user ID to check.
   * @returns {boolean} - True if the user ID is in the list, otherwise false.
   */
  SegmentOperandEvaluator.prototype.evaluateUserDSL = function (dslOperandValue, properties) {
    var _a;
    var userId = (_a = properties._wingifyUserId) !== null && _a !== void 0 ? _a : properties._vwoUserId;
    var users = dslOperandValue.split(',');
    for (var i = 0; i < users.length; i++) {
      if (users[i].trim() == userId) {
        return true;
      }
    }
    return false;
  };
  /**
   * Evaluates a user agent DSL expression.
   * @param {Record<string, any>} dslOperandValue - The DSL expression for the user agent.
   * @param {any} context - The context object containing the user agent string.
   * @returns {boolean} - True if the user agent matches the DSL condition, otherwise false.
   */
  SegmentOperandEvaluator.prototype.evaluateUserAgentDSL = function (dslOperandValue, context) {
    var operand = dslOperandValue;
    if (!context.getUserAgent() || context.getUserAgent() === undefined) {
      this.serviceContainer.getLogManager().errorLog('INVALID_USER_AGENT_IN_CONTEXT_FOR_PRE_SEGMENTATION', {}, {
        an: ApiEnum_1.ApiEnum.GET_FLAG,
        uuid: context.getUuid(),
        sId: context.getSessionId()
      });
      return false;
    }
    var tagValue = decodeURIComponent(context.getUserAgent());
    var _a = this.preProcessOperandValue(operand),
      operandType = _a.operandType,
      operandValue = _a.operandValue;
    var processedValues = this.processValues(operandValue, tagValue);
    tagValue = processedValues.tagValue; // Fix: Type assertion to ensure tagValue is of type string
    return this.extractResult(operandType, processedValues.operandValue, tagValue);
  };
  /**
   * Evaluates Web Testing pre-segmentation against `context.platformVariables.webTestingCampaigns`.
   * Operand: "C" (in Campaign, any variation), "C_V", "C_!V", "!C" (not in Campaign C).
   * @param {unknown} campaignVariationOperand - The DSL operand string representing the campaign variation.
   * @param {ContextModel} context - The context model containing platform variables for the evaluation.
   * @returns {boolean} True if the user matches the web testing campaign variation condition, otherwise false.
   */
  SegmentOperandEvaluator.prototype.evaluateCampaignVariationDSL = function (campaignVariationOperand, context) {
    // Settings JSON often deserializes campaign ids as numbers; coerce before matching DSL tokens.
    var operandString;
    if ((0, DataTypeUtil_1.isNumber)(campaignVariationOperand) && Number.isFinite(campaignVariationOperand)) {
      operandString = String(campaignVariationOperand);
    } else if ((0, DataTypeUtil_1.isString)(campaignVariationOperand)) {
      operandString = campaignVariationOperand;
    }
    if ((0, DataTypeUtil_1.isUndefined)(operandString)) {
      var type = (0, DataTypeUtil_1.getType)(campaignVariationOperand).toLowerCase();
      this.serviceContainer.getLogManager().errorLog('INVALID_WEB_TESTING_CAMPAIGN_VARIATION_OPERAND_TYPE', {
        type: type
      }, {
        an: ApiEnum_1.ApiEnum.GET_FLAG,
        uuid: context.getUuid(),
        sId: context.getSessionId()
      });
      return false;
    }
    // Empty operand is invalid.
    if (operandString.length === 0) {
      this.serviceContainer.getLogManager().errorLog('INVALID_WEB_TESTING_CAMPAIGN_VARIATION_OPERAND_EMPTY', {}, {
        an: ApiEnum_1.ApiEnum.GET_FLAG,
        uuid: context.getUuid(),
        sId: context.getSessionId()
      });
      return false;
    }
    var trimmedCampaignVariationOperand = operandString.trim();
    // All spaces is invalid.
    if (trimmedCampaignVariationOperand.length === 0) {
      this.serviceContainer.getLogManager().errorLog('INVALID_WEB_TESTING_CAMPAIGN_VARIATION_OPERAND_EMPTY', {}, {
        an: ApiEnum_1.ApiEnum.GET_FLAG,
        uuid: context.getUuid(),
        sId: context.getSessionId()
      });
      return false;
    }
    // Parse the campaigns from the context.
    var assignedVariationsByCampaignId = (0, WebTestingSegmentUtil_1.parseWebTestingCampaignsFromContext)(context, this.serviceContainer);
    var _a = (0, WebTestingSegmentUtil_1.evaluateWebTestingCampaignVariation)(trimmedCampaignVariationOperand, assignedVariationsByCampaignId),
      result = _a.result,
      invalidFormat = _a.invalidFormat;
    // Invalid format of the operand.
    if (invalidFormat) {
      this.serviceContainer.getLogManager().errorLog('INVALID_WEB_TESTING_CAMPAIGN_VARIATION_OPERAND_FORMAT', {
        operand: trimmedCampaignVariationOperand
      }, {
        an: ApiEnum_1.ApiEnum.GET_FLAG,
        uuid: context.getUuid(),
        sId: context.getSessionId()
      });
    }
    return result;
  };
  /**
   * Pre-processes the tag value to ensure it is in the correct format for evaluation.
   * @param {any} tagValue - The value to be processed.
   * @returns {string | boolean} - The processed tag value, either as a string or a boolean.
   */
  SegmentOperandEvaluator.prototype.preProcessTagValue = function (tagValue) {
    // Default to empty string if undefined
    if (tagValue === undefined) {
      tagValue = '';
    }
    // Convert boolean values to boolean type
    if ((0, DataTypeUtil_1.isBoolean)(tagValue)) {
      tagValue = tagValue ? true : false;
    }
    // Convert all non-null values to string
    if (tagValue !== null) {
      tagValue = tagValue.toString();
    }
    return tagValue;
  };
  /**
   * Pre-processes the operand value to determine its type and extract the value based on regex matches.
   * @param {any} operand - The operand to be processed.
   * @returns {Record<string, any>} - An object containing the operand type and value.
   */
  SegmentOperandEvaluator.prototype.preProcessOperandValue = function (operand) {
    var operandType;
    var operandValue;
    // Determine the type of operand and extract value based on regex patterns
    if ((0, SegmentUtil_1.matchWithRegex)(operand, SegmentOperandRegexEnum_1.SegmentOperandRegexEnum.LOWER_MATCH)) {
      operandType = SegmentOperandValueEnum_1.SegmentOperandValueEnum.LOWER_VALUE;
      operandValue = this.extractOperandValue(operand, SegmentOperandRegexEnum_1.SegmentOperandRegexEnum.LOWER_MATCH);
    } else if ((0, SegmentUtil_1.matchWithRegex)(operand, SegmentOperandRegexEnum_1.SegmentOperandRegexEnum.WILDCARD_MATCH)) {
      operandValue = this.extractOperandValue(operand, SegmentOperandRegexEnum_1.SegmentOperandRegexEnum.WILDCARD_MATCH);
      var startingStar = (0, SegmentUtil_1.matchWithRegex)(operandValue, SegmentOperandRegexEnum_1.SegmentOperandRegexEnum.STARTING_STAR);
      var endingStar = (0, SegmentUtil_1.matchWithRegex)(operandValue, SegmentOperandRegexEnum_1.SegmentOperandRegexEnum.ENDING_STAR);
      // Determine specific wildcard type
      if (startingStar && endingStar) {
        operandType = SegmentOperandValueEnum_1.SegmentOperandValueEnum.STARTING_ENDING_STAR_VALUE;
      } else if (startingStar) {
        operandType = SegmentOperandValueEnum_1.SegmentOperandValueEnum.STARTING_STAR_VALUE;
      } else if (endingStar) {
        operandType = SegmentOperandValueEnum_1.SegmentOperandValueEnum.ENDING_STAR_VALUE;
      }
      // Remove wildcard characters from the operand value
      operandValue = operandValue.replace(new RegExp(SegmentOperandRegexEnum_1.SegmentOperandRegexEnum.STARTING_STAR), '').replace(new RegExp(SegmentOperandRegexEnum_1.SegmentOperandRegexEnum.ENDING_STAR), '');
    } else if ((0, SegmentUtil_1.matchWithRegex)(operand, SegmentOperandRegexEnum_1.SegmentOperandRegexEnum.REGEX_MATCH)) {
      operandType = SegmentOperandValueEnum_1.SegmentOperandValueEnum.REGEX_VALUE;
      operandValue = this.extractOperandValue(operand, SegmentOperandRegexEnum_1.SegmentOperandRegexEnum.REGEX_MATCH);
    } else if ((0, SegmentUtil_1.matchWithRegex)(operand, SegmentOperandRegexEnum_1.SegmentOperandRegexEnum.GREATER_THAN_MATCH)) {
      operandType = SegmentOperandValueEnum_1.SegmentOperandValueEnum.GREATER_THAN_VALUE;
      operandValue = this.extractOperandValue(operand, SegmentOperandRegexEnum_1.SegmentOperandRegexEnum.GREATER_THAN_MATCH);
    } else if ((0, SegmentUtil_1.matchWithRegex)(operand, SegmentOperandRegexEnum_1.SegmentOperandRegexEnum.GREATER_THAN_EQUAL_TO_MATCH)) {
      operandType = SegmentOperandValueEnum_1.SegmentOperandValueEnum.GREATER_THAN_EQUAL_TO_VALUE;
      operandValue = this.extractOperandValue(operand, SegmentOperandRegexEnum_1.SegmentOperandRegexEnum.GREATER_THAN_EQUAL_TO_MATCH);
    } else if ((0, SegmentUtil_1.matchWithRegex)(operand, SegmentOperandRegexEnum_1.SegmentOperandRegexEnum.LESS_THAN_MATCH)) {
      operandType = SegmentOperandValueEnum_1.SegmentOperandValueEnum.LESS_THAN_VALUE;
      operandValue = this.extractOperandValue(operand, SegmentOperandRegexEnum_1.SegmentOperandRegexEnum.LESS_THAN_MATCH);
    } else if ((0, SegmentUtil_1.matchWithRegex)(operand, SegmentOperandRegexEnum_1.SegmentOperandRegexEnum.LESS_THAN_EQUAL_TO_MATCH)) {
      operandType = SegmentOperandValueEnum_1.SegmentOperandValueEnum.LESS_THAN_EQUAL_TO_VALUE;
      operandValue = this.extractOperandValue(operand, SegmentOperandRegexEnum_1.SegmentOperandRegexEnum.LESS_THAN_EQUAL_TO_MATCH);
    } else {
      operandType = SegmentOperandValueEnum_1.SegmentOperandValueEnum.EQUAL_VALUE;
      operandValue = operand;
    }
    return {
      operandType: operandType,
      operandValue: operandValue
    };
  };
  /**
   * Extracts the operand value from a string based on a specified regex pattern.
   * @param {any} operand - The operand string to extract from.
   * @param {string} regex - The regex pattern to use for extraction.
   * @returns {string} - The extracted value.
   */
  SegmentOperandEvaluator.prototype.extractOperandValue = function (operand, regex) {
    // Match operand with regex and return the first capturing group
    return (0, SegmentUtil_1.matchWithRegex)(operand, regex) && (0, SegmentUtil_1.matchWithRegex)(operand, regex)[1];
  };
  /**
   * Processes numeric values from operand and tag values, converting them to strings.
   * @param {any} operandValue - The operand value to process.
   * @param {any} tagValue - The tag value to process.
   * @returns {Record<string, dynamic>} - An object containing the processed operand and tag values as strings.
   */
  SegmentOperandEvaluator.prototype.processValues = function (operandValue, tagValue, operandType) {
    if (operandType === void 0) {
      operandType = undefined;
    }
    if (operandType === SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.IP || operandType === SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.BROWSER_VERSION || operandType === SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.OS_VERSION) {
      return {
        operandValue: operandValue,
        tagValue: tagValue
      };
    }
    // Convert operand and tag values to floats
    if (SegmentOperandEvaluator.NON_NUMERIC_PATTERN.test(tagValue)) {
      return {
        operandValue: operandValue,
        tagValue: tagValue
      };
    }
    var processedOperandValue = parseFloat(operandValue);
    var processedTagValue = parseFloat(tagValue);
    // Return original values if conversion fails
    if (!processedOperandValue || !processedTagValue) {
      return {
        operandValue: operandValue,
        tagValue: tagValue
      };
    }
    // now we have surity that both are numbers
    // now we can convert them independently to int type if they
    // are int rather than floats
    // if (processedOperandValue === Math.floor(processedOperandValue)) {
    //   processedOperandValue = parseInt(processedOperandValue, 10);
    // }
    // if (processedTagValue === Math.floor(processedTagValue)) {
    //   processedTagValue = parseInt(processedTagValue, 10);
    // }
    // Convert numeric values back to strings
    return {
      operandValue: processedOperandValue.toString(),
      tagValue: processedTagValue.toString()
    };
  };
  /**
   * Extracts the result of the evaluation based on the operand type and values.
   * @param {SegmentOperandValueEnum} operandType - The type of the operand.
   * @param {any} operandValue - The value of the operand.
   * @param {any} tagValue - The value of the tag to compare against.
   * @returns {boolean} - The result of the evaluation.
   */
  SegmentOperandEvaluator.prototype.extractResult = function (operandType, operandValue, tagValue) {
    var result = false;
    if (tagValue === null) {
      return false;
    }
    // Ensure operand_value and tag_value are strings
    var operandValueStr = String(operandValue);
    var tagValueStr = String(tagValue);
    switch (operandType) {
      case SegmentOperandValueEnum_1.SegmentOperandValueEnum.LOWER_VALUE:
        result = operandValueStr.toLowerCase() === tagValueStr.toLowerCase();
        break;
      case SegmentOperandValueEnum_1.SegmentOperandValueEnum.STARTING_ENDING_STAR_VALUE:
        result = tagValueStr.indexOf(operandValueStr) !== -1;
        break;
      case SegmentOperandValueEnum_1.SegmentOperandValueEnum.STARTING_STAR_VALUE:
        result = tagValueStr.endsWith(operandValueStr);
        break;
      case SegmentOperandValueEnum_1.SegmentOperandValueEnum.ENDING_STAR_VALUE:
        result = tagValueStr.startsWith(operandValueStr);
        break;
      case SegmentOperandValueEnum_1.SegmentOperandValueEnum.REGEX_VALUE:
        try {
          var pattern = new RegExp(operandValueStr);
          var matcher = pattern.exec(tagValueStr);
          result = matcher !== null;
        } catch (err) {
          result = false;
        }
        break;
      case SegmentOperandValueEnum_1.SegmentOperandValueEnum.GREATER_THAN_VALUE:
        result = this.compareVersions(tagValueStr, operandValueStr) > 0;
        break;
      case SegmentOperandValueEnum_1.SegmentOperandValueEnum.GREATER_THAN_EQUAL_TO_VALUE:
        result = this.compareVersions(tagValueStr, operandValueStr) >= 0;
        break;
      case SegmentOperandValueEnum_1.SegmentOperandValueEnum.LESS_THAN_VALUE:
        result = this.compareVersions(tagValueStr, operandValueStr) < 0;
        break;
      case SegmentOperandValueEnum_1.SegmentOperandValueEnum.LESS_THAN_EQUAL_TO_VALUE:
        result = this.compareVersions(tagValueStr, operandValueStr) <= 0;
        break;
      default:
        // For version-like strings, use version comparison; otherwise use string comparison
        if (this.isVersionString(tagValueStr) && this.isVersionString(operandValueStr)) {
          result = this.compareVersions(tagValueStr, operandValueStr) === 0;
        } else {
          result = tagValueStr === operandValueStr;
        }
    }
    return result;
  };
  /**
   * Evaluates a given string tag value against a DSL operand value.
   * @param {any} dslOperandValue - The DSL operand string (e.g., "contains(\"value\")").
   * @param {ContextModel} context - The context object containing the value to evaluate.
   * @param {SegmentOperatorValueEnum} operandType - The type of operand being evaluated (ip_address, browser_version, os_version).
   * @returns {boolean} - True if tag value matches DSL operand criteria, false otherwise.
   */
  SegmentOperandEvaluator.prototype.evaluateStringOperandDSL = function (dslOperandValue, context, operandType) {
    var operand = String(dslOperandValue);
    // Determine the tag value based on operand type
    var tagValue = this.getTagValueForOperandType(context, operandType);
    if (tagValue === null) {
      this.logMissingContextError(operandType);
      return false;
    }
    var operandTypeAndValue = this.preProcessOperandValue(operand);
    var processedValues = this.processValues(operandTypeAndValue.operandValue, tagValue, operandType);
    var processedTagValue = processedValues.tagValue;
    return this.extractResult(operandTypeAndValue.operandType, String(processedValues.operandValue).trim().replace(/"/g, ''), processedTagValue);
  };
  /**
   * Gets the appropriate tag value based on the operand type.
   * @param {ContextModel} context - The context object.
   * @param {SegmentOperatorValueEnum} operandType - The type of operand.
   * @returns {string | null} - The tag value or null if not available.
   */
  SegmentOperandEvaluator.prototype.getTagValueForOperandType = function (context, operandType) {
    if (operandType === SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.IP) {
      return context.getIpAddress() || null;
    } else if (operandType === SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.BROWSER_VERSION) {
      return this.getBrowserVersionFromContext(context);
    } else {
      // Default works for OS version
      return this.getOsVersionFromContext(context);
    }
  };
  /**
   * Gets browser version from context.
   * @param {ContextModel} context - The context object.
   * @returns {string | null} - The browser version or null if not available.
   */
  SegmentOperandEvaluator.prototype.getBrowserVersionFromContext = function (context) {
    var _a;
    var userAgent = (_a = context.getVwo()) === null || _a === void 0 ? void 0 : _a.getUaInfo();
    if (!userAgent || typeof userAgent !== 'object' || Object.keys(userAgent).length === 0) {
      return null;
    }
    // Assuming UserAgent dictionary contains browser_version
    if ('browser_version' in userAgent) {
      return userAgent.browser_version !== null ? String(userAgent.browser_version) : null;
    }
    return null;
  };
  /**
   * Gets OS version from context.
   * @param {ContextModel} context - The context object.
   * @returns {string | null} - The OS version or null if not available.
   */
  SegmentOperandEvaluator.prototype.getOsVersionFromContext = function (context) {
    var _a;
    var userAgent = (_a = context.getVwo()) === null || _a === void 0 ? void 0 : _a.getUaInfo();
    if (!userAgent || typeof userAgent !== 'object' || Object.keys(userAgent).length === 0) {
      return null;
    }
    // Assuming UserAgent dictionary contains os_version
    if ('os_version' in userAgent) {
      return userAgent.os_version !== null ? String(userAgent.os_version) : null;
    }
    return null;
  };
  /**
   * Logs appropriate error message for missing context.
   * @param {SegmentOperatorValueEnum} operandType - The type of operand.
   */
  SegmentOperandEvaluator.prototype.logMissingContextError = function (operandType) {
    if (operandType === SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.IP) {
      this.serviceContainer.getLogManager().info('To evaluate IP segmentation, please provide ipAddress in context');
    } else if (operandType === SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.BROWSER_VERSION) {
      this.serviceContainer.getLogManager().info('To evaluate browser version segmentation, please provide userAgent in context');
    } else {
      this.serviceContainer.getLogManager().info('To evaluate OS version segmentation, please provide userAgent in context');
    }
  };
  /**
   * Checks if a string appears to be a version string (contains only digits and dots).
   * @param {string} str - The string to check.
   * @returns {boolean} - True if the string appears to be a version string.
   */
  SegmentOperandEvaluator.prototype.isVersionString = function (str) {
    return /^(\d+\.)*\d+$/.test(str);
  };
  /**
   * Compares two version strings using semantic versioning rules.
   * Supports formats like "1.2.3", "1.0", "2.1.4.5", etc.
   * @param {string} version1 - First version string.
   * @param {string} version2 - Second version string.
   * @returns {number} - -1 if version1 < version2, 0 if equal, 1 if version1 > version2.
   */
  SegmentOperandEvaluator.prototype.compareVersions = function (version1, version2) {
    // Split versions by dots and convert to integers
    var parts1 = version1.split('.').map(function (part) {
      return part.match(/^\d+$/) ? parseInt(part, 10) : 0;
    });
    var parts2 = version2.split('.').map(function (part) {
      return part.match(/^\d+$/) ? parseInt(part, 10) : 0;
    });
    // Find the maximum length to handle different version formats
    var maxLength = Math.max(parts1.length, parts2.length);
    for (var i = 0; i < maxLength; i++) {
      var part1 = i < parts1.length ? parts1[i] : 0;
      var part2 = i < parts2.length ? parts2[i] : 0;
      if (part1 < part2) {
        return -1;
      } else if (part1 > part2) {
        return 1;
      }
    }
    return 0; // Versions are equal
  };
  // Regex pattern to check if a string contains non-numeric characters (except decimal point)
  SegmentOperandEvaluator.NON_NUMERIC_PATTERN = /[^0-9.]/;
  return SegmentOperandEvaluator;
}();
exports.SegmentOperandEvaluator = SegmentOperandEvaluator;

/***/ }),

/***/ "./dist/server-unpacked/packages/segmentation-evaluator/evaluators/SurveyDslKey.js":
/*!*****************************************************************************************!*\
  !*** ./dist/server-unpacked/packages/segmentation-evaluator/evaluators/SurveyDslKey.js ***!
  \*****************************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SurveyDslKey = void 0;
var DataTypeUtil_1 = __webpack_require__(/*! ../../../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var SurveyDslKeyPattern_1 = __webpack_require__(/*! ../constants/SurveyDslKeyPattern */ "./dist/server-unpacked/packages/segmentation-evaluator/constants/SurveyDslKeyPattern.js");
var SurveyEventNameEnum_1 = __webpack_require__(/*! ../enums/SurveyEventNameEnum */ "./dist/server-unpacked/packages/segmentation-evaluator/enums/SurveyEventNameEnum.js");
/**
 * Parsed Pulse survey DSL leaf key.
 *
 * Dashboard "Any survey" / "Any question" omit the id. Stored web events always include ids.
 * `covers` maps an omitted id onto those stored events.
 *
 * Shapes: `{surveyId}_vwo_survey{Event}_{questionId}` with optional surveyId and questionId.
 */
var SurveyDslKey = /** @class */function () {
  /**
   * Creates a parsed Pulse survey DSL leaf key.
   * @param surveyId - Survey id (`sId`) or null for any survey.
   * @param eventName - Pulse survey event name.
   * @param questionId - Question id (`qId`) or null when not applicable / any question.
   * @param raw - Original DSL key string.
   */
  function SurveyDslKey(surveyId, eventName, questionId, raw) {
    this.surveyId = surveyId;
    this.eventName = eventName;
    this.questionId = questionId;
    this.raw = raw;
  }
  Object.defineProperty(SurveyDslKey.prototype, "isAggregate", {
    /**
     * True when this DSL leaf must scan per-id stored events.
     *
     * `vwo_surveyDisplayed` (no survey id) = any survey.
     * `255_vwo_surveyQuestionSubmitted` (Question* event, no question id) = any question.
     * `255_vwo_surveyDisplayed` is a specific survey, not aggregate.
     * @returns {boolean} True when the survey id is omitted, or a question event omits the question id.
     */
    get: function () {
      return (0, DataTypeUtil_1.isNull)(this.surveyId) || this.isQuestionEvent && (0, DataTypeUtil_1.isNull)(this.questionId);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(SurveyDslKey.prototype, "isQuestionEvent", {
    /**
     * Question-scoped events carry a `qId`; survey-level ones never do.
     * @returns {boolean} True for question displayed, attempted, and submitted events.
     */
    get: function () {
      return this.eventName === SurveyEventNameEnum_1.SurveyEventNameEnum.QUESTION_DISPLAYED || this.eventName === SurveyEventNameEnum_1.SurveyEventNameEnum.QUESTION_ATTEMPTED || this.eventName === SurveyEventNameEnum_1.SurveyEventNameEnum.QUESTION_SUBMITTED;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(SurveyDslKey.prototype, "isDisplayedOrAttempted", {
    /**
     * True for events whose DSL value is a boolean presence check rather than an answer.
     * SmartCode only records that they happened, so `true` matches presence and `false` absence.
     * @returns {boolean} True for displayed and attempted events at survey or question level.
     */
    get: function () {
      return this.eventName === SurveyEventNameEnum_1.SurveyEventNameEnum.DISPLAYED || this.eventName === SurveyEventNameEnum_1.SurveyEventNameEnum.ATTEMPTED || this.eventName === SurveyEventNameEnum_1.SurveyEventNameEnum.QUESTION_DISPLAYED || this.eventName === SurveyEventNameEnum_1.SurveyEventNameEnum.QUESTION_ATTEMPTED;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(SurveyDslKey.prototype, "storageEventType", {
    /**
     * Key this event is stored under inside `_vwo_eventHist`.
     * @returns {string} The storage key, for example `vwo_surveyDisplayed`.
     */
    get: function () {
      return "".concat(SurveyDslKeyPattern_1.SURVEY_EVENT_PREFIX).concat(this.eventName);
    },
    enumerable: false,
    configurable: true
  });
  /**
   * Whether a stored event identity satisfies this DSL leaf.
   *
   * Omitted survey/question id is a wildcard. A present id must match exactly.
   * @param stored - Parsed identity of a stored survey event.
   * @returns {boolean} True when the stored event is in scope for this leaf.
   */
  SurveyDslKey.prototype.covers = function (stored) {
    if (this.eventName !== stored.eventName) {
      return false;
    }
    if (!(0, DataTypeUtil_1.isNull)(this.surveyId) && this.surveyId !== stored.surveyId) {
      return false;
    }
    if (!(0, DataTypeUtil_1.isNull)(this.questionId) && this.questionId !== stored.questionId) {
      return false;
    }
    return true;
  };
  /**
   * Parses a DSL key. Returns null when the key is not a Pulse survey event.
   * @param dslKey - Segment leaf key from settings.
   * @returns {SurveyDslKey | null} Parsed key, or null when the key is not a Pulse survey event.
   */
  SurveyDslKey.parse = function (dslKey) {
    if (!(0, DataTypeUtil_1.isString)(dslKey)) {
      return null;
    }
    var match = SurveyDslKeyPattern_1.SURVEY_DSL_KEY_PATTERN.exec(dslKey);
    if (!match) {
      return null;
    }
    // Capture groups: 1 = optional survey id, 2 = event name, 3 = optional question id.
    var surveyId = match[1] || null;
    var eventName = Object.values(SurveyEventNameEnum_1.SurveyEventNameEnum).find(function (name) {
      return name === match[2];
    });
    if (!eventName) {
      return null;
    }
    var questionId = match[3] || null;
    return new SurveyDslKey(surveyId, eventName, questionId, dslKey);
  };
  return SurveyDslKey;
}();
exports.SurveyDslKey = SurveyDslKey;

/***/ }),

/***/ "./dist/server-unpacked/packages/segmentation-evaluator/evaluators/SurveyEventOperandEvaluator.js":
/*!********************************************************************************************************!*\
  !*** ./dist/server-unpacked/packages/segmentation-evaluator/evaluators/SurveyEventOperandEvaluator.js ***!
  \********************************************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SurveyEventOperandEvaluator = void 0;
var DataTypeUtil_1 = __webpack_require__(/*! ../../../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var SurveyDslKeyPattern_1 = __webpack_require__(/*! ../constants/SurveyDslKeyPattern */ "./dist/server-unpacked/packages/segmentation-evaluator/constants/SurveyDslKeyPattern.js");
var SurveyEventNameEnum_1 = __webpack_require__(/*! ../enums/SurveyEventNameEnum */ "./dist/server-unpacked/packages/segmentation-evaluator/enums/SurveyEventNameEnum.js");
var SegmentUtil_1 = __webpack_require__(/*! ../utils/SegmentUtil */ "./dist/server-unpacked/packages/segmentation-evaluator/utils/SegmentUtil.js");
var SegmentOperandEvaluator_1 = __webpack_require__(/*! ./SegmentOperandEvaluator */ "./dist/server-unpacked/packages/segmentation-evaluator/evaluators/SegmentOperandEvaluator.js");
var SurveyDslKey_1 = __webpack_require__(/*! ./SurveyDslKey */ "./dist/server-unpacked/packages/segmentation-evaluator/evaluators/SurveyDslKey.js");
/**
 * Evaluates Pulse survey DSL operands against SmartCode localStorage events.
 *
 * Displayed/Attempted (survey and question level) are boolean presence checks.
 * `QuestionSubmitted` matches the answer, taken from `responses[qId]` and unwrapping
 * `{ id, value }` objects so multi-select "other" text can still match.
 * `Completed`/`Closed`/`ReachedThankyou` fail closed — web does not drop them yet.
 */
var SurveyEventOperandEvaluator = /** @class */function () {
  /**
   * Creates an evaluator that matches Pulse survey DSL leaves against stored events.
   * @param serviceContainer - SDK service container (operand matching).
   * @param surveyEventStore - Store that lazily reads `_vwo_eventHist`.
   */
  function SurveyEventOperandEvaluator(serviceContainer, surveyEventStore) {
    this.serviceContainer = serviceContainer;
    this.surveyEventStore = surveyEventStore;
  }
  /**
   * Returns true when `dslKey` is a Pulse survey event key.
   * @param dslKey - Segment leaf key.
   * @returns {boolean} True when the key parses as a Pulse survey event.
   */
  SurveyEventOperandEvaluator.isSurveyEventKey = function (dslKey) {
    return SurveyDslKey_1.SurveyDslKey.parse(dslKey) !== null;
  };
  /**
   * Evaluates a survey-event operand when applicable.
   * @param subDsl - `{ dslKey: expectedValue }` operand.
   * @returns {boolean | null} True or false for a survey key, or null when it should be handled as a custom variable.
   */
  SurveyEventOperandEvaluator.prototype.evaluate = function (subDsl) {
    var _this = this;
    var entry = (0, SegmentUtil_1.getKeyValue)(subDsl);
    if (!entry) {
      return null;
    }
    var parsedKey = SurveyDslKey_1.SurveyDslKey.parse(entry.key);
    if (!parsedKey) {
      return null;
    }
    // Presence events store no answer, so the operand is a boolean: true = happened, false = did not.
    if (parsedKey.isDisplayedOrAttempted) {
      var expectedPresence = this.booleanOrNull(entry.value);
      if (expectedPresence === null) {
        return false;
      }
      var eventHappened = this.findCoveredEvents(parsedKey).length > 0;
      return expectedPresence === eventHappened;
    }
    // Web does not drop Completed/Closed/ReachedThankyou yet, so they fail closed.
    if (parsedKey.eventName !== SurveyEventNameEnum_1.SurveyEventNameEnum.QUESTION_SUBMITTED) {
      return false;
    }
    var matchingAnswerValues = this.findMatchingAnswerValues(parsedKey);
    if (matchingAnswerValues.length === 0) {
      return false;
    }
    if (parsedKey.isAggregate && this.isBooleanTrue(entry.value)) {
      return true;
    }
    var expectedValue = this.expectedValueAsString(entry.value);
    return matchingAnswerValues.some(function (storedValue) {
      return _this.valuesMatch(expectedValue, storedValue);
    });
  };
  /**
   * Collects answer candidate strings from stored events covered by this DSL leaf.
   * @param dslKey - Parsed survey DSL key.
   * @returns {string[]} Flattened answer candidates (ids and free-text values).
   */
  SurveyEventOperandEvaluator.prototype.findMatchingAnswerValues = function (dslKey) {
    var _a;
    var answerValues = [];
    // find the covered events
    for (var _i = 0, _b = this.findCoveredEvents(dslKey); _i < _b.length; _i++) {
      var submittedEvent = _b[_i];
      // get the question id
      var questionId = (_a = dslKey.questionId) !== null && _a !== void 0 ? _a : submittedEvent.qId != null ? String(submittedEvent.qId) : null;
      // extract the answer candidates
      answerValues.push.apply(answerValues, this.extractAnswerCandidates(submittedEvent, questionId));
    }
    return answerValues;
  };
  /**
   * Stored events of this key's type whose survey/question ids the DSL leaf covers.
   * @param dslKey - Parsed survey DSL key.
   * @returns {SurveyEvent[]} Stored events in scope for this leaf.
   */
  SurveyEventOperandEvaluator.prototype.findCoveredEvents = function (dslKey) {
    var _this = this;
    // get the events by type
    return this.surveyEventStore.getEventsByType(dslKey.storageEventType).filter(function (event) {
      // build the stored key
      var storedKey = _this.toStoredSurveyDslKey(event, dslKey);
      // check if the stored key covers the dsl key
      return storedKey !== null && dslKey.covers(storedKey);
    });
  };
  /**
   * Builds a SurveyDslKey from a stored event so `covers` can compare ids.
   * @param event - One localStorage event.
   * @param dslKey - Leaf being evaluated, which fixes the event name and whether a `qId` is required.
   * @returns {SurveyDslKey | null} Parsed stored identity, or null when `sId` or a required `qId` is missing.
   */
  SurveyEventOperandEvaluator.prototype.toStoredSurveyDslKey = function (event, dslKey) {
    if (event.sId == null) {
      return null;
    }
    // get the survey id
    var surveyId = String(event.sId);
    // get the event name
    var eventName = dslKey.eventName;
    if (!dslKey.isQuestionEvent) {
      return new SurveyDslKey_1.SurveyDslKey(surveyId, eventName, null, "".concat(surveyId, "_").concat(SurveyDslKeyPattern_1.SURVEY_EVENT_PREFIX).concat(eventName));
    }
    // get the question id
    if (event.qId == null) {
      return null;
    }
    var questionId = String(event.qId);
    return new SurveyDslKey_1.SurveyDslKey(surveyId, eventName, questionId, "".concat(surveyId, "_").concat(SurveyDslKeyPattern_1.SURVEY_EVENT_PREFIX).concat(eventName, "_").concat(questionId));
  };
  /**
   * Reads `responses[questionId]` and expands object entries into id + value strings.
   * @param submittedEvent - Stored submission.
   * @param questionId - Question id to read.
   * @returns {string[]} Answer candidate strings, or an empty array when the question has no responses.
   */
  SurveyEventOperandEvaluator.prototype.extractAnswerCandidates = function (submittedEvent, questionId) {
    var _a;
    var responses = submittedEvent.responses;
    // check if the responses are not null and the question id is not null
    if (!responses || !questionId) {
      // return an empty array
      return [];
    }
    // get the raw answers
    var rawAnswers = (_a = responses[questionId]) !== null && _a !== void 0 ? _a : responses[String(submittedEvent.qId)];
    // check if the raw answers are not an array
    if (!Array.isArray(rawAnswers)) {
      return [];
    }
    var answerCandidates = [];
    // iterate over the raw answers
    for (var _i = 0, rawAnswers_1 = rawAnswers; _i < rawAnswers_1.length; _i++) {
      var rawAnswer = rawAnswers_1[_i];
      // check if the raw answer is not null and is an object and is not an array
      if (rawAnswer !== null && typeof rawAnswer === 'object' && !Array.isArray(rawAnswer)) {
        var otherOption = rawAnswer;
        // check if the id is not null
        if (otherOption.id != null) {
          // add the id to the answer candidates
          answerCandidates.push(String(otherOption.id));
        }
        if (otherOption.value != null) {
          answerCandidates.push(String(otherOption.value));
        }
        continue;
      }
      if (rawAnswer != null) {
        answerCandidates.push(String(rawAnswer));
      }
    }
    return answerCandidates;
  };
  /**
   * Compares a DSL expected value to one stored answer using existing operand matching.
   * @param expectedValue - Normalized DSL operand string.
   * @param storedValue - One answer candidate.
   * @returns {boolean} True when the stored answer matches the expected value.
   */
  SurveyEventOperandEvaluator.prototype.valuesMatch = function (expectedValue, storedValue) {
    var operandEvaluator = new SegmentOperandEvaluator_1.SegmentOperandEvaluator(this.serviceContainer);
    var _a = operandEvaluator.preProcessOperandValue(expectedValue),
      operandType = _a.operandType,
      operandValue = _a.operandValue;
    // check if the operand type and value match the stored value
    if (operandEvaluator.extractResult(operandType, operandValue, storedValue)) {
      return true;
    }
    if (storedValue.toLowerCase() === expectedValue.toLowerCase()) {
      return true;
    }
    return this.matchesJsonArrayString(expectedValue, storedValue);
  };
  /**
   * Insights-style JSON array strings such as `["1"]` can still appear as stored values.
   * @param expectedValue - DSL expected value.
   * @param storedValue - Stored answer string.
   * @returns {boolean} True when the expected value is one item in a JSON-array-shaped stored string.
   */
  SurveyEventOperandEvaluator.prototype.matchesJsonArrayString = function (expectedValue, storedValue) {
    if (!storedValue.startsWith('[') || !storedValue.endsWith(']')) {
      return false;
    }
    var normalizedExpected = expectedValue.trim().replace(/^"|"$/g, '');
    return storedValue.substring(1, storedValue.length - 1).split(',').some(function (item) {
      return item.trim().replace(/^"|"$/g, '').toLowerCase() === normalizedExpected.toLowerCase();
    });
  };
  /**
   * Checks whether a DSL leaf value is boolean true.
   * @param value - DSL leaf value.
   * @returns {boolean} True when the operand is boolean true.
   */
  SurveyEventOperandEvaluator.prototype.isBooleanTrue = function (value) {
    return value === true;
  };
  /**
   * Reads a DSL leaf value as a boolean presence operand.
   * @param value - DSL leaf value.
   * @returns {boolean | null} The boolean operand, or null when the DSL sent something else.
   */
  SurveyEventOperandEvaluator.prototype.booleanOrNull = function (value) {
    return (0, DataTypeUtil_1.isBoolean)(value) ? value : null;
  };
  /**
   * Normalizes booleans/numbers to strings for operand comparison.
   * @param value - DSL leaf value.
   * @returns {string} The string form of the value, or an empty string when it is null or undefined.
   */
  SurveyEventOperandEvaluator.prototype.expectedValueAsString = function (value) {
    if ((0, DataTypeUtil_1.isNull)(value) || (0, DataTypeUtil_1.isUndefined)(value)) {
      return '';
    }
    return String(value);
  };
  return SurveyEventOperandEvaluator;
}();
exports.SurveyEventOperandEvaluator = SurveyEventOperandEvaluator;

/***/ }),

/***/ "./dist/server-unpacked/packages/segmentation-evaluator/evaluators/SurveySegmentDslAdapter.js":
/*!****************************************************************************************************!*\
  !*** ./dist/server-unpacked/packages/segmentation-evaluator/evaluators/SurveySegmentDslAdapter.js ***!
  \****************************************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SurveySegmentDslAdapter = void 0;
var DataTypeUtil_1 = __webpack_require__(/*! ../../../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var SurveyDslKey_1 = __webpack_require__(/*! ./SurveyDslKey */ "./dist/server-unpacked/packages/segmentation-evaluator/evaluators/SurveyDslKey.js");
/**
 * Recognizes bare survey segment leaves and returns them for SurveyEventOperandEvaluator.
 *
 * Bare leaf examples (no `custom_variable` wrapper):
 * - `{ "vwo_surveyQuestionSubmitted": true }` — any survey
 * - `{ "252_vwo_surveyQuestionSubmitted": true }` — any question in a survey
 * - `{ "252_vwo_surveyQuestionSubmitted_1783": "wildcard(*…*)" }` — specific answer
 */
var SurveySegmentDslAdapter = /** @class */function () {
  function SurveySegmentDslAdapter() {}
  /**
   * Recognizes a single-field bare survey leaf.
   * @param dsl - A segmentation DSL node.
   * @returns {Record<string, dynamic> | null} The same node when it is a bare survey leaf, otherwise null.
   */
  SurveySegmentDslAdapter.normalizeToSurveyOperand = function (dsl) {
    if (!(0, DataTypeUtil_1.isObject)(dsl)) {
      return null;
    }
    var keys = Object.keys(dsl);
    // Bare survey leaves are always a single key/value pair.
    if (keys.length !== 1) {
      return null;
    }
    if (!SurveyDslKey_1.SurveyDslKey.parse(keys[0])) {
      return null;
    }
    return dsl;
  };
  return SurveySegmentDslAdapter;
}();
exports.SurveySegmentDslAdapter = SurveySegmentDslAdapter;

/***/ }),

/***/ "./dist/server-unpacked/packages/segmentation-evaluator/utils/SegmentUtil.js":
/*!***********************************************************************************!*\
  !*** ./dist/server-unpacked/packages/segmentation-evaluator/utils/SegmentUtil.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.getKeyValue = getKeyValue;
exports.matchWithRegex = matchWithRegex;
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
var DataTypeUtil_1 = __webpack_require__(/*! ../../../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
/**
 * Extracts the first key-value pair from the provided object.
 * @param {Record<string, any>} obj - The object from which to extract the key-value pair.
 * @returns {Record<string, any> | undefined} An object containing the first key and value, or undefined if input is not an object.
 */
function getKeyValue(obj) {
  // Check if the input is a valid object using isObject utility function
  if (!(0, DataTypeUtil_1.isObject)(obj)) {
    return;
  }
  // Extract the first key from the object
  var key = Object.keys(obj)[0];
  // Retrieve the value associated with the first key
  var value = obj[key];
  // Return an object containing the key and value
  return {
    key: key,
    value: value
  };
}
/**
 * Matches a string against a regular expression and returns the match result.
 * @param {string} string - The string to match against the regex.
 * @param {string} regex - The regex pattern as a string.
 * @returns {RegExpMatchArray | null} The results of the regex match, or null if an error occurs.
 */
function matchWithRegex(string, regex) {
  try {
    // Attempt to match the string with the regex
    return string.match(new RegExp(regex));
  } catch (err) {
    // Return null if an error occurs during regex matching
    return null;
  }
}

/***/ }),

/***/ "./dist/server-unpacked/packages/segmentation-evaluator/utils/SurveyEventStoreUtil.js":
/*!********************************************************************************************!*\
  !*** ./dist/server-unpacked/packages/segmentation-evaluator/utils/SurveyEventStoreUtil.js ***!
  \********************************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SurveyEventStore = exports.SURVEY_EVENT_HISTORY_LAST_SESSION_KEY = exports.SURVEY_EVENT_HISTORY_SESSION_KEY = exports.SURVEY_EVENT_HISTORY_PRIMARY_KEY = void 0;
var DataTypeUtil_1 = __webpack_require__(/*! ../../../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
/** Primary SmartCode event-history key. */
exports.SURVEY_EVENT_HISTORY_PRIMARY_KEY = '_vwo_eventHist';
/** Fallback when the primary key is missing. */
exports.SURVEY_EVENT_HISTORY_SESSION_KEY = '_vwo_eventHistSession';
/** Fallback when primary and session keys are missing. */
exports.SURVEY_EVENT_HISTORY_LAST_SESSION_KEY = '_vwo_eventHistLastSession';
/**
 * Reads Pulse survey events from SmartCode localStorage.
 *
 * Fallback order (never merged): `_vwo_eventHist` → `_vwo_eventHistSession` → `_vwo_eventHistLastSession`.
 * Results are memoized until {@link resetCache} so one `getFlag` parses history at most once,
 * however many event types and leaves it evaluates.
 */
var SurveyEventStore = /** @class */function () {
  /**
   * Creates a store that reads Pulse survey events from SmartCode localStorage.
   * @param storageProvider - Optional injectable storage (tests). Defaults to `window.localStorage`.
   */
  function SurveyEventStore(storageProvider) {
    this.cachedHistory = null;
    this.hasReadHistory = false;
    this.cachedEventsByType = new Map();
    this.storageProvider = storageProvider !== null && storageProvider !== void 0 ? storageProvider : null;
  }
  /**
   * Clears the per-call memo so the next read hits storage again.
   * @returns {void} Nothing. The next read loads history from storage again.
   */
  SurveyEventStore.prototype.resetCache = function () {
    this.cachedHistory = null;
    this.hasReadHistory = false;
    this.cachedEventsByType.clear();
  };
  /**
   * Returns stored events for one SmartCode event type, or an empty array when unavailable.
   * @param eventType - Event-history key, e.g. `vwo_surveyDisplayed`.
   * @returns {SurveyEvent[]} Events of that type, memoized until {@link resetCache}.
   */
  SurveyEventStore.prototype.getEventsByType = function (eventType) {
    var cachedEvents = this.cachedEventsByType.get(eventType);
    if (cachedEvents) {
      return cachedEvents;
    }
    var events = this.readEventsByType(eventType);
    this.cachedEventsByType.set(eventType, events);
    return events;
  };
  /**
   * Reads the first present history key. Does not merge fallbacks.
   * @returns {string | null} Raw JSON string, or null when storage is missing or every history key is empty.
   */
  SurveyEventStore.prototype.readRawHistory = function () {
    var storage = this.getStorage();
    if (!storage) {
      return null;
    }
    return storage.getItem(exports.SURVEY_EVENT_HISTORY_PRIMARY_KEY) || storage.getItem(exports.SURVEY_EVENT_HISTORY_SESSION_KEY) || storage.getItem(exports.SURVEY_EVENT_HISTORY_LAST_SESSION_KEY) || null;
  };
  /**
   * Resolves the storage used to read SmartCode event history.
   * @returns {SurveyEventStorageProvider | null} Injected provider, or `window.localStorage` on the client, otherwise null.
   */
  SurveyEventStore.prototype.getStorage = function () {
    if (this.storageProvider) {
      return this.storageProvider;
    }
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
    return null;
  };
  /**
   * Pulls one event type out of the parsed history.
   * @param eventType - Event-history key to pull out of the parsed history.
   * @returns {SurveyEvent[]} Object entries of that type, or an empty array when the type is missing or not an array.
   */
  SurveyEventStore.prototype.readEventsByType = function (eventType) {
    var _a;
    var events = (_a = this.getHistory()) === null || _a === void 0 ? void 0 : _a[eventType];
    if (!(0, DataTypeUtil_1.isArray)(events)) {
      return [];
    }
    return events.filter(function (event) {
      return (0, DataTypeUtil_1.isObject)(event);
    });
  };
  /**
   * Parses the event history once per {@link resetCache} cycle, however many types are read.
   * @returns {Record<string, unknown> | null} Parsed history object, or null when absent or malformed.
   */
  SurveyEventStore.prototype.getHistory = function () {
    if (this.hasReadHistory) {
      return this.cachedHistory;
    }
    this.hasReadHistory = true;
    this.cachedHistory = this.parseHistory(this.readRawHistory());
    return this.cachedHistory;
  };
  /**
   * Parses the SmartCode event-history JSON string.
   * @param rawHistory - JSON string of the SmartCode event-history object.
   * @returns {Record<string, unknown> | null} The parsed history object, or null when the string is empty, not an object, or invalid JSON.
   */
  SurveyEventStore.prototype.parseHistory = function (rawHistory) {
    if (!rawHistory) {
      return null;
    }
    try {
      var parsedHistory = JSON.parse(rawHistory);
      if (!(0, DataTypeUtil_1.isObject)(parsedHistory)) {
        return null;
      }
      return parsedHistory;
    } catch (_a) {
      return null;
    }
  };
  return SurveyEventStore;
}();
exports.SurveyEventStore = SurveyEventStore;

/***/ }),

/***/ "./dist/server-unpacked/packages/segmentation-evaluator/utils/WebTestingSegmentUtil.js":
/*!*********************************************************************************************!*\
  !*** ./dist/server-unpacked/packages/segmentation-evaluator/utils/WebTestingSegmentUtil.js ***!
  \*********************************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.normalizeWebTestingCampaignsMap = normalizeWebTestingCampaignsMap;
exports.parseWebTestingCampaignsFromContext = parseWebTestingCampaignsFromContext;
exports.evaluateWebTestingCampaignVariation = evaluateWebTestingCampaignVariation;
var ApiEnum_1 = __webpack_require__(/*! ../../../enums/ApiEnum */ "./dist/server-unpacked/enums/ApiEnum.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../../../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
/**
 * Normalizes Web Testing campaign map keys and variation values to strings.
 * @param {Record<string, unknown>} rawAssignments - The raw assignments map from the context.
 * @returns {Record<string, string>} - The normalized assignments map with campaignId as key and variationId as value.
 */
function normalizeWebTestingCampaignsMap(rawAssignments) {
  // Turn the raw assignments map into a simple string map for regex matching.
  var campaignIdToVariationId = {};
  for (var _i = 0, _a = Object.keys(rawAssignments); _i < _a.length; _i++) {
    var campaignId = _a[_i];
    var assignedVariationId = rawAssignments[campaignId];
    if (!(0, DataTypeUtil_1.isUndefined)(assignedVariationId) && !(0, DataTypeUtil_1.isNull)(assignedVariationId) && String(campaignId).length > 0
    // Ignore empty keys; null/undefined variations mean nothing assigned for that id.
    ) {
      campaignIdToVariationId[String(campaignId)] = String(assignedVariationId);
    }
  }
  return campaignIdToVariationId;
}
/**
 * Parses `context.platformVariables.webTestingCampaigns` (JSON string or plain object).
 * @param {ContextModel} context - The context model containing platform variables for the evaluation.
 * @param {ServiceContainer} serviceContainer - The service container for accessing services like the log manager.
 * @returns {Record<string, string> | null} A record mapping campaign IDs to variation IDs, or null if invalid/missing.
 */
function parseWebTestingCampaignsFromContext(context, serviceContainer) {
  var _a;
  var webTestingCampaignsInput = (_a = context.getPlatformVariables()) === null || _a === void 0 ? void 0 : _a.webTestingCampaigns;
  // No payload from the integration means empty assignments map.
  if ((0, DataTypeUtil_1.isNull)(webTestingCampaignsInput) || (0, DataTypeUtil_1.isUndefined)(webTestingCampaignsInput)) {
    return null;
  }
  // SDK already forwarded a plain campaignId -> variationId object.
  if ((0, DataTypeUtil_1.isObject)(webTestingCampaignsInput)) {
    return normalizeWebTestingCampaignsMap(webTestingCampaignsInput);
  }
  // Some stacks pass JSON text (cookie, SSR prop, tag); parse it only if it's an object.
  if ((0, DataTypeUtil_1.isString)(webTestingCampaignsInput)) {
    var trimmedWebTestingCampaignsJson = webTestingCampaignsInput.trim();
    if (trimmedWebTestingCampaignsJson === '') {
      // Empty JSON string is invalid.
      return null;
    }
    try {
      // extract all "key": tokens and check for duplicates before parsing swallows them
      var allCampaignIdTokens = trimmedWebTestingCampaignsJson.match(/"([^"\\]*)"\s*:/g);
      if (allCampaignIdTokens) {
        var campaignIds = allCampaignIdTokens.map(function (token) {
          return token.replace(/"\s*:$/, '').slice(1);
        });
        var hasDuplicateCampaignId = campaignIds.length !== new Set(campaignIds).size;
        if (hasDuplicateCampaignId) {
          serviceContainer.getLogManager().errorLog('INVALID_WEB_TESTING_CAMPAIGNS_DUPLICATE_KEY', {}, {
            an: ApiEnum_1.ApiEnum.GET_FLAG,
            uuid: context.getUuid(),
            sId: context.getSessionId()
          });
        }
      }
      // Parse the JSON string into an object.
      var parsedAssignments = JSON.parse(trimmedWebTestingCampaignsJson);
      if ((0, DataTypeUtil_1.isObject)(parsedAssignments)) {
        return normalizeWebTestingCampaignsMap(parsedAssignments);
      }
      // Parsed fine but it's an array/string/etc. Invalid shape.
      serviceContainer.getLogManager().errorLog('INVALID_WEB_TESTING_CAMPAIGNS_JSON', {}, {
        an: ApiEnum_1.ApiEnum.GET_FLAG,
        uuid: context.getUuid(),
        sId: context.getSessionId()
      });
    } catch (_b) {
      // Malformed JSON; treat like missing assignments.
      serviceContainer.getLogManager().errorLog('INVALID_WEB_TESTING_CAMPAIGNS_JSON', {}, {
        an: ApiEnum_1.ApiEnum.GET_FLAG,
        uuid: context.getUuid(),
        sId: context.getSessionId()
      });
    }
    return null;
  }
  // Booleans/numbers/other odd types are invalid.
  if (!(0, DataTypeUtil_1.isUndefined)(webTestingCampaignsInput) && !(0, DataTypeUtil_1.isNull)(webTestingCampaignsInput)) {
    var kind = (0, DataTypeUtil_1.isArray)(webTestingCampaignsInput) ? 'array' : (0, DataTypeUtil_1.getType)(webTestingCampaignsInput).toLowerCase();
    serviceContainer.getLogManager().errorLog('INVALID_WEB_TESTING_CAMPAIGNS_TYPE', {
      kind: kind
    }, {
      an: ApiEnum_1.ApiEnum.GET_FLAG,
      uuid: context.getUuid(),
      sId: context.getSessionId()
    });
  }
  return null;
}
/**
 * Evaluates campaignVariation operand encoding:
 * - "!C" — user is not in campaign C (no entry in map)
 * - "C_!V" — user is in campaign C and assigned variation is not V
 * - "C_V" — user is in campaign C with variation V
 * - "C" (digits only) — user is in campaign C (any variation)
 */
function evaluateWebTestingCampaignVariation(campaignVariationOperand, assignedVariationsByCampaignId) {
  // Null means empty assignments map.
  var assignments = assignedVariationsByCampaignId !== null && assignedVariationsByCampaignId !== void 0 ? assignedVariationsByCampaignId : {};
  // !123 — user should not be in campaign 123.
  var match = /^!(\d+)$/.exec(campaignVariationOperand);
  if (match) {
    var campaignId = match[1];
    return {
      result: !Object.prototype.hasOwnProperty.call(assignments, campaignId),
      invalidFormat: false
    };
  }
  // 123_!4 — in campaign 123 but not the variation 4.
  match = /^(\d+)_!(\d+)$/.exec(campaignVariationOperand);
  if (match) {
    var campaignId = match[1];
    var variationId = match[2];
    if (!Object.prototype.hasOwnProperty.call(assignments, campaignId)) {
      return {
        result: false,
        invalidFormat: false
      };
    }
    return {
      result: assignments[campaignId] !== variationId,
      invalidFormat: false
    };
  }
  // 123_4 — must be exactly that campaign and variation.
  match = /^(\d+)_(\d+)$/.exec(campaignVariationOperand);
  if (match) {
    var campaignId = match[1];
    var variationId = match[2];
    if (!Object.prototype.hasOwnProperty.call(assignments, campaignId)) {
      return {
        result: false,
        invalidFormat: false
      };
    }
    return {
      result: assignments[campaignId] === variationId,
      invalidFormat: false
    };
  }
  // 123 — in the campaign, any variation counts.
  match = /^(\d+)$/.exec(campaignVariationOperand);
  if (match) {
    var campaignId = match[1];
    return {
      result: Object.prototype.hasOwnProperty.call(assignments, campaignId),
      invalidFormat: false
    };
  }
  // Invalid format.
  return {
    result: false,
    invalidFormat: true
  };
}

/***/ }),

/***/ "./dist/server-unpacked/packages/storage/Connector.js":
/*!************************************************************!*\
  !*** ./dist/server-unpacked/packages/storage/Connector.js ***!
  \************************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.Connector = void 0;
var Connector = /** @class */function () {
  function Connector() {}
  return Connector;
}();
exports.Connector = Connector;

/***/ }),

/***/ "./dist/server-unpacked/packages/storage/Storage.js":
/*!**********************************************************!*\
  !*** ./dist/server-unpacked/packages/storage/Storage.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.Storage = void 0;
// TODO: move to file
// enum ConnectorEnum {
//   MEMORY = 'memory',
//   REDIS = 'redis'
// }
var Storage = /** @class */function () {
  // public storageType: dynamic;
  function Storage(connector) {
    var _a, _b, _c, _d;
    if (((_d = (_c = (_b = (_a = connector === null || connector === void 0 ? void 0 : connector.prototype) === null || _a === void 0 ? void 0 : _a.constructor) === null || _b === void 0 ? void 0 : _b.toString()) === null || _c === void 0 ? void 0 : _c.trim()) === null || _d === void 0 ? void 0 : _d.substring(0, 5)) === 'class') {
      this.connector = new connector();
    } else {
      this.connector = connector;
    }
  }
  Storage.prototype.getConnector = function () {
    return this.connector;
  };
  return Storage;
}();
exports.Storage = Storage;

/***/ }),

/***/ "./dist/server-unpacked/packages/storage/connectors/BrowserStorageConnector.js":
/*!*************************************************************************************!*\
  !*** ./dist/server-unpacked/packages/storage/connectors/BrowserStorageConnector.js ***!
  \*************************************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __extends = this && this.__extends || function () {
  var extendStatics = function (d, b) {
    extendStatics = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (d, b) {
      d.__proto__ = b;
    } || function (d, b) {
      for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
    };
    return extendStatics(d, b);
  };
  return function (d, b) {
    if (typeof b !== "function" && b !== null) throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
    extendStatics(d, b);
    function __() {
      this.constructor = d;
    }
    d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
  };
}();
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.BrowserStorageConnector = void 0;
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
var constants_1 = __webpack_require__(/*! ../../../constants */ "./dist/server-unpacked/constants/index.js");
var PromiseUtil_1 = __webpack_require__(/*! ../../../utils/PromiseUtil */ "./dist/server-unpacked/utils/PromiseUtil.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../../../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var FunctionUtil_1 = __webpack_require__(/*! ../../../utils/FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
var Connector_1 = __webpack_require__(/*! ../Connector */ "./dist/server-unpacked/packages/storage/Connector.js");
/**
 * A class that provides browser storage functionality for managing feature flags and experiments data
 * @class BrowserStorageConnector
 */
var BrowserStorageConnector = /** @class */function (_super) {
  __extends(BrowserStorageConnector, _super);
  /**
   * Creates an instance of BrowserStorageConnector
   * @param {ClientStorageOptions} [options] - Configuration options for the storage connector
   * @param {string} defaultStorageKey - Default key for storage
   * @param {Storage} [options.provider] - Storage provider (defaults to window.localStorage)
   * @param {boolean} [options.isDisabled] - Whether storage operations should be disabled
   * @param {boolean} [options.alwaysUseCachedSettings] - Whether to always use cached settings
   * @param {number} [options.ttl] - Custom TTL in milliseconds (defaults to Constants.SETTINGS_TTL)
   */
  function BrowserStorageConnector(options, defaultStorageKey, logManager) {
    var _this = _super.call(this) || this;
    _this.SETTINGS_KEY = constants_1.Constants.DEFAULT_SETTINGS_STORAGE_KEY;
    _this.storageKey = (options === null || options === void 0 ? void 0 : options.key) || defaultStorageKey;
    _this.logManager = logManager;
    _this.storage = (options === null || options === void 0 ? void 0 : options.provider) || window.localStorage;
    _this.isDisabled = (options === null || options === void 0 ? void 0 : options.isDisabled) || false;
    _this.alwaysUseCachedSettings = (options === null || options === void 0 ? void 0 : options.alwaysUseCachedSettings) || false;
    //options.ttl should be greater than 1 minute
    if (!(0, DataTypeUtil_1.isNumber)(options === null || options === void 0 ? void 0 : options.ttl) || options.ttl < constants_1.Constants.MIN_TTL_MS) {
      _this.logManager.debug('TTL is not passed or invalid (less than 1 minute), using default value of 2 hours');
      _this.ttl = constants_1.Constants.SETTINGS_TTL;
    } else {
      _this.ttl = (options === null || options === void 0 ? void 0 : options.ttl) || constants_1.Constants.SETTINGS_TTL;
    }
    if (!(0, DataTypeUtil_1.isBoolean)(options === null || options === void 0 ? void 0 : options.alwaysUseCachedSettings)) {
      _this.logManager.debug('AlwaysUseCachedSettings is not passed or invalid, using default value of false');
      _this.alwaysUseCachedSettings = false;
    } else {
      _this.alwaysUseCachedSettings = (options === null || options === void 0 ? void 0 : options.alwaysUseCachedSettings) || false;
    }
    return _this;
  }
  /**
   * Retrieves all stored data from the storage
   * @private
   * @returns {Record<string, StorageData>} Object containing all stored data
   */
  BrowserStorageConnector.prototype.getStoredData = function () {
    if (this.isDisabled) return {};
    try {
      var data = this.storage.getItem(this.storageKey);
      return data ? JSON.parse(data) : {};
    } catch (error) {
      this.logManager.errorLog('ERROR_READING_DATA_FROM_BROWSER_STORAGE', {
        err: (0, FunctionUtil_1.getFormattedErrorMessage)(error)
      }, {
        an: constants_1.Constants.STORAGE
      });
      return {};
    }
  };
  /**
   * Saves data to the storage
   * @private
   * @param {Record<string, StorageData>} data - The data object to be stored
   */
  BrowserStorageConnector.prototype.storeData = function (data) {
    if (this.isDisabled) return;
    try {
      var serializedData = JSON.stringify(data);
      this.storage.setItem(this.storageKey, serializedData);
    } catch (error) {
      this.logManager.errorLog('ERROR_STORING_DATA_IN_BROWSER_STORAGE', {
        err: (0, FunctionUtil_1.getFormattedErrorMessage)(error)
      }, {
        an: constants_1.Constants.STORAGE
      });
    }
  };
  /**
   * Stores feature flag or experiment data for a specific user
   * @public
   * @param {StorageData} data - The data to be stored, containing feature flag or experiment information
   * @returns {Promise<void>} A promise that resolves when the data is successfully stored
   */
  BrowserStorageConnector.prototype.set = function (data) {
    var deferredObject = new PromiseUtil_1.Deferred();
    if (this.isDisabled) {
      deferredObject.resolve();
    } else {
      try {
        var storedData = this.getStoredData();
        var key = "".concat(data.featureKey, "_").concat(data.userId);
        storedData[key] = data;
        this.storeData(storedData);
        this.logManager.info("Stored data in storage for key: ".concat(key));
        deferredObject.resolve();
      } catch (error) {
        this.logManager.errorLog('ERROR_STORING_DATA_IN_BROWSER_STORAGE', {
          err: (0, FunctionUtil_1.getFormattedErrorMessage)(error)
        }, {
          an: constants_1.Constants.STORAGE
        });
        deferredObject.reject(error);
      }
    }
    return deferredObject.promise;
  };
  /**
   * Retrieves stored feature flag or experiment data for a specific user
   * @public
   * @param {string} featureKey - The key of the feature flag or experiment
   * @param {string} userId - The ID of the user
   * @returns {Promise<StorageData | Record<string, any>>} A promise that resolves to the stored data or {} if not found
   */
  BrowserStorageConnector.prototype.get = function (featureKey, userId) {
    var _a;
    var deferredObject = new PromiseUtil_1.Deferred();
    if (this.isDisabled) {
      deferredObject.resolve({});
    } else {
      try {
        var storedData = this.getStoredData();
        var key = "".concat(featureKey, "_").concat(userId);
        var dataToReturn = (_a = storedData[key]) !== null && _a !== void 0 ? _a : {};
        this.logManager.info("Retrieved data from storage for key: ".concat(key));
        deferredObject.resolve(dataToReturn);
      } catch (error) {
        this.logManager.errorLog('ERROR_READING_DATA_FROM_BROWSER_STORAGE', {
          err: (0, FunctionUtil_1.getFormattedErrorMessage)(error)
        }, {
          an: constants_1.Constants.STORAGE
        });
        deferredObject.resolve({});
      }
    }
    return deferredObject.promise;
  };
  /**
   * Gets the settings from storage with TTL check and validates sdkKey and accountId
   * @public
   * @param {string} sdkKey - The sdkKey to match
   * @param {number|string} accountId - The accountId to match
   * @returns {Promise<ISettingsData>} A promise that resolves to the ISettingsData or empty object if not found
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  BrowserStorageConnector.prototype.getSettings = function (accountId, sdkKey) {
    var deferredObject = new PromiseUtil_1.Deferred();
    if (this.isDisabled) {
      deferredObject.resolve({});
    } else {
      try {
        var storedData = this.getStoredData();
        var settingsData = storedData[this.SETTINGS_KEY];
        // Decode sdkKey if present
        if (settingsData && settingsData.settings && settingsData.settings.sdkKey) {
          try {
            settingsData.settings.sdkKey = atob(settingsData.settings.sdkKey);
          } catch (e) {
            this.logManager.errorLog('ERROR_DECODING_SDK_KEY_FROM_STORAGE', {
              err: (0, FunctionUtil_1.getFormattedErrorMessage)(e)
            }, {
              an: constants_1.Constants.STORAGE
            });
          }
        }
        deferredObject.resolve(settingsData);
      } catch (error) {
        deferredObject.resolve({});
      }
    }
    return deferredObject.promise;
  };
  /**
   * Sets the settings in storage with current timestamp
   * @public
   * @param {ISettingsData} data - The settings data to be stored
   * @returns {Promise<void>} A promise that resolves when the settings are successfully stored
   */
  BrowserStorageConnector.prototype.setSettings = function (data) {
    var deferredObject = new PromiseUtil_1.Deferred();
    if (this.isDisabled) {
      deferredObject.resolve();
    } else {
      try {
        var storedData = this.getStoredData();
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
  };
  /**
   * Removes stored flag decision data for a user from browser storage.
   *
   * @param featureKey - Feature to delete, or null to delete all features for the user.
   * @param userId - User id whose stored decisions should be removed.
   * @returns {Promise<void>} Resolves when removal completes.
   */
  BrowserStorageConnector.prototype.removeStoredDecisionData = function (featureKey, userId) {
    var _this = this;
    var deferredObject = new PromiseUtil_1.Deferred();
    // Disabled storage and calls without a user id are a successful no-op.
    if (this.isDisabled || !userId) {
      deferredObject.resolve();
      return deferredObject.promise;
    }
    try {
      var storedData_1 = this.getStoredData();
      // A specific feature is stored under featureKey_userId. Null means wipe every feature.
      if (!(0, DataTypeUtil_1.isNull)(featureKey) && !(0, DataTypeUtil_1.isUndefined)(featureKey)) {
        var storageEntryKey = "".concat(featureKey, "_").concat(userId);
        delete storedData_1[storageEntryKey];
      } else {
        // Keep cached settings and other users. Only this user's decision rows are removed.
        Object.keys(storedData_1).forEach(function (storageEntryKey) {
          if (storageEntryKey === _this.SETTINGS_KEY) {
            return;
          }
          var storageEntry = storedData_1[storageEntryKey];
          // Match on the stored user id, because the map key also contains the feature name.
          if (storageEntry && String(storageEntry.userId) === String(userId)) {
            delete storedData_1[storageEntryKey];
          }
        });
      }
      this.storeData(storedData_1);
      deferredObject.resolve();
    } catch (error) {
      // StorageService logs this rejection and turns it into a false result.
      this.logManager.errorLog('ERROR_STORING_DATA_IN_BROWSER_STORAGE', {
        err: (0, FunctionUtil_1.getFormattedErrorMessage)(error)
      }, {
        an: constants_1.Constants.STORAGE
      });
      deferredObject.reject(error);
    }
    return deferredObject.promise;
  };
  return BrowserStorageConnector;
}(Connector_1.Connector);
exports.BrowserStorageConnector = BrowserStorageConnector;

/***/ }),

/***/ "./dist/server-unpacked/packages/storage/index.js":
/*!********************************************************!*\
  !*** ./dist/server-unpacked/packages/storage/index.js ***!
  \********************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.Storage = void 0;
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
var Storage_1 = __webpack_require__(/*! ./Storage */ "./dist/server-unpacked/packages/storage/Storage.js");
Object.defineProperty(exports, "Storage", ({
  enumerable: true,
  get: function () {
    return Storage_1.Storage;
  }
}));

/***/ }),

/***/ "./dist/server-unpacked/services/BatchEventsQueue.js":
/*!***********************************************************!*\
  !*** ./dist/server-unpacked/services/BatchEventsQueue.js ***!
  \***********************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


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
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
var __importDefault = this && this.__importDefault || function (mod) {
  return mod && mod.__esModule ? mod : {
    "default": mod
  };
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.BatchEventsQueue = void 0;
var constants_1 = __webpack_require__(/*! ../constants */ "./dist/server-unpacked/constants/index.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var LogMessageUtil_1 = __webpack_require__(/*! ../utils/LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
var log_messages_1 = __webpack_require__(/*! ../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var BatchEventsDispatcher_1 = __importDefault(__webpack_require__(/*! ../utils/BatchEventsDispatcher */ "./dist/server-unpacked/utils/BatchEventsDispatcher.js"));
var SDKMetaUtil_1 = __webpack_require__(/*! ../utils/SDKMetaUtil */ "./dist/server-unpacked/utils/SDKMetaUtil.js");
var BatchEventsQueue = /** @class */function () {
  /**
   * Constructor for the BatchEventsQueue
   * @param config - The configuration for the batch events queue
   */
  function BatchEventsQueue(config, logManager) {
    if (config === void 0) {
      config = {};
    }
    this.queue = [];
    this.timer = null;
    this.isEdgeEnvironment = false;
    this.logManager = logManager;
    if ((0, DataTypeUtil_1.isBoolean)(config.isEdgeEnvironment)) {
      this.isEdgeEnvironment = config.isEdgeEnvironment;
    }
    if ((0, DataTypeUtil_1.isNumber)(config.requestTimeInterval) && config.requestTimeInterval >= 1) {
      this.requestTimeInterval = config.requestTimeInterval;
    } else {
      this.requestTimeInterval = constants_1.Constants.DEFAULT_REQUEST_TIME_INTERVAL;
      if (!this.isEdgeEnvironment) {
        this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.EVENT_BATCH_DEFAULTS, {
          parameter: 'requestTimeInterval',
          minLimit: 0,
          defaultValue: this.requestTimeInterval.toString()
        }));
      }
    }
    if ((0, DataTypeUtil_1.isNumber)(config.eventsPerRequest) && config.eventsPerRequest > 0 && config.eventsPerRequest <= constants_1.Constants.MAX_EVENTS_PER_REQUEST) {
      this.eventsPerRequest = config.eventsPerRequest;
    } else if (config.eventsPerRequest > constants_1.Constants.MAX_EVENTS_PER_REQUEST) {
      this.eventsPerRequest = constants_1.Constants.MAX_EVENTS_PER_REQUEST;
      this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.EVENT_BATCH_MAX_LIMIT, {
        parameter: 'eventsPerRequest',
        maxLimit: constants_1.Constants.MAX_EVENTS_PER_REQUEST.toString()
      }));
    } else {
      this.eventsPerRequest = constants_1.Constants.DEFAULT_EVENTS_PER_REQUEST;
      this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.EVENT_BATCH_DEFAULTS, {
        parameter: 'eventsPerRequest',
        minLimit: 0,
        defaultValue: this.eventsPerRequest.toString()
      }));
    }
    this.flushCallback = (0, DataTypeUtil_1.isFunction)(config.flushCallback) ? config.flushCallback : function () {};
    this.accountId = config.accountId;
    return this;
  }
  BatchEventsQueue.prototype.injectServiceContainer = function (serviceContainer) {
    this.serviceContainer = serviceContainer;
  };
  /**
   * Enqueues an event
   * @param payload - The event to enqueue
   */
  BatchEventsQueue.prototype.enqueue = function (payload) {
    var _a, _b, _c, _d, _e, _f;
    // Block enqueue while panic mode is active — the event must not be queued or dispatched.
    if ((_b = (_a = this.serviceContainer) === null || _a === void 0 ? void 0 : _a.getPanicModeForcedRefreshControlService()) === null || _b === void 0 ? void 0 : _b.isPanicModeActivated()) {
      var eventName = (_f = (_e = (_d = (_c = payload === null || payload === void 0 ? void 0 : payload.d) === null || _c === void 0 ? void 0 : _c.event) === null || _d === void 0 ? void 0 : _d.props) === null || _e === void 0 ? void 0 : _e.name) !== null && _f !== void 0 ? _f : 'event';
      this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.API_BLOCKED_BY_PANIC_MODE, {
        apiName: eventName
      }));
      return;
    }
    // Enqueue the event in the queue
    this.queue.push(payload);
    this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.EVENT_QUEUE, {
      queueType: 'batch',
      event: JSON.stringify(payload)
    }));
    // In edge environments, automatic batching/timer is skipped; flushing is expected to be triggered manually
    if (!this.isEdgeEnvironment && !this.timer) {
      // Create a new batch timer if it is not already created during the enqueue operation
      this.createNewBatchTimer();
    }
    // If the queue length is equal to or exceeds the events per request, flush the queue
    if (this.queue.length >= this.eventsPerRequest) {
      this.flush();
    }
  };
  /**
   * Flushes the queue
   * @param manual - Whether the flush is manual or not
   */
  BatchEventsQueue.prototype.flush = function () {
    return __awaiter(this, arguments, void 0, function (manual) {
      var discardedCount, tempQueue_1, discardedCount;
      var _this = this;
      if (manual === void 0) {
        manual = false;
      }
      return __generator(this, function (_a) {
        switch (_a.label) {
          case 0:
            if (this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) {
              this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.API_BLOCKED_BY_PANIC_MODE, {
                apiName: 'flushEvents'
              }));
              discardedCount = this.discardQueuedEvents();
              if (discardedCount > 0) {
                this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.EVENTS_DISCARDED_DUE_TO_PANIC_MODE, {
                  count: discardedCount
                }));
              }
              return [2 /*return*/, new Promise(function (resolve) {
                resolve({
                  status: 'success',
                  events: []
                });
              })];
            }
            if (!this.queue.length) return [3 /*break*/, 2];
            this.logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.EVENT_BATCH_BEFORE_FLUSHING, {
              manually: manual ? 'manually' : '',
              length: this.queue.length,
              accountId: this.accountId,
              timer: manual ? 'Timer will be cleared and registered again' : ''
            }));
            tempQueue_1 = manual ? this.queue.splice(0, this.queue.length) // drain everything if manual flush
            : this.queue.splice(0, this.eventsPerRequest);
            // Panic can latch after flush started (TTS-3132). Do not send events already drained.
            if (this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) {
              this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.API_BLOCKED_BY_PANIC_MODE, {
                apiName: 'flushEvents'
              }));
              discardedCount = this.discardQueuedEvents();
              if (discardedCount > 0) {
                this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.EVENTS_DISCARDED_DUE_TO_PANIC_MODE, {
                  count: discardedCount
                }));
              }
              return [2 /*return*/, {
                status: 'success',
                events: []
              }];
            }
            return [4 /*yield*/, BatchEventsDispatcher_1.default.dispatch(this.serviceContainer, {
              ev: tempQueue_1
            }, this.flushCallback, Object.assign({}, {
              a: this.accountId,
              env: this.serviceContainer.getSettingsService().sdkKey,
              sn: SDKMetaUtil_1.SDKMetaUtil.getInstance().getSdkName(),
              sv: SDKMetaUtil_1.SDKMetaUtil.getInstance().getVersion()
            })).then(function (result) {
              if (result.status === 'success') {
                _this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.EVENT_BATCH_After_FLUSHING, {
                  manually: manual ? 'manually' : '',
                  length: tempQueue_1.length
                }));
                return result;
              } else {
                // Preserve ordering: failed events should be retried before newer enqueued events
                _this.queue = tempQueue_1.concat(_this.queue);
                return result;
              }
            }).catch(function () {
              // Preserve ordering: failed events should be retried before newer enqueued events
              _this.queue = tempQueue_1.concat(_this.queue);
              return {
                status: 'error',
                events: tempQueue_1
              };
            })];
          case 1:
            return [2 /*return*/, _a.sent()];
          case 2:
            this.logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.BATCH_QUEUE_EMPTY));
            return [2 /*return*/, new Promise(function (resolve) {
              resolve({
                status: 'success',
                events: []
              });
            })];
        }
      });
    });
  };
  /**
   * Creates a new batch timer
   */
  BatchEventsQueue.prototype.createNewBatchTimer = function () {
    var _this = this;
    // Use a one-shot timer to avoid waking up when the queue is empty.
    this.timer = setTimeout(function () {
      return __awaiter(_this, void 0, void 0, function () {
        return __generator(this, function (_a) {
          switch (_a.label) {
            case 0:
              this.timer = null;
              return [4 /*yield*/, this.flush()];
            case 1:
              _a.sent();
              // Create a new batch timer if there are still events in the queue after the flush
              if (this.queue.length) {
                this.createNewBatchTimer();
              }
              return [2 /*return*/];
          }
        });
      });
    }, this.requestTimeInterval * 1000);
  };
  /**
   * Clears the request timer
   */
  BatchEventsQueue.prototype.clearRequestTimer = function () {
    clearTimeout(this.timer);
    this.timer = null;
  };
  /**
   * Drops queued events without sending them and cancels the batch timer.
   * Called as soon as panic latches from off to on so a later flushEvents cannot
   * transmit events that were queued before panic (TTS-3132).
   *
   * @returns Number of events discarded
   */
  BatchEventsQueue.prototype.discardQueuedEvents = function () {
    var discardedCount = this.queue.length;
    this.queue = [];
    if (!this.isEdgeEnvironment) {
      this.clearRequestTimer();
    }
    return discardedCount;
  };
  /**
   * Flushes the queue and clears the timer
   */
  BatchEventsQueue.prototype.flushAndClearTimer = function () {
    return __awaiter(this, void 0, void 0, function () {
      var flushResult;
      return __generator(this, function (_a) {
        switch (_a.label) {
          case 0:
            if (!this.isEdgeEnvironment) {
              this.clearRequestTimer();
            }
            return [4 /*yield*/, this.flush(true)];
          case 1:
            flushResult = _a.sent();
            return [2 /*return*/, flushResult];
        }
      });
    });
  };
  return BatchEventsQueue;
}();
exports.BatchEventsQueue = BatchEventsQueue;
exports["default"] = BatchEventsQueue;

/***/ }),

/***/ "./dist/server-unpacked/services/CampaignDecisionService.js":
/*!******************************************************************!*\
  !*** ./dist/server-unpacked/services/CampaignDecisionService.js ***!
  \******************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.CampaignDecisionService = void 0;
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
var decision_maker_1 = __webpack_require__(/*! ../packages/decision-maker */ "./dist/server-unpacked/packages/decision-maker/index.js");
var constants_1 = __webpack_require__(/*! ../constants */ "./dist/server-unpacked/constants/index.js");
var CampaignTypeEnum_1 = __webpack_require__(/*! ../enums/CampaignTypeEnum */ "./dist/server-unpacked/enums/CampaignTypeEnum.js");
var log_messages_1 = __webpack_require__(/*! ../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var LogMessageUtil_1 = __webpack_require__(/*! ../utils/LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
var CampaignDecisionService = /** @class */function () {
  function CampaignDecisionService() {}
  /**
   * Calculate if this user should become part of the campaign or not
   *
   * @param {String} userId the unique ID assigned to a user
   * @param {Object} campaign fot getting the value of traffic allotted to the campaign
   *
   * @return {Boolean} if User is a part of Campaign or not
   */
  CampaignDecisionService.prototype.isUserPartOfCampaign = function (context, campaign, serviceContainer) {
    if (!campaign || !context.getId()) {
      return false;
    }
    var userId = context.getId();
    var bucketingSeed = context.getBucketingSeed();
    var bucketingId = bucketingSeed || userId;
    // check if campaign is rollout or personalize
    var isRolloutOrPersonalize = campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT || campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE;
    // get salt
    var salt = isRolloutOrPersonalize ? campaign.getVariations()[0].getSalt() : campaign.getSalt();
    // get traffic allocation
    var trafficAllocation = isRolloutOrPersonalize ? campaign.getVariations()[0].getWeight() : campaign.getTraffic();
    // get bucket key using resolved bucketingId
    var bucketKey = salt ? "".concat(salt, "_").concat(bucketingId) : "".concat(campaign.getId(), "_").concat(bucketingId);
    // get bucket value for user
    var valueAssignedToUser = new decision_maker_1.DecisionMaker().getBucketValueForUser(bucketKey);
    // check if user is part of campaign
    var isUserPart = valueAssignedToUser !== 0 && valueAssignedToUser <= trafficAllocation;
    serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.USER_PART_OF_CAMPAIGN, {
      userId: bucketingId !== userId ? "".concat(userId, " (Seed: ").concat(bucketingId, ")") : userId,
      notPart: isUserPart ? '' : 'not',
      campaignKey: campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.AB ? campaign.getKey() : campaign.getName() + '_' + campaign.getRuleKey()
    }));
    return isUserPart;
  };
  /**
   * Returns the Variation by checking the Start and End Bucket Allocations of each Variation
   *
   * @param {Object} campaign which contains the variations
   * @param {Number} bucketValue the bucket Value of the user
   *
   * @return {Object|null} variation data allotted to the user or null if not
   */
  CampaignDecisionService.prototype.getVariation = function (variations, bucketValue) {
    for (var i = 0; i < variations.length; i++) {
      var variation = variations[i];
      if (bucketValue >= variation.getStartRangeVariation() && bucketValue <= variation.getEndRangeVariation()) {
        return variation;
      }
    }
    return null;
  };
  CampaignDecisionService.prototype.checkInRange = function (variation, bucketValue) {
    if (bucketValue >= variation.getStartRangeVariation() && bucketValue <= variation.getEndRangeVariation()) {
      return variation;
    }
  };
  /**
   * Validates the User ID and generates Variation into which the User is bucketed in.
   *
   * @param {String} userId the unique ID assigned to User
   * @param {Object} campaign the Campaign of which User is a part of
   *
   * @return {Object|null} variation data into which user is bucketed in or null if not
   */
  CampaignDecisionService.prototype.bucketUserToVariation = function (context, accountId, campaign, serviceContainer) {
    var multiplier;
    var userId = context.getId();
    var bucketingSeed = context.getBucketingSeed();
    var bucketingId = bucketingSeed || userId;
    if (!campaign || !bucketingId) {
      return null;
    }
    if (campaign.getTraffic()) {
      multiplier = 1;
    }
    var percentTraffic = campaign.getTraffic();
    // get salt
    var salt = campaign.getSalt();
    // get bucket key using resolved bucketingId
    var bucketKey = salt ? "".concat(salt, "_").concat(accountId, "_").concat(bucketingId) : "".concat(campaign.getId(), "_").concat(accountId, "_").concat(bucketingId);
    // get hash value
    var hashValue = new decision_maker_1.DecisionMaker().generateHashValue(bucketKey);
    var bucketValue = new decision_maker_1.DecisionMaker().generateBucketValue(hashValue, constants_1.Constants.MAX_TRAFFIC_VALUE, multiplier);
    serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.USER_BUCKET_TO_VARIATION, {
      userId: bucketingId !== userId ? "".concat(userId, " (Seed: ").concat(bucketingId, ")") : userId,
      campaignKey: campaign.getKey(),
      percentTraffic: percentTraffic,
      bucketValue: bucketValue,
      hashValue: hashValue
    }));
    return this.getVariation(campaign.getVariations(), bucketValue);
  };
  CampaignDecisionService.prototype.getPreSegmentationDecision = function (campaign, context, serviceContainer) {
    return __awaiter(this, void 0, void 0, function () {
      var campaignType, segments, preSegmentationResult;
      return __generator(this, function (_a) {
        switch (_a.label) {
          case 0:
            campaignType = campaign.getType();
            segments = {};
            if (campaignType === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT || campaignType === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE) {
              segments = campaign.getVariations()[0].getSegments();
            } else if (campaignType === CampaignTypeEnum_1.CampaignTypeEnum.AB) {
              segments = campaign.getSegments();
            }
            if (!((0, DataTypeUtil_1.isObject)(segments) && !Object.keys(segments).length)) return [3 /*break*/, 1];
            serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SEGMENTATION_SKIP, {
              userId: context.getId(),
              campaignKey: campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.AB ? campaign.getKey() : campaign.getName() + '_' + campaign.getRuleKey()
            }));
            return [2 /*return*/, true];
          case 1:
            return [4 /*yield*/, serviceContainer.getSegmentationManager().validateSegmentation(segments, context.getCustomVariables())];
          case 2:
            preSegmentationResult = _a.sent();
            if (!preSegmentationResult) {
              serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SEGMENTATION_STATUS, {
                userId: context.getId(),
                campaignKey: campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.AB ? campaign.getKey() : campaign.getName() + '_' + campaign.getRuleKey(),
                status: 'failed'
              }));
              return [2 /*return*/, false];
            }
            serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SEGMENTATION_STATUS, {
              userId: context.getId(),
              campaignKey: campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.AB ? campaign.getKey() : campaign.getName() + '_' + campaign.getRuleKey(),
              status: 'passed'
            }));
            return [2 /*return*/, true];
        }
      });
    });
  };
  CampaignDecisionService.prototype.getVariationAlloted = function (context, accountId, campaign, serviceContainer) {
    var isUserPart = this.isUserPartOfCampaign(context, campaign, serviceContainer);
    if (campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT || campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE) {
      if (isUserPart) {
        return campaign.getVariations()[0];
      } else {
        return null;
      }
    } else {
      if (isUserPart) {
        return this.bucketUserToVariation(context, accountId, campaign, serviceContainer);
      } else {
        return null;
      }
    }
  };
  return CampaignDecisionService;
}();
exports.CampaignDecisionService = CampaignDecisionService;

/***/ }),

/***/ "./dist/server-unpacked/services/GetFlagsBatchContext.js":
/*!***************************************************************!*\
  !*** ./dist/server-unpacked/services/GetFlagsBatchContext.js ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.supportsParallelGetFlagsBatches = supportsParallelGetFlagsBatches;
exports.getBatchScopedSegmentationManager = getBatchScopedSegmentationManager;
exports.getCurrentGetFlagsBatchContext = getCurrentGetFlagsBatchContext;
exports.runWithGetFlagsBatchContext = runWithGetFlagsBatchContext;
var SegmentationManger_1 = __webpack_require__(/*! ../packages/segmentation-evaluator/core/SegmentationManger */ "./dist/server-unpacked/packages/segmentation-evaluator/core/SegmentationManger.js");
var getFlagsBatchAsyncLocalStorage = null;
/**
 * Initializes AsyncLocalStorage on Node so getFlags batch workers stay isolated from getFlag().
 *
 * @returns AsyncLocalStorage wrapper when running on Node, otherwise null.
 */
function initGetFlagsBatchAsyncLocalStorage() {
  var _a;
  if (typeof process === 'undefined' || !((_a = process.versions) === null || _a === void 0 ? void 0 : _a.node)) {
    // Browser bundle has no Node async_hooks support.
    return null;
  }
  try {
    // eval('require') keeps browser bundlers from resolving async_hooks at build time.
    var AsyncLocalStorage = eval('require')('async_hooks').AsyncLocalStorage;
    var asyncLocalStorage_1 = new AsyncLocalStorage();
    return {
      run: function (batchWorkerContext, batchEvaluationCallback) {
        return asyncLocalStorage_1.run(batchWorkerContext, batchEvaluationCallback);
      },
      getStore: function () {
        return asyncLocalStorage_1.getStore();
      }
    };
  } catch (_b) {
    return null;
  }
}
getFlagsBatchAsyncLocalStorage = initGetFlagsBatchAsyncLocalStorage();
/**
 * Returns true when parallel getFlags batches can run with AsyncLocalStorage isolation.
 *
 * @returns Whether parallel batch evaluation is supported in the current runtime.
 */
function supportsParallelGetFlagsBatches() {
  return getFlagsBatchAsyncLocalStorage !== null;
}
/**
 * Returns the segmentation manager scoped to the current getFlags batch worker, if any.
 *
 * @returns Batch-scoped segmentation manager, or undefined outside getFlags batch evaluation.
 */
function getBatchScopedSegmentationManager() {
  var _a;
  // Undefined outside an active getFlags batch worker.
  return (_a = getFlagsBatchAsyncLocalStorage === null || getFlagsBatchAsyncLocalStorage === void 0 ? void 0 : getFlagsBatchAsyncLocalStorage.getStore()) === null || _a === void 0 ? void 0 : _a.segmentationManager;
}
/**
 * Returns the active getFlags batch worker context, if any.
 *
 * @returns Batch worker context, or undefined outside getFlags batch evaluation.
 */
function getCurrentGetFlagsBatchContext() {
  return getFlagsBatchAsyncLocalStorage === null || getFlagsBatchAsyncLocalStorage === void 0 ? void 0 : getFlagsBatchAsyncLocalStorage.getStore();
}
/**
 * Runs getFlags batch evaluation with an isolated segmentation manager and hooks decision.
 *
 * @param batchEvaluationCallback - Batch evaluation callback to run inside the scoped context.
 * @param eventDispatchPolicy - Network dispatch policy for this batch worker.
 * @param suppressTrackingCalls - When true, suppresses tracking/impression network calls for this batch worker.
 * @param suppressMAU - When true, suppresses MAU tracking calls for this batch worker.
 * @returns The callback result.
 */
function runWithGetFlagsBatchContext(batchEvaluationCallback, eventDispatchPolicy, suppressTrackingCalls, suppressMAU) {
  if (suppressTrackingCalls === void 0) {
    suppressTrackingCalls = false;
  }
  if (suppressMAU === void 0) {
    suppressMAU = false;
  }
  if (!getFlagsBatchAsyncLocalStorage) {
    // Browser path: no ALS wrapper, caller must keep batches sequential.
    return batchEvaluationCallback();
  }
  return getFlagsBatchAsyncLocalStorage.run({
    // Fresh manager per batch worker.
    segmentationManager: new SegmentationManger_1.SegmentationManager(),
    hooksDecision: null,
    eventDispatchPolicy: eventDispatchPolicy,
    suppressTrackingCalls: suppressTrackingCalls,
    suppressMAU: suppressMAU
  }, batchEvaluationCallback);
}

/***/ }),

/***/ "./dist/server-unpacked/services/HooksService.js":
/*!*******************************************************!*\
  !*** ./dist/server-unpacked/services/HooksService.js ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
var DataTypeUtil_1 = __webpack_require__(/*! ../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var GetFlagsBatchContext_1 = __webpack_require__(/*! ./GetFlagsBatchContext */ "./dist/server-unpacked/services/GetFlagsBatchContext.js");
var HooksService = /** @class */function () {
  function HooksService(options) {
    var _a;
    this.callback = (_a = options.integrations) === null || _a === void 0 ? void 0 : _a.callback;
    this.isCallBackFunction = (0, DataTypeUtil_1.isFunction)(this.callback);
    this.decision = {};
  }
  /**
   * Executes the callback
   * @param {Record<string, any>} properties Properties from the callback
   */
  HooksService.prototype.execute = function (properties) {
    if (this.isCallBackFunction) {
      this.callback(properties);
    }
  };
  /**
   * Sets properties to the decision object
   * @param {Record<string, any>} properties Properties to set
   */
  HooksService.prototype.set = function (properties) {
    if (!this.isCallBackFunction) {
      return;
    }
    var activeGetFlagsBatchContext = (0, GetFlagsBatchContext_1.getCurrentGetFlagsBatchContext)();
    if (activeGetFlagsBatchContext) {
      // Route integrations payload to the active getFlags batch worker.
      activeGetFlagsBatchContext.hooksDecision = properties;
      return;
    }
    // Default shared decision for single getFlag calls.
    this.decision = properties;
  };
  /**
   * Retrieves the decision object
   * @returns {Record<string, any>} The decision object
   */
  HooksService.prototype.get = function () {
    var _a;
    var activeGetFlagsBatchContext = (0, GetFlagsBatchContext_1.getCurrentGetFlagsBatchContext)();
    if (activeGetFlagsBatchContext) {
      // Read batch-scoped decision while getFlags is evaluating.
      return (_a = activeGetFlagsBatchContext.hooksDecision) !== null && _a !== void 0 ? _a : {};
    }
    return this.decision;
  };
  return HooksService;
}();
exports["default"] = HooksService;

/***/ }),

/***/ "./dist/server-unpacked/services/InternalEventsThrottleService.js":
/*!************************************************************************!*\
  !*** ./dist/server-unpacked/services/InternalEventsThrottleService.js ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.InternalEventsThrottleService = void 0;
var InternalEventsRuntimeUtil_1 = __webpack_require__(/*! ../utils/InternalEventsRuntimeUtil */ "./dist/server-unpacked/utils/InternalEventsRuntimeUtil.js");
/**
 * Applies gating and sampling rules for internal SDK events
 * (`vwo_fmeSdkInit`, `vwo_sdkUsageStats`, and sampled `vwo_sdkDebug`).
 */
var InternalEventsThrottleService = /** @class */function () {
  /**
   * Creates an internal-events throttle service bound to a service container.
   * @param _serviceContainer - The SDK service container (reserved for future settings access).
   * @param randomValueProvider - Optional provider for sampling randomness (used in tests).
   */
  function InternalEventsThrottleService(_serviceContainer, randomValueProvider) {
    if (randomValueProvider === void 0) {
      randomValueProvider = Math.random;
    }
    this.randomValueProvider = randomValueProvider;
  }
  /**
   * Determines whether the SDK init internal event should be sent.
   * @param settings - The current settings document.
   * @returns True when the init event qualifies to be sent.
   */
  InternalEventsThrottleService.prototype.shouldSendSdkInitEvent = function (settings) {
    if (settings === void 0) {
      settings = {};
    }
    return !(0, InternalEventsRuntimeUtil_1.wasSdkInitializedEarlier)(settings);
  };
  /**
   * Determines whether the SDK usage-stats internal event should be sent.
   * @param settings - The current settings document.
   * @returns True when the usage-stats event qualifies to be sent.
   */
  InternalEventsThrottleService.prototype.shouldSendUsageStatsEvent = function (settings) {
    if (settings === void 0) {
      settings = {};
    }
    // if the alwaysApplySampling flag is false then we need not to sample and send that event directly.
    if (!(0, InternalEventsRuntimeUtil_1.shouldApplyEventSampling)(settings)) {
      return true;
    }
    var usageStatsSamplingPercent = (0, InternalEventsRuntimeUtil_1.getUsageStatsSamplingPercent)(settings);
    return (0, InternalEventsRuntimeUtil_1.passesSamplingPercent)(usageStatsSamplingPercent, this.randomValueProvider());
  };
  /**
   * Determines whether a sampled debug internal event should be sent.
   * Always-send debug events bypass this method entirely.
   * @param settings - The current settings document.
   * @returns True when the sampled debug event qualifies to be sent.
   */
  InternalEventsThrottleService.prototype.shouldSendSampledDebugEvent = function (settings) {
    if (settings === void 0) {
      settings = {};
    }
    // if the alwaysApplySampling flag is false then we need not to sample and send that event directly.
    if (!(0, InternalEventsRuntimeUtil_1.shouldApplyEventSampling)(settings)) {
      return true;
    }
    var debugSamplingPercent = (0, InternalEventsRuntimeUtil_1.getDebugEventSamplingPercent)(settings);
    return (0, InternalEventsRuntimeUtil_1.passesSamplingPercent)(debugSamplingPercent, this.randomValueProvider());
  };
  return InternalEventsThrottleService;
}();
exports.InternalEventsThrottleService = InternalEventsThrottleService;

/***/ }),

/***/ "./dist/server-unpacked/services/PanicModeForcedRefreshControlService.js":
/*!*******************************************************************************!*\
  !*** ./dist/server-unpacked/services/PanicModeForcedRefreshControlService.js ***!
  \*******************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.PanicModeForcedRefreshControlService = exports.SettingsControlApplyMode = void 0;
var SdkControlWireKeys_1 = __webpack_require__(/*! ../constants/SdkControlWireKeys */ "./dist/server-unpacked/constants/SdkControlWireKeys.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var LogMessageUtil_1 = __webpack_require__(/*! ../utils/LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
var log_messages_1 = __webpack_require__(/*! ../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var SettingsControlApplyMode;
(function (SettingsControlApplyMode) {
  /** Init / explicit fetch: apply sdkMetaInfo panic and refresh from this snapshot. */
  SettingsControlApplyMode["APPLY"] = "apply";
  /** Polling: confirm panic via collector ping; do not ping or extra-fetch for refresh. */
  SettingsControlApplyMode["POLLING"] = "polling";
  /** Settings pull after ping: apply campaigns only; do not re-latch control from sdkMetaInfo. */
  SettingsControlApplyMode["POST_PING_FETCH"] = "postPingFetch";
})(SettingsControlApplyMode || (exports.SettingsControlApplyMode = SettingsControlApplyMode = {}));
//Coordinates panic-mode kill-switch and forced settings refresh from settings snapshots and DaCDN responses.
var PanicModeForcedRefreshControlService = /** @class */function () {
  function PanicModeForcedRefreshControlService() {
    this.isPanicModeActive = false;
    this.lastPanicTimestamp = null;
    this.lastForceRefreshTimestamp = null;
    this.lastSettingsTimestamp = null;
    this.isForcedSettingsRefreshInProgress = false;
    this.isPanicClearConfirmationInProgress = false;
    this.logManager = null;
    this.onPanicActivated = null;
  }
  PanicModeForcedRefreshControlService.prototype.setLogManager = function (logManager) {
    this.logManager = logManager;
  };
  /**
   * Called once when panic latches from off to on. Used to discard the batch queue immediately.
   */
  PanicModeForcedRefreshControlService.prototype.setOnPanicActivated = function (handler) {
    this.onPanicActivated = handler;
  };
  /**
   * Applies or defers panic / force-refresh from a settings snapshot.
   *
   * Contract:
   * - `APPLY` (init / explicit fetch): `sdkMetaInfo.panic` latches immediately unless the token is
   *   stale (`<= last`). A valid `sdkMetaInfo.refresh` on init extra-fetches (TTS-3149). Later
   *   snapshots extra-fetch only when the token is newer (TTS-3134). Panic-off while latched still
   *   pings. Do not log a polling-driven on/off until collector ping decides.
   * - `POLLING`: never apply panic/refresh from v2-settings. Panic currently ON + poll OFF → ping.
   *   Newer panic tokens → ping. Stale panic tokens → reject. Force-refresh does **not** ping
   *   and does **not** extra-fetch from polling.
   * - `POST_PING_FETCH`: record snapshot id only. Ping already decided control; do not re-latch.
   *
   * @param settings - Normalized settings document (expects `lastUpdatedOn` and optional `sdkMetaInfo`).
   * @param mode - How this snapshot was obtained.
   * @returns Snapshot metadata, current panic latch, and whether ping or extra fetch should run.
   */
  PanicModeForcedRefreshControlService.prototype.applySettingsControl = function (settings, mode) {
    var _a;
    if (mode === void 0) {
      mode = SettingsControlApplyMode.APPLY;
    }
    var snapshotTimestamp = this.normalizeTimestamp((_a = settings === null || settings === void 0 ? void 0 : settings.lastUpdatedOn) !== null && _a !== void 0 ? _a : settings === null || settings === void 0 ? void 0 : settings.version);
    var result = {
      isNewSettingsSnapshot: false,
      isPanicModeActivated: this.isPanicModeActive,
      shouldTriggerForceRefresh: false
    };
    if (!snapshotTimestamp) {
      return result;
    }
    // Reject stale or duplicate snapshots: once we've seen a newer timestamp,
    // never accept older ones (TTS-3135: prevents polling from applying older
    // settings after force-refresh has fetched newer ones).
    var isStaleOrDuplicateSnapshot = this.isStaleSettingsSnapshot(snapshotTimestamp);
    if (isStaleOrDuplicateSnapshot) {
      if (this.logManager) {
        this.logManager.info("[SETTINGS_SNAPSHOT_STALE] Rejecting stale/duplicate settings snapshot. " + "Incoming: ".concat(snapshotTimestamp, ", Last seen: ").concat(this.lastSettingsTimestamp));
      }
      result.isPanicModeActivated = this.isPanicModeActive;
      return result;
    }
    this.lastSettingsTimestamp = snapshotTimestamp;
    result.isNewSettingsSnapshot = true;
    if (mode === SettingsControlApplyMode.POLLING) {
      this.evaluatePollingControlSignals(this.resolveSettingsControlTimestamps(settings), result);
      result.isPanicModeActivated = this.isPanicModeActive;
      return result;
    }
    if (mode === SettingsControlApplyMode.POST_PING_FETCH) {
      result.isPanicModeActivated = this.isPanicModeActive;
      return result;
    }
    var resolvedTimestamps = this.resolveSettingsControlTimestamps(settings);
    this.applyPanicModeFromSettingsSdkMeta(resolvedTimestamps, result);
    this.applyForcedRefreshSignalFromSettingsSdkMeta(resolvedTimestamps, result);
    result.isPanicModeActivated = this.isPanicModeActive;
    return result;
  };
  /**
   * Applies panic / force-refresh from a DaCDN collect or batch-events JSON body.
   * Uses `panicMode` and `forceRefresh` keys from {@link SdkControlWireKeys}.
   *
   * @param data - Parsed JSON body from a successful collect/batch response (plain object only).
   * @returns Snapshot summary fields plus panic latch and whether forced refresh should run.
   */
  PanicModeForcedRefreshControlService.prototype.applyCollectControlPayload = function (data) {
    var wasPanicModeActive = this.isPanicModeActive;
    var result = {
      isNewSettingsSnapshot: false,
      isPanicModeActivated: this.isPanicModeActive,
      shouldTriggerForceRefresh: false
    };
    // If the data is not a plain object (e.g. primitive '1' or 'ok'), it means
    // there's no DA CDN control payload, which implies panic mode is OFF.
    if (!(0, DataTypeUtil_1.isObject)(data)) {
      if (wasPanicModeActive) {
        this.isPanicModeActive = false;
        result.shouldTriggerForceRefresh = true;
        result.isRefreshFromPanicClear = true;
        if (this.logManager) {
          this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.PANIC_MODE_CLEARED_VIA_RESPONSE));
        }
        result.isPanicModeActivated = false;
      }
      return result;
    }
    var typedData = data;
    // panicMode / forceRefresh per DaCDN contract (distinct keys from settings sdkMetaInfo).
    var hasPanicModeProperty = Object.prototype.hasOwnProperty.call(typedData, SdkControlWireKeys_1.SdkControlWireKeys.PANIC_MODE_TIMESTAMP);
    // Check if the data has a force refresh property.
    var hasForceRefreshProperty = Object.prototype.hasOwnProperty.call(typedData, SdkControlWireKeys_1.SdkControlWireKeys.FORCE_REFRESH_TIMESTAMP);
    // Collect echoes often carry only d payload, and batch replies expose ev;
    // if DaCDN omitted explicit control keys from these echoes, turn panic mode OFF.
    if ((Object.prototype.hasOwnProperty.call(typedData, 'd') || Object.prototype.hasOwnProperty.call(typedData, 'ev')) && !hasPanicModeProperty && !hasForceRefreshProperty) {
      this.isPanicModeActive = false;
      if (wasPanicModeActive) {
        result.shouldTriggerForceRefresh = true;
        result.isRefreshFromPanicClear = true;
        if (this.logManager) {
          this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.PANIC_MODE_CLEARED_VIA_RESPONSE));
        }
      }
      result.isPanicModeActivated = false;
      return result;
    }
    this.applyPanicModeFromDaCdnPayload(typedData, hasPanicModeProperty, wasPanicModeActive);
    this.applyForcedRefreshSignalFromDaCdnPayload(typedData, hasForceRefreshProperty, result);
    if (wasPanicModeActive && !this.isPanicModeActive) {
      result.shouldTriggerForceRefresh = true;
      result.isRefreshFromPanicClear = true;
    }
    // Reflect latest panic latch into outbound summary for callers/tests.
    result.isPanicModeActivated = this.isPanicModeActive;
    return result;
  };
  /**
   * Returns whether panic mode is currently active.
   *
   * @returns `true` when panic mode is latched on, `false` otherwise.
   */
  PanicModeForcedRefreshControlService.prototype.isPanicModeActivated = function () {
    return this.isPanicModeActive;
  };
  /**
   * Atomically checks and acquires the forced-refresh mutex.
   * Sets `isForcedSettingsRefreshInProgress` to `true` only when not already held.
   *
   * @returns `true` if the lock was successfully acquired, `false` if a refresh is already in progress.
   */
  PanicModeForcedRefreshControlService.prototype.tryStartRefresh = function () {
    if (this.isForcedSettingsRefreshInProgress) {
      return false;
    }
    this.isForcedSettingsRefreshInProgress = true;
    return true;
  };
  /**
   * Releases the forced-refresh mutex after `updateSettings` completes or aborts.
   * Logs `SDK_REENABLED` only when panic is still off (ping is source of truth; post-ping
   * settings fetch must not re-latch and must not also log disable).
   *
   * @param isRefreshFromPanicClear - Whether this refresh was triggered by a panic-mode clear event.
   * @returns void
   */
  PanicModeForcedRefreshControlService.prototype.finishRefresh = function (isRefreshFromPanicClear) {
    if (isRefreshFromPanicClear === void 0) {
      isRefreshFromPanicClear = false;
    }
    if (this.isForcedSettingsRefreshInProgress && this.logManager) {
      if (isRefreshFromPanicClear) {
        // Only claim the SDK is enabled when the post-refresh snapshot did not re-latch panic.
        if (!this.isPanicModeActive) {
          this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SDK_REENABLED));
        }
      } else {
        this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.FORCE_REFRESH_COMPLETED));
      }
    }
    this.isForcedSettingsRefreshInProgress = false;
  };
  /**
   * Atomically checks and acquires the panic-clear confirmation mutex (control ping in flight).
   *
   * @returns `true` if confirmation may proceed, `false` if one is already in progress.
   */
  PanicModeForcedRefreshControlService.prototype.tryStartPanicClearConfirmation = function () {
    if (this.isPanicClearConfirmationInProgress) {
      return false;
    }
    this.isPanicClearConfirmationInProgress = true;
    return true;
  };
  /**
   * Releases the panic-clear confirmation mutex after the control ping completes or aborts.
   *
   * @returns void
   */
  PanicModeForcedRefreshControlService.prototype.finishPanicClearConfirmation = function () {
    this.isPanicClearConfirmationInProgress = false;
  };
  /**
   * Updates panic latch from settings `sdkMetaInfo.panic` when declared on this snapshot.
   * When panic is on and this snapshot signals off, defer clearing until DaCDN confirms via control ping.
   *
   * @param resolved - Declarations/raw values read from `settings.sdkMetaInfo`.
   * @param result - Mutable result bag; may set `needsCollectPingConfirmation`.
   * @returns void
   */
  PanicModeForcedRefreshControlService.prototype.applyPanicModeFromSettingsSdkMeta = function (resolved, result) {
    var wasPanicModeActive = this.isPanicModeActive;
    if (!resolved.hasPanicTimestampDeclared) {
      if (wasPanicModeActive) {
        result.needsCollectPingConfirmation = true;
        return;
      }
      this.isPanicModeActive = false;
      return;
    }
    var normalizedPanicTimestamp = this.normalizeTimestamp(resolved.panicTimestampRaw);
    if (normalizedPanicTimestamp) {
      if (this.isStaleControlTimestamp(normalizedPanicTimestamp, this.lastPanicTimestamp)) {
        return;
      }
      this.isPanicModeActive = true;
      if (wasPanicModeActive && this.lastPanicTimestamp !== normalizedPanicTimestamp && this.logManager) {
        this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.PANIC_MODE_TIMESTAMP_UPDATED, {
          panicTs: normalizedPanicTimestamp
        }));
      }
      this.lastPanicTimestamp = normalizedPanicTimestamp;
      if (!wasPanicModeActive && this.logManager) {
        this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.PANIC_MODE_ACTIVATED, {
          panicTs: normalizedPanicTimestamp
        }));
      }
      this.notifyPanicActivated(wasPanicModeActive);
    } else if (wasPanicModeActive) {
      result.needsCollectPingConfirmation = true;
    } else {
      this.isPanicModeActive = false;
    }
  };
  /**
   * Triggers forced-refresh when settings `sdkMetaInfo.refresh` is a valid, non-stale token.
   * Init APPLY with a refresh timestamp extra-fetches (TTS-3149). Same/older tokens are ignored
   * (TTS-3134).
   *
   * @param resolved - Declarations/raw values read from `settings.sdkMetaInfo`.
   * @param result - Mutable result bag updated when refresh should extra-fetch.
   * @returns void
   */
  PanicModeForcedRefreshControlService.prototype.applyForcedRefreshSignalFromSettingsSdkMeta = function (resolved, result) {
    if (!resolved.hasRefreshTimestampDeclared) {
      return;
    }
    // Normalize the refresh timestamp.
    var normalizedRefreshTimestamp = this.normalizeTimestamp(resolved.refreshTimestampRaw);
    if (!normalizedRefreshTimestamp) {
      return;
    }
    // Same or older than last seen: do not extra-fetch (TTS-3134, matches DaCDN panicMode).
    if (this.isStaleControlTimestamp(normalizedRefreshTimestamp, this.lastForceRefreshTimestamp)) {
      return;
    }
    this.lastForceRefreshTimestamp = normalizedRefreshTimestamp;
    result.shouldTriggerForceRefresh = true;
    if (this.logManager) {
      this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.FORCE_REFRESH_TRIGGERED, {
        source: 'settings',
        refreshTs: normalizedRefreshTimestamp
      }));
    }
  };
  /**
   * Updates panic latch from DaCDN `panicMode` when present on this payload.
   *
   * @param data - Parsed DaCDN control payload (plain object).
   * @param hasPanicModeProperty - Whether `panicMode` is an own property on `data`.
   * @param wasPanicModeActive - Previous state of the panic mode latch.
   * @returns void
   */
  PanicModeForcedRefreshControlService.prototype.applyPanicModeFromDaCdnPayload = function (data, hasPanicModeProperty, wasPanicModeActive) {
    if (!hasPanicModeProperty) {
      this.isPanicModeActive = false;
      if (wasPanicModeActive && this.logManager) {
        this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.PANIC_MODE_CLEARED_VIA_RESPONSE));
      }
      return;
    }
    // Normalize the panic timestamp.
    var normalizedPanicTimestamp = this.normalizeTimestamp(data[SdkControlWireKeys_1.SdkControlWireKeys.PANIC_MODE_TIMESTAMP]);
    // Set the panic mode active if the normalized panic timestamp is not null.
    if (normalizedPanicTimestamp) {
      if (this.isStaleControlTimestamp(normalizedPanicTimestamp, this.lastPanicTimestamp)) {
        return; // Ignore stale panic timestamp payload
      }
      this.isPanicModeActive = true;
      if (wasPanicModeActive && this.logManager) {
        this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.PANIC_MODE_TIMESTAMP_UPDATED, {
          panicTs: normalizedPanicTimestamp
        }));
      }
      this.lastPanicTimestamp = normalizedPanicTimestamp;
      if (!wasPanicModeActive && this.logManager) {
        this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.PANIC_MODE_ACTIVATED, {
          panicTs: normalizedPanicTimestamp
        }));
      }
      this.notifyPanicActivated(wasPanicModeActive);
    } else {
      this.isPanicModeActive = false;
      if (wasPanicModeActive && this.logManager) {
        this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.PANIC_MODE_CLEARED_VIA_RESPONSE));
      }
    }
  };
  /**
   * Sets forced-refresh hint when DaCDN `forceRefresh` token is **newer** than last seen.
   *
   * @param data - Parsed DaCDN control payload (plain object).
   * @param hasForceRefreshProperty - Whether `forceRefresh` is an own property on `data`.
   * @param result - Mutable result bag; may set `shouldTriggerForceRefresh` when token advances.
   * @returns void
   */
  PanicModeForcedRefreshControlService.prototype.applyForcedRefreshSignalFromDaCdnPayload = function (data, hasForceRefreshProperty, result) {
    if (!hasForceRefreshProperty) {
      return;
    }
    var normalizedForceRefreshTimestamp = this.normalizeTimestamp(data[SdkControlWireKeys_1.SdkControlWireKeys.FORCE_REFRESH_TIMESTAMP]);
    if (!normalizedForceRefreshTimestamp) {
      return;
    }
    // Same or older than last seen: ignore (TTS-3134, matches DaCDN panicMode stale check).
    if (this.isStaleControlTimestamp(normalizedForceRefreshTimestamp, this.lastForceRefreshTimestamp)) {
      return;
    }
    this.lastForceRefreshTimestamp = normalizedForceRefreshTimestamp;
    result.shouldTriggerForceRefresh = true;
    if (this.logManager) {
      this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.FORCE_REFRESH_TRIGGERED, {
        source: 'network response',
        refreshTs: normalizedForceRefreshTimestamp
      }));
    }
  };
  /**
   * Polling never latches or extra-fetches from sdkMetaInfo. Collector ping is only for panic:
   * newer panic token, or panic currently ON + poll OFF. Force-refresh is ignored here (no ping).
   * Logs happen only when the ping payload is applied.
   */
  PanicModeForcedRefreshControlService.prototype.evaluatePollingControlSignals = function (resolved, result) {
    var panicTimestamp = resolved.hasPanicTimestampDeclared ? this.normalizeTimestamp(resolved.panicTimestampRaw) : null;
    if (panicTimestamp) {
      if (!this.isStaleControlTimestamp(panicTimestamp, this.lastPanicTimestamp)) {
        result.needsCollectPingConfirmation = true;
      }
      return;
    }
    if (this.isPanicModeActive) {
      result.needsCollectPingConfirmation = true;
    }
  };
  /**
   * Same/older than last seen is stale. First token (`last` unset) is never stale.
   */
  PanicModeForcedRefreshControlService.prototype.isStaleControlTimestamp = function (candidate, lastSeen) {
    return lastSeen !== null && candidate <= lastSeen;
  };
  /**
   * Public API to check if a settings snapshot should be applied or rejected as stale.
   * Prevents race condition where polling applies older settings after force-refresh fetched newer ones (TTS-3135).
   *
   * This should be called in WingifyClient.updateSettings() BEFORE applying campaigns, and in
   * WingifyBuilder.checkAndPoll() BEFORE calling updateSettings().
   *
   * @param settings - Settings document with lastUpdatedOn or version timestamp.
   * @returns `true` if settings should be applied (newer or first), `false` if stale/duplicate (should skip).
   */
  PanicModeForcedRefreshControlService.prototype.shouldApplySettingsSnapshot = function (settings) {
    var _a;
    var snapshotTimestamp = this.normalizeTimestamp((_a = settings === null || settings === void 0 ? void 0 : settings.lastUpdatedOn) !== null && _a !== void 0 ? _a : settings === null || settings === void 0 ? void 0 : settings.version);
    if (!snapshotTimestamp) {
      return false; // Invalid timestamp, reject
    }
    return !this.isStaleSettingsSnapshot(snapshotTimestamp);
  };
  /**
   * Checks if incoming settings snapshot timestamp is stale (older or equal to last seen).
   * Prevents race condition where polling applies older settings after force-refresh fetched newer ones (TTS-3135).
   *
   * @param incomingTimestamp - The timestamp from the incoming settings snapshot.
   * @returns `true` if the snapshot is stale or duplicate, `false` if it's newer.
   */
  PanicModeForcedRefreshControlService.prototype.isStaleSettingsSnapshot = function (incomingTimestamp) {
    return this.lastSettingsTimestamp !== null && incomingTimestamp <= this.lastSettingsTimestamp;
  };
  /**
   * Coerces panic/refresh tokens to a comparable string; rejects empty and unsupported shapes.
   *
   * @param value - Raw panic or refresh token from settings or DaCDN (number, string, nullish, etc.).
   * @returns Trimmed non-empty string token, or `null` if unusable.
   */
  PanicModeForcedRefreshControlService.prototype.normalizeTimestamp = function (value) {
    if ((0, DataTypeUtil_1.isUndefined)(value) || (0, DataTypeUtil_1.isNull)(value)) {
      return null;
    }
    if ((0, DataTypeUtil_1.isNumber)(value) && Number.isFinite(value)) {
      return value.toString();
    }
    if ((0, DataTypeUtil_1.isString)(value)) {
      var trimmedToken = value.trim();
      return trimmedToken.length > 0 ? trimmedToken : null;
    }
    return null;
  };
  /**
   * Reads control timestamps from `sdkMetaInfo` only (plain object); ignores legacy settings root keys.
   *
   * @param settings - Settings document containing optional `sdkMetaInfo`.
   * @returns Declared panic/refresh keys and raw values under `sdkMetaInfo` only.
   */
  PanicModeForcedRefreshControlService.prototype.resolveSettingsControlTimestamps = function (settings) {
    // Read the sdkMetaInfo object from the settings.
    var sdkMetaRoot = settings === null || settings === void 0 ? void 0 : settings.sdkMetaInfo;
    var sdkMetaInfo = sdkMetaRoot !== undefined && sdkMetaRoot !== null && (0, DataTypeUtil_1.isObject)(sdkMetaRoot) ? sdkMetaRoot : {};
    // Check if the sdkMetaInfo object has a panic timestamp property.
    var hasPanicTimestampDeclared = Object.prototype.hasOwnProperty.call(sdkMetaInfo, SdkControlWireKeys_1.SdkControlWireKeys.SETTINGS_SDK_META_PANIC_TIMESTAMP);
    // Check if the sdkMetaInfo object has a refresh timestamp property.
    var hasRefreshTimestampDeclared = Object.prototype.hasOwnProperty.call(sdkMetaInfo, SdkControlWireKeys_1.SdkControlWireKeys.SETTINGS_SDK_META_REFRESH_TIMESTAMP);
    // Return the resolved settings control timestamps.
    return {
      hasPanicTimestampDeclared: hasPanicTimestampDeclared,
      panicTimestampRaw: sdkMetaInfo[SdkControlWireKeys_1.SdkControlWireKeys.SETTINGS_SDK_META_PANIC_TIMESTAMP],
      hasRefreshTimestampDeclared: hasRefreshTimestampDeclared,
      refreshTimestampRaw: sdkMetaInfo[SdkControlWireKeys_1.SdkControlWireKeys.SETTINGS_SDK_META_REFRESH_TIMESTAMP]
    };
  };
  /**
   * Fires the discard-queue hook only on the off → on latch, not on later timestamp bumps.
   *
   * @param wasPanicModeActive - Latch state before this payload was applied.
   * @returns void
   */
  PanicModeForcedRefreshControlService.prototype.notifyPanicActivated = function (wasPanicModeActive) {
    var _a;
    if (wasPanicModeActive || !this.isPanicModeActive) {
      return;
    }
    (_a = this.onPanicActivated) === null || _a === void 0 ? void 0 : _a.call(this);
  };
  return PanicModeForcedRefreshControlService;
}();
exports.PanicModeForcedRefreshControlService = PanicModeForcedRefreshControlService;
exports["default"] = PanicModeForcedRefreshControlService;

/***/ }),

/***/ "./dist/server-unpacked/services/ServiceContainer.js":
/*!***********************************************************!*\
  !*** ./dist/server-unpacked/services/ServiceContainer.js ***!
  \***********************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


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
var __importDefault = this && this.__importDefault || function (mod) {
  return mod && mod.__esModule ? mod : {
    "default": mod
  };
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.ServiceContainer = void 0;
var SegmentationManger_1 = __webpack_require__(/*! ../packages/segmentation-evaluator/core/SegmentationManger */ "./dist/server-unpacked/packages/segmentation-evaluator/core/SegmentationManger.js");
var HooksService_1 = __importDefault(__webpack_require__(/*! ./HooksService */ "./dist/server-unpacked/services/HooksService.js"));
var DataTypeUtil_1 = __webpack_require__(/*! ../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var PanicModeForcedRefreshControlService_1 = __importDefault(__webpack_require__(/*! ./PanicModeForcedRefreshControlService */ "./dist/server-unpacked/services/PanicModeForcedRefreshControlService.js"));
var GetFlagsBatchContext_1 = __webpack_require__(/*! ./GetFlagsBatchContext */ "./dist/server-unpacked/services/GetFlagsBatchContext.js");
var InternalEventsThrottleService_1 = __webpack_require__(/*! ./InternalEventsThrottleService */ "./dist/server-unpacked/services/InternalEventsThrottleService.js");
var EventDispatchPolicyUtil_1 = __webpack_require__(/*! ../utils/EventDispatchPolicyUtil */ "./dist/server-unpacked/utils/EventDispatchPolicyUtil.js");
var log_messages_1 = __webpack_require__(/*! ../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var LogMessageUtil_1 = __webpack_require__(/*! ../utils/LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
/**
 * ServiceContainer is a class that contains all the services that are used in the SDK.
 */
var ServiceContainer = /** @class */function () {
  function ServiceContainer(options) {
    var _this = this;
    this.BatchEventsQueue = null;
    this.eventDispatchPolicy = EventDispatchPolicyUtil_1.DEFAULT_EVENT_DISPATCH_POLICY;
    this.suppressTrackingCalls = false;
    this.suppressMAU = false;
    this.pollingStopCallback = null;
    this.forceRefreshHandler = null;
    this.internalEventsThrottleService = null;
    this.originalSettingsDocument = {};
    this.vwoOptions = options;
    this.HooksService = new HooksService_1.default(this.vwoOptions);
    this.SegmentationManager = new SegmentationManger_1.SegmentationManager();
    this.panicModeForcedRefreshControlService = new PanicModeForcedRefreshControlService_1.default();
    this.panicModeForcedRefreshControlService.setOnPanicActivated(function () {
      if (_this.BatchEventsQueue) {
        var discardedCount = _this.BatchEventsQueue.discardQueuedEvents();
        if (discardedCount > 0 && _this.logManager) {
          _this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.EVENTS_DISCARDED_DUE_TO_PANIC_MODE, {
            count: discardedCount
          }));
        }
      }
    });
  }
  /**
   *
   * @returns ILogManager
   */
  ServiceContainer.prototype.getLogManager = function () {
    return this.logManager;
  };
  /**
   * Sets the log manager.
   * @param logManager - The log manager to set.
   */
  ServiceContainer.prototype.setLogManager = function (logManager) {
    this.logManager = logManager;
    if (this.panicModeForcedRefreshControlService) {
      this.panicModeForcedRefreshControlService.setLogManager(logManager);
    }
  };
  /**
   *
   * @returns SettingsService
   */
  ServiceContainer.prototype.getSettingsService = function () {
    return this.SettingsService;
  };
  /**
   * Sets the settings service.
   * @param settingsService - The settings service to set.
   */
  ServiceContainer.prototype.setSettingsService = function (settingsService) {
    this.SettingsService = settingsService;
  };
  /**
   *
   * @returns HooksService
   */
  ServiceContainer.prototype.getHooksService = function () {
    return this.HooksService;
  };
  /**
   *
   * @returns IWingifyOptions
   */
  ServiceContainer.prototype.getWingifyOptions = function () {
    return this.vwoOptions;
  };
  /**
   *
   * @returns BatchEventsQueue or null if cleared (e.g. after shutdown)
   */
  ServiceContainer.prototype.getBatchEventsQueue = function () {
    return this.BatchEventsQueue;
  };
  /**
   * Sets the batch events queue. Pass null to clear (e.g. on shutdown).
   * @param batchEventsQueue - The batch events queue to set, or null to clear.
   */
  ServiceContainer.prototype.setBatchEventsQueue = function (batchEventsQueue) {
    this.BatchEventsQueue = batchEventsQueue;
  };
  /**
   *
   * @returns SegmentationManager
   */
  ServiceContainer.prototype.getSegmentationManager = function () {
    var _a;
    // Outside getFlags batch workers ALS is unset, so getFlag/trackEvent keep the shared manager.
    return (_a = (0, GetFlagsBatchContext_1.getBatchScopedSegmentationManager)()) !== null && _a !== void 0 ? _a : this.SegmentationManager;
  };
  /**
   *
   * @returns SettingsModel
   */
  ServiceContainer.prototype.getSettings = function () {
    return this.SettingsModel;
  };
  /**
   * Sets the settings model.
   * @param settings - The settings model to set.
   */
  ServiceContainer.prototype.setSettings = function (settings) {
    this.SettingsModel = settings;
  };
  /**
   * Updates the endpoint with the collection prefix.
   * @param endpoint - The endpoint to update.
   * @param isGatewayPassed - If gateway is configured, return endpoint as-is.
   * @returns The updated endpoint with the collection prefix.
   */
  ServiceContainer.prototype.getUpdatedEndpointWithCollectionPrefix = function (endpoint, isGatewayPassed) {
    if (isGatewayPassed === void 0) {
      isGatewayPassed = false;
    }
    if (isGatewayPassed) {
      return endpoint;
    }
    if (this.SettingsModel) {
      if (endpoint && this.SettingsModel.getCollectionPrefix() && (0, DataTypeUtil_1.isString)(this.SettingsModel.getCollectionPrefix())) {
        return "/".concat(this.SettingsModel.getCollectionPrefix()).concat(endpoint);
      }
    }
    return endpoint;
  };
  /**
   *
   * @returns NetworkManager
   */
  ServiceContainer.prototype.getNetworkManager = function () {
    return this.NetworkManager;
  };
  /**
   * Sets the network manager.
   * @param networkManager - The network manager to set.
   */
  ServiceContainer.prototype.setNetworkManager = function (networkManager) {
    this.NetworkManager = networkManager;
  };
  /**
   *
   * @returns Storage
   */
  ServiceContainer.prototype.getStorageConnector = function () {
    if (this.Storage) {
      return this.Storage.getConnector();
    }
    return null;
  };
  /**
   * Sets the storage.
   * @param storage - The storage to set.
   */
  ServiceContainer.prototype.setStorage = function (storage) {
    this.Storage = storage;
  };
  /**
   * Returns the service that applies panic-mode and forced settings refresh from settings and DaCDN payloads.
   * @returns The panic / forced-refresh coordination service instance.
   */
  ServiceContainer.prototype.getPanicModeForcedRefreshControlService = function () {
    return this.panicModeForcedRefreshControlService;
  };
  /**
   * Injects the service container into the services.
   * @param serviceContainer - The service container to inject.
   */
  ServiceContainer.prototype.injectServiceContainer = function (serviceContainer) {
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
  };
  /**
   * Sets the value to determine if the SDK should wait for a network response.
   * @param value - The value to set.
   */
  ServiceContainer.prototype.setShouldWaitForTrackingCalls = function (value) {
    this.shouldWaitForTrackingCalls = value;
  };
  /**
   * Gets the value to determine if the SDK should wait for a network response.
   * @returns The value to determine if the SDK should wait for a network response.
   */
  ServiceContainer.prototype.getShouldWaitForTrackingCalls = function () {
    return this.shouldWaitForTrackingCalls;
  };
  ServiceContainer.prototype.setSuppressTrackingCalls = function (value) {
    this.suppressTrackingCalls = value;
  };
  ServiceContainer.prototype.getSuppressTrackingCalls = function () {
    return this.suppressTrackingCalls;
  };
  ServiceContainer.prototype.setSuppressMAU = function (value) {
    this.suppressMAU = value;
  };
  ServiceContainer.prototype.getSuppressMAU = function () {
    return this.suppressMAU;
  };
  /**
   * Sets the event dispatch policy for browser getFlags/fetchFlags evaluation.
   *
   * @param eventDispatchPolicy - Network dispatch policy for the current evaluation.
   * @returns {void}
   */
  ServiceContainer.prototype.setEventDispatchPolicy = function (eventDispatchPolicy) {
    // Browser workers share this container, so the policy lives here instead of async storage.
    this.eventDispatchPolicy = eventDispatchPolicy;
  };
  /**
   * Returns the container-level event dispatch policy (used on browser, where batch workers have no ALS scope).
   *
   * @returns {EventDispatchPolicy} Container-level event dispatch policy.
   */
  ServiceContainer.prototype.getEventDispatchPolicy = function () {
    return this.eventDispatchPolicy;
  };
  /**
   * Resets event dispatch policy to the default (all events enabled).
   *
   * @returns {void}
   */
  ServiceContainer.prototype.resetEventDispatchPolicy = function () {
    // The next call must not keep a previous fetchFlags block on impressions.
    this.eventDispatchPolicy = EventDispatchPolicyUtil_1.DEFAULT_EVENT_DISPATCH_POLICY;
  };
  /**
   * Registers a callback to stop settings polling (called from WingifyBuilder when polling is started).
   * @param callback - Callback to run when polling should stop, or null to clear.
   */
  ServiceContainer.prototype.setPollingStopCallback = function (callback) {
    this.pollingStopCallback = callback;
  };
  /**
   * Stops settings polling if it was started. No-op if polling was not active.
   */
  ServiceContainer.prototype.stopPolling = function () {
    if (this.pollingStopCallback) {
      this.pollingStopCallback();
      this.pollingStopCallback = null;
    }
  };
  /**
   * Registers the callback used when a successful collect/batch response signals `forceRefresh`.
   * Wired by VWOClient to `updateSettings(undefined, true)` to avoid importing VWOClient from network utilities.
   *
   * @param handler - Async function to pull latest settings, or `null` to clear.
   */
  ServiceContainer.prototype.setForceRefreshHandler = function (handler) {
    this.forceRefreshHandler = handler;
  };
  /**
   * Returns the handler registered with `setForceRefreshHandler`, if any.
   *
   * @returns The registered handler, or `null` when none is set.
   */
  ServiceContainer.prototype.getForceRefreshHandler = function () {
    return this.forceRefreshHandler;
  };
  /**
   * Returns the internal-events throttle service for the current SDK instance.
   * @returns The lazily initialized internal-events throttle service.
   */
  ServiceContainer.prototype.getInternalEventsThrottleService = function () {
    if (!this.internalEventsThrottleService) {
      this.internalEventsThrottleService = new InternalEventsThrottleService_1.InternalEventsThrottleService(this);
    }
    return this.internalEventsThrottleService;
  };
  /**
   * Stores the raw settings document used for internal-event metadata lookups.
   * @param settingsDocument - The unnormalized settings document from the server or init options.
   */
  ServiceContainer.prototype.setOriginalSettingsDocument = function (settingsDocument) {
    this.originalSettingsDocument = settingsDocument !== null && settingsDocument !== void 0 ? settingsDocument : {};
  };
  /**
   * Returns the raw settings document used for internal-event metadata lookups.
   * @returns The stored settings document.
   */
  ServiceContainer.prototype.getOriginalSettingsDocument = function () {
    return this.originalSettingsDocument;
  };
  return ServiceContainer;
}();
exports.ServiceContainer = ServiceContainer;

/***/ }),

/***/ "./dist/server-unpacked/services/ServiceContainerRegistry.js":
/*!*******************************************************************!*\
  !*** ./dist/server-unpacked/services/ServiceContainerRegistry.js ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.ServiceContainerRegistry = void 0;
var registeredServiceContainers = new Set();
/**
 * Tracks every initialized SDK client so consent withdrawal can clear storage on all of them.
 */
exports.ServiceContainerRegistry = {
  /**
   * Adds a client container when init completes.
   *
   * @param serviceContainer - Container for one initialized client instance.
   * @returns {void}
   */
  register: function (serviceContainer) {
    // Consent withdrawal later walks every live client, so init must record this one.
    registeredServiceContainers.add(serviceContainer);
  },
  /**
   * Removes a client container when shutdown completes.
   *
   * @param serviceContainer - Container that is shutting down.
   * @returns {void}
   */
  unregister: function (serviceContainer) {
    // A shut-down client must not receive later storage deletes.
    registeredServiceContainers.delete(serviceContainer);
  },
  /**
   * Returns all live client containers in this process.
   *
   * @returns {ServiceContainer[]} Array of registered service containers.
   */
  getAll: function () {
    // Copy the set so callers cannot mutate the registry by editing the array.
    return Array.from(registeredServiceContainers);
  },
  /**
   * Clears the registry. Used by tests only.
   *
   * @returns {void}
   */
  clearForTests: function () {
    // Tests share one process, so leftover clients would leak into the next case.
    registeredServiceContainers.clear();
  }
};

/***/ }),

/***/ "./dist/server-unpacked/services/SettingsService.js":
/*!**********************************************************!*\
  !*** ./dist/server-unpacked/services/SettingsService.js ***!
  \**********************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __assign = this && this.__assign || function () {
  __assign = Object.assign || function (t) {
    for (var s, i = 1, n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
    }
    return t;
  };
  return __assign.apply(this, arguments);
};
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SettingsService = void 0;
var network_layer_1 = __webpack_require__(/*! ../packages/network-layer */ "./dist/server-unpacked/packages/network-layer/index.js");
var PromiseUtil_1 = __webpack_require__(/*! ../utils/PromiseUtil */ "./dist/server-unpacked/utils/PromiseUtil.js");
var constants_1 = __webpack_require__(/*! ../constants */ "./dist/server-unpacked/constants/index.js");
var Url_1 = __webpack_require__(/*! ../constants/Url */ "./dist/server-unpacked/constants/Url.js");
var HttpMethodEnum_1 = __webpack_require__(/*! ../enums/HttpMethodEnum */ "./dist/server-unpacked/enums/HttpMethodEnum.js");
var log_messages_1 = __webpack_require__(/*! ../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var SettingsSchemaValidation_1 = __webpack_require__(/*! ../models/schemas/SettingsSchemaValidation */ "./dist/server-unpacked/models/schemas/SettingsSchemaValidation.js");
var LogMessageUtil_1 = __webpack_require__(/*! ../utils/LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
var NetworkUtil_1 = __webpack_require__(/*! ../utils/NetworkUtil */ "./dist/server-unpacked/utils/NetworkUtil.js");
var DebuggerServiceUtil_1 = __webpack_require__(/*! ../utils/DebuggerServiceUtil */ "./dist/server-unpacked/utils/DebuggerServiceUtil.js");
var FunctionUtil_1 = __webpack_require__(/*! ../utils/FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
var ApiEnum_1 = __webpack_require__(/*! ../enums/ApiEnum */ "./dist/server-unpacked/enums/ApiEnum.js");
var StorageService_1 = __webpack_require__(/*! ./StorageService */ "./dist/server-unpacked/services/StorageService.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var SDKMetaUtil_1 = __webpack_require__(/*! ../utils/SDKMetaUtil */ "./dist/server-unpacked/utils/SDKMetaUtil.js");
var SettingsService = /** @class */function () {
  function SettingsService(options, logManager) {
    var _a, _b, _c, _d, _e, _f, _g;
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
      port: null
    };
    this.logManager = logManager;
    this.sdkKey = options.sdkKey;
    this.accountId = options.accountId;
    this.expiry = ((_a = options === null || options === void 0 ? void 0 : options.settings) === null || _a === void 0 ? void 0 : _a.expiry) || constants_1.Constants.SETTINGS_EXPIRY;
    this.networkTimeout = ((_b = options === null || options === void 0 ? void 0 : options.settings) === null || _b === void 0 ? void 0 : _b.timeout) || constants_1.Constants.SETTINGS_TIMEOUT;
    this.isStorageServiceProvided = (options === null || options === void 0 ? void 0 : options.isStorageServiceProvided) || false;
    if ((options === null || options === void 0 ? void 0 : options.edgeConfig) && Object.keys(options === null || options === void 0 ? void 0 : options.edgeConfig).length > 0) {
      this.isEdgeEnvironment = true;
    }
    // if sdk is running in browser environment then set isGatewayServiceProvided to true
    // when gatewayService is not provided then we dont update the url and let it point to dacdn by default
    // Check if sdk running in browser and not in edge/serverless environment
    if (typeof process === 'undefined' && typeof XMLHttpRequest !== 'undefined') {
      this.isGatewayServiceProvided = true;
    }
    // Handle proxyUrl config
    if (options === null || options === void 0 ? void 0 : options.proxyUrl) {
      this.proxyProvided = true;
      var parsedUrl = void 0;
      if (options.proxyUrl.startsWith(Url_1.HTTP_PROTOCOL) || options.proxyUrl.startsWith(Url_1.HTTPS_PROTOCOL)) {
        parsedUrl = new URL("".concat(options.proxyUrl));
      } else {
        parsedUrl = new URL("".concat(Url_1.HTTPS_PROTOCOL).concat(options.proxyUrl));
      }
      this.hostname = parsedUrl.hostname;
      this.protocol = parsedUrl.protocol.replace(':', '');
      if (parsedUrl.port) {
        this.port = parseInt(parsedUrl.port);
      }
    }
    //if gateway is provided and proxy is not provided then only we will replace the hostname, protocol and port
    if ((_c = options === null || options === void 0 ? void 0 : options.gatewayService) === null || _c === void 0 ? void 0 : _c.url) {
      var parsedUrl = void 0;
      this.isGatewayServiceProvided = true;
      if (options.gatewayService.url.startsWith(Url_1.HTTP_PROTOCOL) || options.gatewayService.url.startsWith(Url_1.HTTPS_PROTOCOL)) {
        parsedUrl = new URL("".concat(options.gatewayService.url));
      } else if ((_d = options.gatewayService) === null || _d === void 0 ? void 0 : _d.protocol) {
        parsedUrl = new URL("".concat(options.gatewayService.protocol, "://").concat(options.gatewayService.url));
      } else {
        parsedUrl = new URL("".concat(Url_1.HTTPS_PROTOCOL).concat(options.gatewayService.url));
      }
      // dont replace the hostname, protocol and port if proxy is provided
      if (!this.proxyProvided) {
        this.hostname = parsedUrl.hostname;
        this.protocol = parsedUrl.protocol.replace(':', '');
        if (parsedUrl.port) {
          this.port = parseInt(parsedUrl.port);
        } else if ((_e = options.gatewayService) === null || _e === void 0 ? void 0 : _e.port) {
          this.port = options.gatewayService.port;
        }
      } else {
        this.gatewayServiceConfig.hostname = parsedUrl.hostname;
        this.gatewayServiceConfig.protocol = parsedUrl.protocol.replace(':', '');
        if (parsedUrl.port) {
          this.gatewayServiceConfig.port = parseInt(parsedUrl.port);
        } else if ((_f = options.gatewayService) === null || _f === void 0 ? void 0 : _f.port) {
          this.gatewayServiceConfig.port = options.gatewayService.port;
        }
      }
    } else {
      if (!this.proxyProvided) {
        this.hostname = constants_1.Constants.HOST_NAME;
      }
    }
    if (this.proxyProvided || ((_g = options === null || options === void 0 ? void 0 : options.gatewayService) === null || _g === void 0 ? void 0 : _g.url)) {
      // Proxy and gateway route all traffic through a single host
      this.collectionHostname = this.hostname;
    } else {
      this.collectionHostname = constants_1.Constants.COLLECTION_HOST_NAME;
      if (!this.hostname) {
        this.hostname = constants_1.Constants.HOST_NAME;
      }
    }
    // if (this.expiry > 0) {
    //   this.setSettingsExpiry();
    // }
    this.logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.SERVICE_INITIALIZED, {
      service: constants_1.Constants.SETTINGS_MANAGER_NAME
    }));
  }
  /**
   * Injects the service container into the settings service.
   * @param {ServiceContainer} serviceContainer - The service container to inject.
   */
  SettingsService.prototype.injectServiceContainer = function (serviceContainer) {
    this.serviceContainer = serviceContainer;
  };
  /**
   * Check if proxy is provided
   * @returns {boolean} - True if proxy is provided, false otherwise
   */
  SettingsService.prototype.isProxyProvided = function () {
    return this.proxyProvided;
  };
  /**
   * Host used for event collection POST calls (track, impressions, batch, debugger).
   * Defaults to collect.wingify.net for Wingify SDK; same as serving host for VWO SDK.
   */
  SettingsService.prototype.getCollectionHostname = function () {
    return this.collectionHostname;
  };
  /**
   * Normalize the settings
   * @param settings - The settings to normalize
   * @returns {Record<any, any>} - The normalized settings
   */
  SettingsService.prototype.normalizeSettings = function (settings) {
    var normalizedSettings = __assign({}, settings);
    if (!normalizedSettings.features || Object.keys(normalizedSettings.features).length === 0) {
      normalizedSettings.features = [];
    }
    if (!normalizedSettings.campaigns || Object.keys(normalizedSettings.campaigns).length === 0) {
      normalizedSettings.campaigns = [];
    }
    return normalizedSettings;
  };
  SettingsService.prototype.fetchSettings = function (isViaWebhook, apiName) {
    var _this = this;
    if (isViaWebhook === void 0) {
      isViaWebhook = false;
    }
    if (apiName === void 0) {
      apiName = ApiEnum_1.ApiEnum.INIT;
    }
    var deferredObject = new PromiseUtil_1.Deferred();
    if (!this.sdkKey || !this.accountId) {
      deferredObject.reject(new Error('sdkKey is required for fetching account settings. Aborting!'));
      return deferredObject.promise;
    }
    var options = (0, NetworkUtil_1.getSettingsPath)(this.sdkKey, this.accountId);
    var retryConfig = this.serviceContainer.getNetworkManager().getRetryConfig();
    options.platform = constants_1.Constants.PLATFORM;
    options.sn = SDKMetaUtil_1.SDKMetaUtil.getInstance().getSdkName();
    options.sv = SDKMetaUtil_1.SDKMetaUtil.getInstance().getVersion();
    options['api-version'] = constants_1.Constants.API_VERSION;
    if (!this.serviceContainer.getNetworkManager().getConfig().getDevelopmentMode()) {
      options.s = 'prod';
    }
    var path = constants_1.Constants.SETTINGS_ENDPOINT;
    if (isViaWebhook) {
      path = constants_1.Constants.WEBHOOK_SETTINGS_ENDPOINT;
    }
    try {
      //record the current timestamp
      var startTime_1 = Date.now();
      var request = new network_layer_1.RequestModel(this.hostname, HttpMethodEnum_1.HttpMethodEnum.GET, path, options, null, null, this.protocol, this.port, retryConfig);
      request.setTimeout(this.networkTimeout);
      this.serviceContainer.getNetworkManager().get(request).then(function (response) {
        //record the timestamp when the response is received
        _this.settingsFetchTime = Date.now() - startTime_1;
        // if attempt is more than 0
        if (response.getTotalAttempts() > 0) {
          var debugEventProps = (0, NetworkUtil_1.createNetWorkAndRetryDebugEvent)(response, '', isViaWebhook ? ApiEnum_1.ApiEnum.UPDATE_SETTINGS : apiName, path);
          // send debug event
          (0, DebuggerServiceUtil_1.sendDebugEventToWingify)(_this.serviceContainer, debugEventProps);
        }
        deferredObject.resolve(response.getData());
      }).catch(function (err) {
        var debugEventProps = (0, NetworkUtil_1.createNetWorkAndRetryDebugEvent)(err, '', isViaWebhook ? ApiEnum_1.ApiEnum.UPDATE_SETTINGS : apiName, path);
        // send debug event
        (0, DebuggerServiceUtil_1.sendDebugEventToWingify)(_this.serviceContainer, debugEventProps);
        deferredObject.reject(err);
      });
      return deferredObject.promise;
    } catch (err) {
      this.logManager.errorLog('ERROR_FETCHING_SETTINGS', {
        err: (0, FunctionUtil_1.getFormattedErrorMessage)(err)
      }, {
        an: isViaWebhook ? ApiEnum_1.ApiEnum.UPDATE_SETTINGS : apiName
      });
      deferredObject.reject(err);
      return deferredObject.promise;
    }
  };
  /**
   * Gets the settings, fetching them if not cached from storage or server.
   s* @returns {Promise<Record<any, any>>} A promise that resolves to the settings.
   */
  SettingsService.prototype.getSettings = function () {
    return __awaiter(this, void 0, void 0, function () {
      var deferredObject, storageService, cachedSettings, freshSettings, normalizedSettings, freshSettings, normalizedSettings, error_1;
      return __generator(this, function (_a) {
        switch (_a.label) {
          case 0:
            deferredObject = new PromiseUtil_1.Deferred();
            _a.label = 1;
          case 1:
            _a.trys.push([1, 13,, 14]);
            if (!this.isStorageServiceProvided) return [3 /*break*/, 9];
            storageService = new StorageService_1.StorageService(this.serviceContainer);
            return [4 /*yield*/, storageService.getSettingsFromStorage(this.accountId, this.sdkKey, !this.isEdgeEnvironment)];
          case 2:
            cachedSettings = _a.sent();
            if (!(cachedSettings && !(0, DataTypeUtil_1.isEmptyObject)(cachedSettings))) return [3 /*break*/, 3];
            this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SETTINGS_FETCH_FROM_CACHE));
            deferredObject.resolve(cachedSettings);
            return [3 /*break*/, 8];
          case 3:
            // if no cached settings are found, fetch fresh settings from server
            this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SETTINGS_CACHE_MISS));
            return [4 /*yield*/, this.fetchSettings()];
          case 4:
            freshSettings = _a.sent();
            return [4 /*yield*/, this.normalizeSettings(freshSettings)];
          case 5:
            normalizedSettings = _a.sent();
            // check if the settings are valid
            this.isSettingsValid = new SettingsSchemaValidation_1.SettingsSchema().isSettingsValid(normalizedSettings);
            if (!this.isSettingsValid) return [3 /*break*/, 7];
            // if settings are valid, set the settings in storage
            this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SETTINGS_FETCH_SUCCESS));
            return [4 /*yield*/, storageService.setSettingsInStorage(this.accountId, this.sdkKey, normalizedSettings)];
          case 6:
            _a.sent();
            deferredObject.resolve(normalizedSettings);
            return [3 /*break*/, 8];
          case 7:
            this.logManager.errorLog('INVALID_SETTINGS_SCHEMA', {}, {
              an: ApiEnum_1.ApiEnum.INIT
            });
            deferredObject.resolve({});
            _a.label = 8;
          case 8:
            return [3 /*break*/, 12];
          case 9:
            return [4 /*yield*/, this.fetchSettings()];
          case 10:
            freshSettings = _a.sent();
            return [4 /*yield*/, this.normalizeSettings(freshSettings)];
          case 11:
            normalizedSettings = _a.sent();
            this.isSettingsValid = new SettingsSchemaValidation_1.SettingsSchema().isSettingsValid(normalizedSettings);
            if (this.isSettingsValid) {
              this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SETTINGS_FETCH_SUCCESS));
              deferredObject.resolve(normalizedSettings);
            } else {
              this.logManager.errorLog('INVALID_SETTINGS_SCHEMA', {}, {
                an: ApiEnum_1.ApiEnum.INIT
              });
              deferredObject.resolve({});
            }
            _a.label = 12;
          case 12:
            return [3 /*break*/, 14];
          case 13:
            error_1 = _a.sent();
            this.logManager.errorLog('ERROR_FETCHING_SETTINGS', {
              err: (0, FunctionUtil_1.getFormattedErrorMessage)(error_1)
            }, {
              an: ApiEnum_1.ApiEnum.INIT
            });
            deferredObject.resolve({});
            return [3 /*break*/, 14];
          case 14:
            return [2 /*return*/, deferredObject.promise];
        }
      });
    });
  };
  return SettingsService;
}();
exports.SettingsService = SettingsService;

/***/ }),

/***/ "./dist/server-unpacked/services/StorageService.js":
/*!*********************************************************!*\
  !*** ./dist/server-unpacked/services/StorageService.js ***!
  \*********************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __assign = this && this.__assign || function () {
  __assign = Object.assign || function (t) {
    for (var s, i = 1, n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
    }
    return t;
  };
  return __assign.apply(this, arguments);
};
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.StorageService = void 0;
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
var StorageEnum_1 = __webpack_require__(/*! ../enums/StorageEnum */ "./dist/server-unpacked/enums/StorageEnum.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var PromiseUtil_1 = __webpack_require__(/*! ../utils/PromiseUtil */ "./dist/server-unpacked/utils/PromiseUtil.js");
var ApiEnum_1 = __webpack_require__(/*! ../enums/ApiEnum */ "./dist/server-unpacked/enums/ApiEnum.js");
var FunctionUtil_1 = __webpack_require__(/*! ../utils/FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
var constants_1 = __webpack_require__(/*! ../constants */ "./dist/server-unpacked/constants/index.js");
var SettingsSchemaValidation_1 = __webpack_require__(/*! ../models/schemas/SettingsSchemaValidation */ "./dist/server-unpacked/models/schemas/SettingsSchemaValidation.js");
var LogMessageUtil_1 = __webpack_require__(/*! ../utils/LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
var log_messages_1 = __webpack_require__(/*! ../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var StorageService = /** @class */function () {
  function StorageService(serviceContainer) {
    this.storageData = {};
    this.serviceContainer = serviceContainer;
  }
  /**
   * Retrieves data from storage based on the feature key and user ID.
   * @param featureKey The key to identify the feature data.
   * @param user The user object containing at least an ID.
   * @returns A promise that resolves to the data retrieved or an error/storage status enum.
   */
  StorageService.prototype.getDataInStorage = function (featureKey, context) {
    return __awaiter(this, void 0, void 0, function () {
      var deferredObject;
      var _this = this;
      return __generator(this, function (_a) {
        deferredObject = new PromiseUtil_1.Deferred();
        // Check if the storage instance is available
        if ((0, DataTypeUtil_1.isNull)(this.serviceContainer.getStorageConnector()) || (0, DataTypeUtil_1.isUndefined)(this.serviceContainer.getStorageConnector())) {
          deferredObject.resolve(StorageEnum_1.StorageEnum.STORAGE_UNDEFINED);
        } else {
          this.serviceContainer.getStorageConnector().get(featureKey, context.getId()).then(function (data) {
            deferredObject.resolve(data);
          }).catch(function (err) {
            _this.serviceContainer.getLogManager().errorLog('ERROR_READING_STORED_DATA_IN_STORAGE', {
              err: err
            }, {
              an: ApiEnum_1.ApiEnum.GET_FLAG,
              uuid: context.getUuid(),
              sId: context.getSessionId()
            });
            deferredObject.resolve(StorageEnum_1.StorageEnum.NO_DATA_FOUND);
          });
        }
        return [2 /*return*/, deferredObject.promise];
      });
    });
  };
  /**
   * Stores data in the storage.
   * @param data The data to be stored as a record.
   * @returns A promise that resolves to true if data is successfully stored, otherwise false.
   */
  StorageService.prototype.setDataInStorage = function (data) {
    return __awaiter(this, void 0, void 0, function () {
      var deferredObject;
      return __generator(this, function (_a) {
        deferredObject = new PromiseUtil_1.Deferred();
        // Check if the storage instance is available
        if (this.serviceContainer.getStorageConnector() === null || this.serviceContainer.getStorageConnector() === undefined) {
          deferredObject.resolve(false);
        } else {
          this.serviceContainer.getStorageConnector().set(data).then(function () {
            deferredObject.resolve(true);
          }).catch(function () {
            deferredObject.resolve(false);
          });
        }
        return [2 /*return*/, deferredObject.promise];
      });
    });
  };
  /**
   * Gets the settings from storage.
   * @param accountId The account ID.
   * @param sdkKey The SDK key.
   * @returns {Promise<Record<string, any>>} A promise that resolves to the settings or empty object if not found.
   */
  StorageService.prototype.getSettingsFromStorage = function (accountId_1, sdkKey_1) {
    return __awaiter(this, arguments, void 0, function (accountId, sdkKey, shouldFetchFreshSettings) {
      var deferredObject, settingsData, settings, timestamp, shouldUseCachedSettings, currentTime, settingsTTL, error_1;
      var _a;
      if (shouldFetchFreshSettings === void 0) {
        shouldFetchFreshSettings = true;
      }
      return __generator(this, function (_b) {
        switch (_b.label) {
          case 0:
            deferredObject = new PromiseUtil_1.Deferred();
            _b.label = 1;
          case 1:
            _b.trys.push([1, 5,, 6]);
            if (!(this.serviceContainer.getStorageConnector() && typeof this.serviceContainer.getStorageConnector().getSettings === 'function')) return [3 /*break*/, 3];
            return [4 /*yield*/, this.serviceContainer.getStorageConnector().getSettings(accountId, sdkKey)];
          case 2:
            settingsData = _b.sent();
            if (!settingsData || (0, DataTypeUtil_1.isEmptyObject)(settingsData)) {
              // if no settings data is found, resolve the promise with empty object
              deferredObject.resolve({});
              return [2 /*return*/, deferredObject.promise];
            }
            settings = settingsData.settings, timestamp = settingsData.timestamp;
            // Check for sdkKey and accountId match
            if (!settings || settings.sdkKey !== sdkKey || String((_a = settings.accountId) !== null && _a !== void 0 ? _a : settings.a) !== String(accountId)) {
              this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SETTINGS_CACHE_MISS_KEY_ACCOUNT_ID_MISMATCH));
              deferredObject.resolve({});
              return [2 /*return*/, deferredObject.promise];
            }
            shouldUseCachedSettings = this.serviceContainer.getStorageConnector().alwaysUseCachedSettings || constants_1.Constants.ALWAYS_USE_CACHED_SETTINGS;
            if (shouldUseCachedSettings) {
              this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SETTINGS_USING_CACHED_SETTINGS));
              deferredObject.resolve(settings);
              return [2 /*return*/, deferredObject.promise];
            }
            currentTime = Date.now();
            settingsTTL = this.serviceContainer.getStorageConnector().ttl || constants_1.Constants.SETTINGS_TTL;
            // check if the settings are expired based on the last updated timestamp
            if (currentTime - timestamp > settingsTTL) {
              this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SETTINGS_EXPIRED));
              deferredObject.resolve({});
            } else {
              // if settings are not expired, then return the existing settings and update the settings in storage with new timestamp
              this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SETTINGS_RETRIEVED_FROM_STORAGE));
              if (shouldFetchFreshSettings) {
                // if shouldFetchFreshSettings is true, then fetch fresh settings asynchronously and update the storage with new timestamp
                this.setFreshSettingsInStorage(accountId, sdkKey);
              }
              // decode sdkKey if present in the settings
              if (settings && settings.sdkKey) {
                try {
                  settings.sdkKey = atob(settings.sdkKey);
                } catch (e) {
                  this.serviceContainer.getLogManager().errorLog('ERROR_DECODING_SDK_KEY_FROM_STORAGE', {
                    err: (0, FunctionUtil_1.getFormattedErrorMessage)(e)
                  }, {
                    an: constants_1.Constants.STORAGE
                  });
                }
              }
              deferredObject.resolve(settings);
            }
            return [3 /*break*/, 4];
          case 3:
            deferredObject.resolve({});
            _b.label = 4;
          case 4:
            return [3 /*break*/, 6];
          case 5:
            error_1 = _b.sent();
            this.serviceContainer.getLogManager().errorLog('ERROR_READING_SETTINGS_FROM_STORAGE', {
              err: (0, FunctionUtil_1.getFormattedErrorMessage)(error_1)
            }, {
              an: constants_1.Constants.STORAGE
            });
            deferredObject.resolve({});
            return [3 /*break*/, 6];
          case 6:
            return [2 /*return*/, deferredObject.promise];
        }
      });
    });
  };
  /**
   * Sets the settings in storage.
   * @param accountId The account ID.
   * @param sdkKey The SDK key.
   * @param settings The settings to be stored.
   * @returns {Promise<void>} A promise that resolves when the settings are successfully stored.
   */
  StorageService.prototype.setSettingsInStorage = function (accountId, sdkKey, settings) {
    return __awaiter(this, void 0, void 0, function () {
      var deferredObject, clonedSettings, settingsToStore, error_2;
      return __generator(this, function (_a) {
        switch (_a.label) {
          case 0:
            deferredObject = new PromiseUtil_1.Deferred();
            _a.label = 1;
          case 1:
            _a.trys.push([1, 5,, 6]);
            if (!(this.serviceContainer.getStorageConnector() && typeof this.serviceContainer.getStorageConnector().setSettings === 'function')) return [3 /*break*/, 3];
            clonedSettings = __assign({}, settings);
            settingsToStore = {
              settings: clonedSettings,
              timestamp: Date.now()
            };
            // set the settings in storage
            return [4 /*yield*/, this.serviceContainer.getStorageConnector().setSettings(settingsToStore)];
          case 2:
            // set the settings in storage
            _a.sent();
            this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SETTINGS_SUCCESSFULLY_STORED));
            deferredObject.resolve();
            return [3 /*break*/, 4];
          case 3:
            deferredObject.resolve();
            _a.label = 4;
          case 4:
            return [3 /*break*/, 6];
          case 5:
            error_2 = _a.sent();
            this.serviceContainer.getLogManager().errorLog('ERROR_STORING_SETTINGS_IN_STORAGE', {
              err: (0, FunctionUtil_1.getFormattedErrorMessage)(error_2)
            }, {
              an: constants_1.Constants.STORAGE
            });
            deferredObject.resolve();
            return [3 /*break*/, 6];
          case 6:
            return [2 /*return*/, deferredObject.promise];
        }
      });
    });
  };
  /**
   * Fetches fresh settings and updates the storage with a new timestamp
   */
  StorageService.prototype.setFreshSettingsInStorage = function (accountId, sdkKey) {
    return __awaiter(this, void 0, void 0, function () {
      var deferredObject;
      var _this = this;
      return __generator(this, function (_a) {
        deferredObject = new PromiseUtil_1.Deferred();
        // Fetch fresh settings asynchronously and update storage
        if (this.serviceContainer.getSettingsService() && this.serviceContainer.getStorageConnector() && typeof this.serviceContainer.getStorageConnector().setSettings === 'function') {
          this.serviceContainer.getSettingsService().fetchSettings().then(function (freshSettings) {
            return __awaiter(_this, void 0, void 0, function () {
              var normalizedSettings, isSettingsValid;
              return __generator(this, function (_a) {
                switch (_a.label) {
                  case 0:
                    if (!freshSettings) return [3 /*break*/, 2];
                    normalizedSettings = this.serviceContainer.getSettingsService().normalizeSettings(freshSettings);
                    isSettingsValid = new SettingsSchemaValidation_1.SettingsSchema().isSettingsValid(normalizedSettings);
                    if (!isSettingsValid) return [3 /*break*/, 2];
                    return [4 /*yield*/, this.setSettingsInStorage(accountId, sdkKey, normalizedSettings)];
                  case 1:
                    _a.sent();
                    this.serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.SETTINGS_UPDATED_WITH_FRESH_DATA));
                    _a.label = 2;
                  case 2:
                    deferredObject.resolve();
                    return [2 /*return*/];
                }
              });
            });
          }).catch(function (error) {
            _this.serviceContainer.getLogManager().errorLog('ERROR_STORING_FRESH_SETTINGS_IN_STORAGE', {
              err: (0, FunctionUtil_1.getFormattedErrorMessage)(error)
            }, {
              an: constants_1.Constants.STORAGE
            });
            deferredObject.resolve();
          });
          return [2 /*return*/, deferredObject.promise];
        }
        return [2 /*return*/];
      });
    });
  };
  /**
   * Removes stored flag decision data for a user from the configured storage connector.
   *
   * @param featureKey - Feature to delete, or null to delete every feature for the user.
   * @param userId - User id whose stored decisions should be removed.
   * @returns {boolean} True when remove completed without throwing; false when connector has no remove.
   */
  StorageService.prototype.removeDataInStorage = function (featureKey, userId) {
    return __awaiter(this, void 0, void 0, function () {
      var storageConnector, error_3;
      return __generator(this, function (_a) {
        switch (_a.label) {
          case 0:
            storageConnector = this.serviceContainer.getStorageConnector();
            // Connectors that never stored decisions have no remove method, so there is nothing to delete.
            if (!storageConnector || !(0, DataTypeUtil_1.isFunction)(storageConnector.removeStoredDecisionData)) {
              return [2 /*return*/, false];
            }
            _a.label = 1;
          case 1:
            _a.trys.push([1, 3,, 4]);
            return [4 /*yield*/, storageConnector.removeStoredDecisionData(featureKey, userId)];
          case 2:
            _a.sent();
            return [2 /*return*/, true];
          case 3:
            error_3 = _a.sent();
            // A storage failure must not throw out of the user API that triggered the wipe.
            this.serviceContainer.getLogManager().errorLog('ERROR_REMOVING_STORED_DATA_IN_STORAGE', {
              err: (0, FunctionUtil_1.getFormattedErrorMessage)(error_3)
            }, {
              an: constants_1.Constants.STORAGE
            }, false);
            return [2 /*return*/, false];
          case 4:
            return [2 /*return*/];
        }
      });
    });
  };
  return StorageService;
}();
exports.StorageService = StorageService;

/***/ }),

/***/ "./dist/server-unpacked/utils sync recursive":
/*!******************************************!*\
  !*** ./dist/server-unpacked/utils/ sync ***!
  \******************************************/
/***/ ((module) => {

function webpackEmptyContext(req) {
	var e = new Error("Cannot find module '" + req + "'");
	e.code = 'MODULE_NOT_FOUND';
	throw e;
}
webpackEmptyContext.keys = () => ([]);
webpackEmptyContext.resolve = webpackEmptyContext;
webpackEmptyContext.id = "./dist/server-unpacked/utils sync recursive";
module.exports = webpackEmptyContext;

/***/ }),

/***/ "./dist/server-unpacked/utils/AliasingUtil.js":
/*!****************************************************!*\
  !*** ./dist/server-unpacked/utils/AliasingUtil.js ***!
  \****************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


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
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.AliasingUtil = void 0;
var network_layer_1 = __webpack_require__(/*! ../packages/network-layer */ "./dist/server-unpacked/packages/network-layer/index.js");
var HttpMethodEnum_1 = __webpack_require__(/*! ../enums/HttpMethodEnum */ "./dist/server-unpacked/enums/HttpMethodEnum.js");
var UrlEnum_1 = __webpack_require__(/*! ../enums/UrlEnum */ "./dist/server-unpacked/enums/UrlEnum.js");
var PromiseUtil_1 = __webpack_require__(/*! ./PromiseUtil */ "./dist/server-unpacked/utils/PromiseUtil.js");
/**
 * Utility class for handling alias operations through network calls to gateway
 */
var AliasingUtil = /** @class */function () {
  function AliasingUtil() {}
  /**
   * Retrieves alias for a given user ID
   * @param userId - The user identifier
   * @returns Promise<any | null> - The response from the gateway
   */
  AliasingUtil.getAlias = function (userId, serviceContainer) {
    return __awaiter(this, void 0, void 0, function () {
      var deferredObject, gatewayServiceUrl, gatewayServicePort, gatewayServiceProtocol, retryConfig, queryParams, request;
      return __generator(this, function (_a) {
        deferredObject = new PromiseUtil_1.Deferred();
        try {
          gatewayServiceUrl = null;
          gatewayServicePort = null;
          gatewayServiceProtocol = null;
          retryConfig = serviceContainer.getNetworkManager().getRetryConfig();
          if (serviceContainer.getSettingsService().gatewayServiceConfig.hostname != null) {
            gatewayServiceUrl = serviceContainer.getSettingsService().gatewayServiceConfig.hostname;
            gatewayServicePort = serviceContainer.getSettingsService().gatewayServiceConfig.port;
            gatewayServiceProtocol = serviceContainer.getSettingsService().gatewayServiceConfig.protocol;
          } else {
            gatewayServiceUrl = serviceContainer.getSettingsService().hostname;
            gatewayServicePort = serviceContainer.getSettingsService().port;
            gatewayServiceProtocol = serviceContainer.getSettingsService().protocol;
          }
          queryParams = {};
          queryParams['accountId'] = serviceContainer.getSettingsService().accountId;
          queryParams['sdkKey'] = serviceContainer.getSettingsService().sdkKey;
          // Backend expects userId as JSON array
          queryParams[this.KEY_USER_ID] = JSON.stringify([userId]);
          request = new network_layer_1.RequestModel(gatewayServiceUrl, HttpMethodEnum_1.HttpMethodEnum.GET, this.GET_ALIAS_URL, queryParams, null, null, gatewayServiceProtocol, gatewayServicePort, retryConfig);
          // Perform the network GET request
          serviceContainer.getNetworkManager().get(request).then(function (response) {
            // Resolve the deferred object with the response
            deferredObject.resolve(response.getData());
          }).catch(function (err) {
            // Reject the deferred object with the error response
            deferredObject.reject(err);
          });
          return [2 /*return*/, deferredObject.promise];
        } catch (error) {
          // Resolve the promise with false as fallback
          deferredObject.resolve(false);
          return [2 /*return*/, deferredObject.promise];
        }
        return [2 /*return*/];
      });
    });
  };
  /**
   * Sets alias for a given user ID
   * @param userId - The user identifier
   * @param aliasId - The alias identifier to set
   * @returns Promise<ResponseModel | null> - The response from the gateway
   */
  AliasingUtil.setAlias = function (userId, aliasId, serviceContainer) {
    return __awaiter(this, void 0, void 0, function () {
      var deferredObject, gatewayServiceUrl, gatewayServicePort, gatewayServiceProtocol, retryConfig, queryParams, requestBody, request;
      var _a;
      return __generator(this, function (_b) {
        deferredObject = new PromiseUtil_1.Deferred();
        try {
          gatewayServiceUrl = null;
          gatewayServicePort = null;
          gatewayServiceProtocol = null;
          retryConfig = serviceContainer.getNetworkManager().getRetryConfig();
          if (serviceContainer.getSettingsService().gatewayServiceConfig.hostname != null) {
            gatewayServiceUrl = serviceContainer.getSettingsService().gatewayServiceConfig.hostname;
            gatewayServicePort = serviceContainer.getSettingsService().gatewayServiceConfig.port;
            gatewayServiceProtocol = serviceContainer.getSettingsService().gatewayServiceConfig.protocol;
          } else {
            gatewayServiceUrl = serviceContainer.getSettingsService().hostname;
            gatewayServicePort = serviceContainer.getSettingsService().port;
            gatewayServiceProtocol = serviceContainer.getSettingsService().protocol;
          }
          queryParams = {};
          queryParams['accountId'] = serviceContainer.getSettingsService().accountId;
          queryParams['sdkKey'] = serviceContainer.getSettingsService().sdkKey;
          queryParams[this.KEY_USER_ID] = userId;
          queryParams[this.KEY_ALIAS_ID] = aliasId;
          requestBody = (_a = {}, _a[this.KEY_USER_ID] = userId, _a[this.KEY_ALIAS_ID] = aliasId, _a);
          request = new network_layer_1.RequestModel(gatewayServiceUrl, HttpMethodEnum_1.HttpMethodEnum.POST, this.SET_ALIAS_URL, queryParams, requestBody, null, gatewayServiceProtocol, gatewayServicePort, retryConfig);
          // Perform the network POST request
          serviceContainer.getNetworkManager().post(request).then(function (response) {
            // Resolve the deferred object with the response
            deferredObject.resolve(response.getData());
          }).catch(function (err) {
            // Reject the deferred object with the error response
            deferredObject.reject(err);
          });
          return [2 /*return*/, deferredObject.promise];
        } catch (error) {
          // Resolve the promise with false as fallback
          deferredObject.resolve(false);
          return [2 /*return*/, deferredObject.promise];
        }
        return [2 /*return*/];
      });
    });
  };
  AliasingUtil.KEY_USER_ID = 'userId';
  AliasingUtil.KEY_ALIAS_ID = 'aliasId';
  // Alias API endpoints
  AliasingUtil.GET_ALIAS_URL = UrlEnum_1.UrlEnum.GET_ALIAS;
  AliasingUtil.SET_ALIAS_URL = UrlEnum_1.UrlEnum.SET_ALIAS;
  return AliasingUtil;
}();
exports.AliasingUtil = AliasingUtil;

/***/ }),

/***/ "./dist/server-unpacked/utils/BatchEventsDispatcher.js":
/*!*************************************************************!*\
  !*** ./dist/server-unpacked/utils/BatchEventsDispatcher.js ***!
  \*************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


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
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.BatchEventsDispatcher = void 0;
var network_layer_1 = __webpack_require__(/*! ../packages/network-layer */ "./dist/server-unpacked/packages/network-layer/index.js");
var HttpMethodEnum_1 = __webpack_require__(/*! ../enums/HttpMethodEnum */ "./dist/server-unpacked/enums/HttpMethodEnum.js");
var UrlEnum_1 = __webpack_require__(/*! ../enums/UrlEnum */ "./dist/server-unpacked/enums/UrlEnum.js");
var LogMessageUtil_1 = __webpack_require__(/*! ../utils/LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
var log_messages_1 = __webpack_require__(/*! ../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var PromiseUtil_1 = __webpack_require__(/*! ./PromiseUtil */ "./dist/server-unpacked/utils/PromiseUtil.js");
var FunctionUtil_1 = __webpack_require__(/*! ./FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
var constants_1 = __webpack_require__(/*! ../constants */ "./dist/server-unpacked/constants/index.js");
var DebuggerServiceUtil_1 = __webpack_require__(/*! ./DebuggerServiceUtil */ "./dist/server-unpacked/utils/DebuggerServiceUtil.js");
var NetworkUtil_1 = __webpack_require__(/*! ./NetworkUtil */ "./dist/server-unpacked/utils/NetworkUtil.js");
var EventEnum_1 = __webpack_require__(/*! ../enums/EventEnum */ "./dist/server-unpacked/enums/EventEnum.js");
var BatchEventsDispatcher = /** @class */function () {
  function BatchEventsDispatcher() {}
  BatchEventsDispatcher.dispatch = function (serviceContainer, payload, flushCallback, queryParams) {
    return __awaiter(this, void 0, void 0, function () {
      return __generator(this, function (_a) {
        switch (_a.label) {
          case 0:
            return [4 /*yield*/, this.sendPostApiRequest(serviceContainer, queryParams, payload, flushCallback)];
          case 1:
            return [2 /*return*/, _a.sent()];
        }
      });
    });
  };
  /**
   * Sends a POST request to the server.
   * @param properties - The properties of the request.
   * @param payload - The payload of the request.
   * @returns A promise that resolves to a void.
   */
  BatchEventsDispatcher.sendPostApiRequest = function (serviceContainer, properties, payload, flushCallback) {
    return __awaiter(this, void 0, void 0, function () {
      var deferred, retryConfig, headers, request, _a, variationShownCount, setAttributeCount, customEventCount, extraData;
      var _this = this;
      return __generator(this, function (_b) {
        deferred = new PromiseUtil_1.Deferred();
        retryConfig = serviceContainer.getNetworkManager().getRetryConfig();
        headers = {};
        headers['Authorization'] = serviceContainer.getSettingsService().sdkKey;
        request = new network_layer_1.RequestModel(serviceContainer.getSettingsService().getCollectionHostname(), HttpMethodEnum_1.HttpMethodEnum.POST, serviceContainer.getUpdatedEndpointWithCollectionPrefix(UrlEnum_1.UrlEnum.BATCH_EVENTS), properties, payload, headers, serviceContainer.getSettingsService().protocol, serviceContainer.getSettingsService().port, retryConfig);
        _a = this.extractEventCounts(payload), variationShownCount = _a.variationShownCount, setAttributeCount = _a.setAttributeCount, customEventCount = _a.customEventCount;
        extraData = "".concat(constants_1.Constants.BATCH_EVENTS, " having ");
        if (variationShownCount > 0) {
          extraData += "getFlag events: ".concat(variationShownCount, ", ");
        }
        if (customEventCount > 0) {
          extraData += "conversion events: ".concat(customEventCount, ", ");
        }
        if (setAttributeCount > 0) {
          extraData += "setAttribute events: ".concat(setAttributeCount, ", ");
        }
        try {
          serviceContainer.getNetworkManager().post(request).then(function (response) {
            (0, NetworkUtil_1.applyDaCdnControlFromNetworkResponse)(serviceContainer, response.getData(), response.getStatusCode());
            if (response.getTotalAttempts() > 0) {
              var debugEventProps = (0, NetworkUtil_1.createNetWorkAndRetryDebugEvent)(response, '', constants_1.Constants.BATCH_EVENTS, extraData);
              // send debug event
              (0, DebuggerServiceUtil_1.sendDebugEventToWingify)(serviceContainer, debugEventProps);
            }
            var batchApiResult = _this.handleBatchResponse(serviceContainer.getLogManager(), UrlEnum_1.UrlEnum.BATCH_EVENTS, payload, properties, null, response, flushCallback);
            deferred.resolve(batchApiResult);
          }).catch(function (err) {
            var debugEventProps = (0, NetworkUtil_1.createNetWorkAndRetryDebugEvent)(err, '', constants_1.Constants.BATCH_EVENTS, extraData);
            // send debug event
            (0, DebuggerServiceUtil_1.sendDebugEventToWingify)(serviceContainer, debugEventProps);
            var batchApiResult = _this.handleBatchResponse(serviceContainer.getLogManager(), UrlEnum_1.UrlEnum.BATCH_EVENTS, payload, properties, null, err, flushCallback);
            deferred.resolve(batchApiResult);
          });
          return [2 /*return*/, deferred.promise];
        } catch (error) {
          serviceContainer.getLogManager().errorLog('EXECUTION_FAILED', {
            apiName: constants_1.Constants.BATCH_EVENTS,
            err: (0, FunctionUtil_1.getFormattedErrorMessage)(error)
          }, {
            an: constants_1.Constants.BATCH_EVENTS
          });
          deferred.resolve({
            status: 'error',
            events: payload
          });
          return [2 /*return*/, deferred.promise];
        }
        return [2 /*return*/];
      });
    });
  };
  /**
   * Handles the response from batch events API call
   * @param properties - Request properties containing events
   * @param queryParams - Query parameters from the request
   * @param error - Error object if request failed
   * @param res - Response object from the API
   * @param rawData - Raw response data
   * @param callback - Callback function to handle the result
   */
  BatchEventsDispatcher.handleBatchResponse = function (logManager, endPoint, payload, queryParams, err, res, callback) {
    var eventsPerRequest = payload.ev.length;
    var accountId = queryParams.a;
    var error = err ? err : res === null || res === void 0 ? void 0 : res.getError();
    if (error && !(error instanceof Error)) {
      if ((0, DataTypeUtil_1.isString)(error)) {
        error = new Error(error);
      } else if (error instanceof Object) {
        error = new Error(JSON.stringify(error));
      }
    }
    if (error) {
      logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.IMPRESSION_BATCH_FAILED));
      logManager.errorLog('NETWORK_CALL_FAILED', {
        method: HttpMethodEnum_1.HttpMethodEnum.POST,
        err: error.message
      }, {}, false);
      callback(error, payload);
      return {
        status: 'error',
        events: payload
      };
    }
    var statusCode = res === null || res === void 0 ? void 0 : res.getStatusCode();
    if (statusCode === 200) {
      logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.IMPRESSION_BATCH_SUCCESS, {
        accountId: accountId,
        endPoint: endPoint
      }));
      callback(null, payload);
      return {
        status: 'success',
        events: payload
      };
    }
    if (statusCode === 413) {
      logManager.errorLog('CONFIG_BATCH_EVENT_LIMIT_EXCEEDED', {
        accountId: accountId,
        endPoint: endPoint,
        eventsPerRequest: eventsPerRequest
      }, {}, false);
      logManager.errorLog('NETWORK_CALL_FAILED', {
        method: HttpMethodEnum_1.HttpMethodEnum.POST,
        err: error.message
      }, {}, false);
      callback(error, payload);
      return {
        status: 'error',
        events: payload
      };
    }
    logManager.errorLog('IMPRESSION_BATCH_FAILED', {}, {}, false);
    logManager.errorLog('NETWORK_CALL_FAILED', {
      method: HttpMethodEnum_1.HttpMethodEnum.POST,
      err: error.message
    }, {}, false);
    callback(error, payload);
    return {
      status: 'error',
      events: payload
    };
  };
  BatchEventsDispatcher.extractEventCounts = function (payload) {
    var _a, _b, _c;
    var counts = {
      variationShownCount: 0,
      setAttributeCount: 0,
      customEventCount: 0
    };
    var standardEventNames = new Set(Object.values(EventEnum_1.EventEnum));
    var events = (_a = payload === null || payload === void 0 ? void 0 : payload.ev) !== null && _a !== void 0 ? _a : [];
    for (var _i = 0, events_1 = events; _i < events_1.length; _i++) {
      var entry = events_1[_i];
      var name_1 = (_c = (_b = entry === null || entry === void 0 ? void 0 : entry.d) === null || _b === void 0 ? void 0 : _b.event) === null || _c === void 0 ? void 0 : _c.name;
      if (!name_1) {
        continue;
      }
      if (name_1 === EventEnum_1.EventEnum.VARIATION_SHOWN) {
        counts.variationShownCount += 1;
        continue;
      }
      if (name_1 === EventEnum_1.EventEnum.SYNC_VISITOR_PROP) {
        counts.setAttributeCount += 1;
        continue;
      }
      if (!standardEventNames.has(name_1)) {
        counts.customEventCount += 1;
      }
    }
    return counts;
  };
  return BatchEventsDispatcher;
}();
exports.BatchEventsDispatcher = BatchEventsDispatcher;
exports["default"] = BatchEventsDispatcher;

/***/ }),

/***/ "./dist/server-unpacked/utils/CampaignUtil.js":
/*!****************************************************!*\
  !*** ./dist/server-unpacked/utils/CampaignUtil.js ***!
  \****************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.setVariationAllocation = setVariationAllocation;
exports.assignRangeValues = assignRangeValues;
exports.scaleVariationWeights = scaleVariationWeights;
exports.getBucketingSeed = getBucketingSeed;
exports.getVariationFromCampaignKey = getVariationFromCampaignKey;
exports.getCampaignKeyFromCampaignId = getCampaignKeyFromCampaignId;
exports.getVariationNameFromCampaignIdAndVariationId = getVariationNameFromCampaignIdAndVariationId;
exports.getCampaignTypeFromCampaignId = getCampaignTypeFromCampaignId;
exports.isFeatureIdPresentInSettings = isFeatureIdPresentInSettings;
exports.setCampaignAllocation = setCampaignAllocation;
exports.getGroupDetailsIfCampaignPartOfIt = getGroupDetailsIfCampaignPartOfIt;
exports.findGroupsFeaturePartOf = findGroupsFeaturePartOf;
exports.getCampaignsByGroupId = getCampaignsByGroupId;
exports.getFeatureKeysFromCampaignIds = getFeatureKeysFromCampaignIds;
exports.getCampaignIdsFromFeatureKey = getCampaignIdsFromFeatureKey;
exports.assignRangeValuesMEG = assignRangeValuesMEG;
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
var constants_1 = __webpack_require__(/*! ../constants */ "./dist/server-unpacked/constants/index.js");
var CampaignTypeEnum_1 = __webpack_require__(/*! ../enums/CampaignTypeEnum */ "./dist/server-unpacked/enums/CampaignTypeEnum.js");
var log_messages_1 = __webpack_require__(/*! ../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var VariationModel_1 = __webpack_require__(/*! ../models/campaign/VariationModel */ "./dist/server-unpacked/models/campaign/VariationModel.js");
var LogMessageUtil_1 = __webpack_require__(/*! ./LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
/**
 * Sets the variation allocation for a given campaign based on its type.
 * If the campaign type is ROLLOUT or PERSONALIZE, it handles the campaign using `_handleRolloutCampaign`.
 * Otherwise, it assigns range values to each variation in the campaign.
 * @param {CampaignModel} campaign - The campaign for which to set the variation allocation.
 * @param {LogManager} logManager - The log manager instance.
 */
function setVariationAllocation(campaign, logManager) {
  // Check if the campaign type is ROLLOUT or PERSONALIZE
  if (campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT || campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE) {
    _handleRolloutCampaign(campaign, logManager);
  } else {
    var currentAllocation_1 = 0;
    // Iterate over each variation in the campaign
    campaign.getVariations().forEach(function (variation) {
      // Assign range values to the variation and update the current allocation
      var stepFactor = assignRangeValues(variation, currentAllocation_1);
      currentAllocation_1 += stepFactor;
      // Log the range allocation for debugging
      logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.VARIATION_RANGE_ALLOCATION, {
        variationKey: variation.getKey(),
        campaignKey: campaign.getKey(),
        variationWeight: variation.getWeight(),
        startRange: variation.getStartRangeVariation(),
        endRange: variation.getEndRangeVariation()
      }));
    });
  }
}
/**
 * Assigns start and end range values to a variation based on its weight.
 * @param {VariationModel} data - The variation model to assign range values.
 * @param {number} currentAllocation - The current allocation value before this variation.
 * @returns {number} The step factor calculated from the variation's weight.
 */
function assignRangeValues(data, currentAllocation) {
  // Calculate the bucket range based on the variation's weight
  var stepFactor = _getVariationBucketRange(data.getWeight());
  // Set the start and end range of the variation
  if (stepFactor) {
    data.setStartRange(currentAllocation + 1);
    data.setEndRange(currentAllocation + stepFactor);
  } else {
    data.setStartRange(-1);
    data.setEndRange(-1);
  }
  return stepFactor;
}
/**
 * Scales the weights of variations to sum up to 100%.
 * @param {any[]} variations - The list of variations to scale.
 */
function scaleVariationWeights(variations) {
  // Calculate the total weight of all variations
  var totalWeight = variations.reduce(function (acc, variation) {
    return acc + variation.weight;
  }, 0);
  // If total weight is zero, assign equal weight to each variation
  if (!totalWeight) {
    var equalWeight_1 = 100 / variations.length;
    variations.forEach(function (variation) {
      return variation.weight = equalWeight_1;
    });
  } else {
    // Scale each variation's weight to make the total 100%
    variations.forEach(function (variation) {
      return variation.weight = variation.weight / totalWeight * 100;
    });
  }
}
/**
 * Generates a bucketing seed based on bucketing ID (could be custom seed or user ID), campaign, and optional group ID.
 * @param {string} bucketingId - The resolved bucketing identifier (custom seed || user ID).
 * @param {any} campaign - The campaign object.
 * @param {string} [groupId] - The optional group ID.
 * @returns {string} The bucketing seed.
 */
function getBucketingSeed(bucketingId, campaign, groupId) {
  // Return a seed combining group ID and bucketing ID if group ID is provided
  if (groupId) {
    return "".concat(groupId, "_").concat(bucketingId);
  }
  var isRolloutOrPersonalize = campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT || campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE;
  // get salt
  var salt = isRolloutOrPersonalize ? campaign.getVariations()[0].getSalt() : campaign.getSalt();
  // get bucket key
  var bucketKey = salt ? "".concat(salt, "_").concat(bucketingId) : "".concat(campaign.getId(), "_").concat(bucketingId);
  // Return a seed combining campaign ID and bucketing ID otherwise
  return bucketKey;
}
/**
 * Retrieves a variation by its ID within a specific campaign identified by its key.
 * @param {SettingsModel} settings - The settings model containing all campaigns.
 * @param {string} campaignKey - The key of the campaign.
 * @param {string} variationId - The ID of the variation to retrieve.
 * @returns {VariationModel | null} The found variation model or null if not found.
 */
function getVariationFromCampaignKey(settings, campaignKey, variationId) {
  // Find the campaign by its key
  var campaign = settings.getCampaigns().find(function (campaign) {
    return campaign.getKey() === campaignKey;
  });
  if (campaign) {
    // Find the variation by its ID within the found campaign
    var variation = campaign.getVariations().find(function (variation) {
      return variation.getId() === variationId;
    });
    if (variation) {
      // Return a new instance of VariationModel based on the found variation
      return new VariationModel_1.VariationModel().modelFromDictionary(variation);
    }
  }
  return null;
}
/**
 * Retrieves the key of a campaign by its ID.
 * @param {SettingsModel} settings - The settings model containing all campaigns.
 * @param {number} campaignId - The ID of the campaign to retrieve.
 * @returns {string | null} The key of the campaign or null if not found.
 */
function getCampaignKeyFromCampaignId(settings, campaignId) {
  var campaign = settings.getCampaigns().find(function (campaign) {
    return campaign.getId() === campaignId;
  });
  if (campaign) {
    return campaign.getKey();
  }
  return null;
}
/**
 * Retrieves the name of a variation by its ID within a specific campaign identified by its ID.
 * @param {SettingsModel} settings - The settings model containing all campaigns.
 * @param {number} campaignId - The ID of the campaign.
 * @param {number} variationId - The ID of the variation to retrieve.
 * @returns {string | null} The name of the variation or null if not found.
 */
function getVariationNameFromCampaignIdAndVariationId(settings, campaignId, variationId) {
  var campaign = settings.getCampaigns().find(function (campaign) {
    return campaign.getId() === campaignId;
  });
  if (campaign) {
    var variation = campaign.getVariations().find(function (variation) {
      return variation.getId() === variationId;
    });
    if (variation) {
      return variation.getKey();
    }
  }
  return null;
}
/**
 * Retrieves the type of a campaign by its ID.
 * @param {SettingsModel} settings - The settings model containing all campaigns.
 * @param {number} campaignId - The ID of the campaign to retrieve.
 * @returns {string | null} The type of the campaign or null if not found.
 */
function getCampaignTypeFromCampaignId(settings, campaignId) {
  var campaign = settings.getCampaigns().find(function (campaign) {
    return campaign.getId() === campaignId;
  });
  if (campaign) {
    return campaign.getType();
  }
  return null;
}
/**
 * Checks if a feature ID is present in the settings.
 * @param {SettingsModel} settings - The settings model containing all features.
 * @param {number} featureId - The ID of the feature to check.
 * @returns {boolean} True if the feature ID is present, false otherwise.
 */
function isFeatureIdPresentInSettings(settings, featureId) {
  return settings.getFeatures().some(function (feature) {
    return feature.getId() === featureId;
  });
}
/**
 * Sets the allocation ranges for a list of campaigns.
 * @param {CampaignModel[]} campaigns - The list of campaigns to set allocations for.
 */
function setCampaignAllocation(campaigns) {
  var stepFactor = 0;
  for (var i = 0, currentAllocation = 0; i < campaigns.length; i++) {
    var campaign = campaigns[i];
    // Assign range values to each campaign and update the current allocation
    stepFactor = assignRangeValuesMEG(campaign, currentAllocation);
    currentAllocation += stepFactor;
  }
}
/**
 * Determines if a campaign is part of a group.
 * @param {SettingsModel} settings - The settings model containing group associations.
 * @param {string} campaignId - The ID of the campaign to check.
 * @param {any} [variationId=null] - The optional variation ID.
 * @returns {Object} An object containing the group ID and name if the campaign is part of a group, otherwise an empty object.
 */
function getGroupDetailsIfCampaignPartOfIt(settings, campaignId, variationId) {
  if (variationId === void 0) {
    variationId = null;
  }
  /**
   * If variationId is null, that means that campaign is testing campaign
   * If variationId is not null, that means that campaign is personalization campaign and we need to append variationId to campaignId using _
   * then check if the current campaign is part of any group
   */
  var campaignToCheck = campaignId.toString();
  // check if variationId is not null
  if (variationId !== null) {
    // if variationId is not null, then append it to the campaignId like campaignId_variationId
    campaignToCheck = "".concat(campaignId, "_").concat(variationId).toString();
  }
  if (settings.getCampaignGroups() && Object.prototype.hasOwnProperty.call(settings.getCampaignGroups(), campaignToCheck)) {
    return {
      groupId: settings.getCampaignGroups()[campaignToCheck],
      groupName: settings.getGroups()[settings.getCampaignGroups()[campaignToCheck]].name
    };
  }
  return {};
}
/**
 * Finds MEG groups linked to a feature via its campaign rules.
 * @param settings - Account settings containing features and campaign groups.
 * @param featureKey - Feature key to inspect.
 * @returns Unique group descriptors for the feature, preserving first-seen order.
 */
function findGroupsFeaturePartOf(settings, featureKey) {
  var _a;
  // No feature key means nothing to look up.
  if (!featureKey) {
    return [];
  }
  // Find the feature object in settings by its key.
  var feature = settings.getFeatures().find(function (entry) {
    return entry.getKey() === featureKey;
  });
  if (!feature) {
    return [];
  }
  var groups = [];
  // Track groupIds we already added so the result has no duplicates.
  var seenGroupIds = new Set();
  // Each rule points at a campaign; that campaign may belong to a MEG group.
  for (var _i = 0, _b = (_a = feature.getRules()) !== null && _a !== void 0 ? _a : []; _i < _b.length; _i++) {
    var rule = _b[_i];
    // Personalize campaigns need variationId for MEG lookup; other types do not.
    var variationId = rule.getType() === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE ? rule.getVariationId() : null;
    // Resolve MEG group details (if any) for this rule's campaign.
    var group = getGroupDetailsIfCampaignPartOfIt(settings, rule.getCampaignId(), variationId);
    // Campaign is not part of any MEG group — skip it.
    if (group.groupId == null) {
      continue;
    }
    // Normalize id to string so number/string groupIds compare the same.
    var groupIdKey = String(group.groupId);
    if (seenGroupIds.has(groupIdKey)) {
      // Already recorded this MEG group from an earlier rule.
      continue;
    }
    seenGroupIds.add(groupIdKey);
    groups.push({
      groupId: group.groupId,
      groupName: group.groupName
    });
  }
  // Unique MEG groups this feature belongs to, in first-seen order.
  return groups;
}
/**
 * Retrieves campaigns by a specific group ID.
 * @param {SettingsModel} settings - The settings model containing all groups.
 * @param {any} groupId - The ID of the group.
 * @returns {Array} An array of campaigns associated with the specified group ID.
 */
function getCampaignsByGroupId(settings, groupId) {
  var group = settings.getGroups()[groupId];
  if (group) {
    return group.campaigns; // Return the campaigns associated with the group
  } else {
    return []; // Return an empty array if the group ID is not found
  }
}
/**
 * Retrieves feature keys from a list of campaign IDs.
 * @param {SettingsModel} settings - The settings model containing all features.
 * @param {any} campaignIdWithVariation - An array of campaign IDs and variation IDs in format campaignId_variationId.
 * @returns {Array} An array of feature keys associated with the provided campaign IDs.
 */
function getFeatureKeysFromCampaignIds(settings, campaignIdWithVariation) {
  var featureKeys = [];
  var _loop_1 = function (campaign) {
    // split key with _ to separate campaignId and variationId
    var _a = campaign.split('_').map(Number),
      campaignId = _a[0],
      variationId = _a[1];
    settings.getFeatures().forEach(function (feature) {
      // check if feature already exists in the featureKeys array
      if (featureKeys.indexOf(feature.getKey()) !== -1) {
        return;
      }
      feature.getRules().forEach(function (rule) {
        if (rule.getCampaignId() === campaignId) {
          // Check if variationId is provided and matches the rule's variationId
          if (variationId !== undefined && variationId !== null) {
            // Add feature key if variationId matches
            if (rule.getVariationId() === variationId) {
              featureKeys.push(feature.getKey());
            }
          } else {
            // Add feature key if no variationId is provided
            featureKeys.push(feature.getKey());
          }
        }
      });
    });
  };
  for (var _i = 0, campaignIdWithVariation_1 = campaignIdWithVariation; _i < campaignIdWithVariation_1.length; _i++) {
    var campaign = campaignIdWithVariation_1[_i];
    _loop_1(campaign);
  }
  return featureKeys;
}
/**
 * Retrieves campaign IDs from a specific feature key.
 * @param {SettingsModel} settings - The settings model containing all features.
 * @param {string} featureKey - The key of the feature.
 * @returns {Array} An array of campaign IDs associated with the specified feature key.
 */
function getCampaignIdsFromFeatureKey(settings, featureKey) {
  var campaignIds = [];
  settings.getFeatures().forEach(function (feature) {
    if (feature.getKey() === featureKey) {
      feature.getRules().forEach(function (rule) {
        campaignIds.push(rule.getCampaignId()); // Add campaign ID if feature key matches
      });
    }
  });
  return campaignIds;
}
/**
 * Assigns range values to a campaign based on its weight.
 * @param {any} data - The campaign data containing weight.
 * @param {number} currentAllocation - The current allocation value before this campaign.
 * @returns {number} The step factor calculated from the campaign's weight.
 */
function assignRangeValuesMEG(data, currentAllocation) {
  var stepFactor = _getVariationBucketRange(data.weight);
  if (stepFactor) {
    data.startRangeVariation = currentAllocation + 1; // Set the start range
    data.endRangeVariation = currentAllocation + stepFactor; // Set the end range
  } else {
    data.startRangeVariation = -1; // Set invalid range if step factor is zero
    data.endRangeVariation = -1;
  }
  return stepFactor;
}
/**
 * Calculates the bucket range for a variation based on its weight.
 * @param {number} variationWeight - The weight of the variation.
 * @returns {number} The calculated bucket range.
 */
function _getVariationBucketRange(variationWeight) {
  if (!variationWeight || variationWeight === 0) {
    return 0; // Return zero if weight is invalid or zero
  }
  var startRange = Math.ceil(variationWeight * 100);
  return Math.min(startRange, constants_1.Constants.MAX_TRAFFIC_VALUE); // Ensure the range does not exceed the max traffic value
}
/**
 * Handles the rollout campaign by setting start and end ranges for all variations.
 * @param {CampaignModel} campaign - The campaign to handle.
 * @param {LogManager} logManager - The log manager instance.
 */
function _handleRolloutCampaign(campaign, logManager) {
  // Set start and end ranges for all variations in the campaign
  for (var i = 0; i < campaign.getVariations().length; i++) {
    var variation = campaign.getVariations()[i];
    var endRange = campaign.getVariations()[i].getWeight() * 100;
    variation.setStartRange(1);
    variation.setEndRange(endRange);
    logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.VARIATION_RANGE_ALLOCATION, {
      variationKey: variation.getKey(),
      campaignKey: campaign.getKey(),
      variationWeight: variation.getWeight(),
      startRange: 1,
      endRange: endRange
    }));
  }
}

/***/ }),

/***/ "./dist/server-unpacked/utils/ConsentUtil.js":
/*!***************************************************!*\
  !*** ./dist/server-unpacked/utils/ConsentUtil.js ***!
  \***************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.isConsentDenied = isConsentDenied;
exports.shouldSkipUserApiDueToConsent = shouldSkipUserApiDueToConsent;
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
var ApiEnum_1 = __webpack_require__(/*! ../enums/ApiEnum */ "./dist/server-unpacked/enums/ApiEnum.js");
var log_messages_1 = __webpack_require__(/*! ../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var ServiceContainerRegistry_1 = __webpack_require__(/*! ../services/ServiceContainerRegistry */ "./dist/server-unpacked/services/ServiceContainerRegistry.js");
var StorageService_1 = __webpack_require__(/*! ../services/StorageService */ "./dist/server-unpacked/services/StorageService.js");
var DataTypeUtil_1 = __webpack_require__(/*! ./DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var LogMessageUtil_1 = __webpack_require__(/*! ./LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
var FunctionUtil_1 = __webpack_require__(/*! ./FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
/**
 * Returns true when the user has explicitly denied consent.
 *
 * @param context - User context object from a public API call.
 * @returns {boolean} True when hasConsented is false.
 */
function isConsentDenied(context) {
  // Only an explicit false counts. A missing field means the user is treated as consented.
  return (context === null || context === void 0 ? void 0 : context.hasConsented) === false;
}
/**
 * Resolves the user id from context for storage operations.
 *
 * @param context - User context from a public API call.
 * @returns {string | null} String user id when present; null when id is missing or empty.
 */
function resolveStorageUserIdFromContext(context) {
  // Storage rows are keyed by user id, so a missing or blank id cannot be deleted.
  if ((0, DataTypeUtil_1.isUndefined)(context === null || context === void 0 ? void 0 : context.id) || (0, DataTypeUtil_1.isNull)(context === null || context === void 0 ? void 0 : context.id) || (context === null || context === void 0 ? void 0 : context.id) === '') {
    return null;
  }
  return String(context.id);
}
/**
 * Deletes stored flag decision data for one user on every initialized SDK client.
 *
 * @param userId - User whose stored decisions should be removed.
 * @returns {Promise<void>} Resolves when every registered client has finished the delete.
 */
function removeStoredDecisionsForUserAcrossAllClients(userId) {
  return __awaiter(this, void 0, void 0, function () {
    return __generator(this, function (_a) {
      switch (_a.label) {
        case 0:
          // The same user can have decisions cached on each client initialized in this process.
          return [4 /*yield*/, Promise.all(ServiceContainerRegistry_1.ServiceContainerRegistry.getAll().map(function (registeredServiceContainer) {
            // A null feature key tells the connector to drop every feature for this user.
            return new StorageService_1.StorageService(registeredServiceContainer).removeDataInStorage(null, userId);
          }))];
        case 1:
          // The same user can have decisions cached on each client initialized in this process.
          _a.sent();
          return [2 /*return*/];
      }
    });
  });
}
/**
 * When consent is denied, logs, optionally wipes stored decisions, and signals that the user API should not run.
 * Wipe runs on every denied call when context.id is set (connectors should treat remove as idempotent).
 *
 * @param context - User context object from a public API call.
 * @param apiName - Name of the API that would be skipped.
 * @param serviceContainer - Container used for logging.
 * @returns {boolean} True when the caller should no-op for this user.
 */
function shouldSkipUserApiDueToConsent(context, apiName, serviceContainer) {
  // Consented users, and calls with no context, continue into the API.
  if (!isConsentDenied(context)) {
    return false;
  }
  serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.USER_CONSENT_DENIED, {
    apiName: apiName
  }));
  // Without an id there is no storage row to delete, but the API is still skipped.
  var storageUserId = context ? resolveStorageUserIdFromContext(context) : null;
  if (storageUserId) {
    // Storage cleanup must not delay the no-op response. Failures are only logged.
    void removeStoredDecisionsForUserAcrossAllClients(storageUserId).catch(function (error) {
      serviceContainer.getLogManager().errorLog('ERROR_REMOVING_STORED_DATA_IN_STORAGE', {
        err: (0, FunctionUtil_1.getFormattedErrorMessage)(error)
      }, {
        an: ApiEnum_1.ApiEnum.SET_HAS_CONSENTED
      }, false);
    });
  }
  return true;
}

/***/ }),

/***/ "./dist/server-unpacked/utils/DataTypeUtil.js":
/*!****************************************************!*\
  !*** ./dist/server-unpacked/utils/DataTypeUtil.js ***!
  \****************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.isObject = isObject;
exports.isEmptyObject = isEmptyObject;
exports.isArray = isArray;
exports.isNull = isNull;
exports.isUndefined = isUndefined;
exports.isNumber = isNumber;
exports.isNaN = isNaN;
exports.isString = isString;
exports.isBoolean = isBoolean;
exports.isFunction = isFunction;
exports.isPromise = isPromise;
exports.getType = getType;
/**
 * Checks if a value is an object excluding arrays, functions, regexes, promises, and dates.
 * @param val The value to check.
 * @returns True if the value is an object, false otherwise.
 */
function isObject(val) {
  // Using Object.prototype.toString to get a precise string representation of the value type
  return Object.prototype.toString.call(val) === '[object Object]';
}
/**
 * Checks if a value is an empty object.
 * @param val The value to check.
 * @returns True if the value is an empty object, false otherwise.
 */
function isEmptyObject(val) {
  return isObject(val) && Object.keys(val).length === 0;
}
/**
 * Checks if a value is an array.
 * @param val The value to check.
 * @returns True if the value is an array, false otherwise.
 */
function isArray(val) {
  return Object.prototype.toString.call(val) === '[object Array]';
}
/**
 * Checks if a value is null.
 * @param val The value to check.
 * @returns True if the value is null, false otherwise.
 */
function isNull(val) {
  return Object.prototype.toString.call(val) === '[object Null]';
}
/**
 * Checks if a value is undefined.
 * @param val The value to check.
 * @returns True if the value is undefined, false otherwise.
 */
function isUndefined(val) {
  return Object.prototype.toString.call(val) === '[object Undefined]';
}
/**
 * Checks if a value is a number, including NaN.
 * @param val The value to check.
 * @returns True if the value is a number, false otherwise.
 */
function isNumber(val) {
  // Note: NaN is also a number
  return Object.prototype.toString.call(val) === '[object Number]';
}
/**
 * Checks if a value is NaN.
 * @param val The value to check.
 * @returns True if the value is NaN, false otherwise.
 */
function isNaN(val) {
  return isNumber(val) && Number.isNaN(val);
}
/**
 * Checks if a value is a string.
 * @param val The value to check.
 * @returns True if the value is a string, false otherwise.
 */
function isString(val) {
  return Object.prototype.toString.call(val) === '[object String]';
}
/**
 * Checks if a value is a boolean.
 * @param val The value to check.
 * @returns True if the value is a boolean, false otherwise.
 */
function isBoolean(val) {
  return Object.prototype.toString.call(val) === '[object Boolean]';
}
/**
 * Checks if a value is a function.
 * @param val The value to check.
 * @returns True if the value is a function, false otherwise.
 */
function isFunction(val) {
  return Object.prototype.toString.call(val) === '[object Function]';
}
/**
 * Checks if a value is a Promise.
 * @param val The value to check.
 * @returns True if the value is a Promise, false otherwise.
 */
function isPromise(val) {
  return Object.prototype.toString.call(val) === '[object Promise]';
}
/**
 * Determines the type of the given value using various type-checking utility functions.
 * @param val The value to determine the type of.
 * @returns A string representing the type of the value.
 */
function getType(val) {
  // Check if the value is an Object (excluding arrays, functions, etc.)
  return isObject(val) ? 'Object' :
  // Check if the value is an Array
  isArray(val) ? 'Array' :
  // Check if the value is null
  isNull(val) ? 'Null' :
  // Check if the value is undefined
  isUndefined(val) ? 'Undefined' :
  // Check if the value is NaN (Not a Number)
  isNumber(val) ? 'Number' :
  // Check if the value is a String
  isString(val) ? 'String' :
  // Check if the value is a Boolean
  isBoolean(val) ? 'Boolean' :
  // Check if the value is a Function
  isFunction(val) ? 'Function' :
  // Check if the value is a Promise
  isPromise(val) ? 'Promise' :
  // If none of the above, return 'Unknown Type'
  'Unknown Type';
}

/***/ }),

/***/ "./dist/server-unpacked/utils/DebuggerServiceUtil.js":
/*!***********************************************************!*\
  !*** ./dist/server-unpacked/utils/DebuggerServiceUtil.js ***!
  \***********************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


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
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.extractDecisionKeys = extractDecisionKeys;
exports.sendDebugEventToWingify = sendDebugEventToWingify;
var NetworkUtil_1 = __webpack_require__(/*! ./NetworkUtil */ "./dist/server-unpacked/utils/NetworkUtil.js");
var EventEnum_1 = __webpack_require__(/*! ../enums/EventEnum */ "./dist/server-unpacked/enums/EventEnum.js");
var GetFlagsBatchContext_1 = __webpack_require__(/*! ../services/GetFlagsBatchContext */ "./dist/server-unpacked/services/GetFlagsBatchContext.js");
var InternalEventsRuntimeUtil_1 = __webpack_require__(/*! ./InternalEventsRuntimeUtil */ "./dist/server-unpacked/utils/InternalEventsRuntimeUtil.js");
var EventDispatchPolicyUtil_1 = __webpack_require__(/*! ./EventDispatchPolicyUtil */ "./dist/server-unpacked/utils/EventDispatchPolicyUtil.js");
/**
 * Utility functions for handling debugger service operations including
 * filtering sensitive properties and extracting decision keys.
 */
/**
 * Extracts only the required fields from a decision object.
 * @param decisionObj - The decision object to extract fields from
 * @returns An object containing only rolloutKey and experimentKey if they exist
 */
function extractDecisionKeys(decisionObj) {
  if (decisionObj === void 0) {
    decisionObj = {};
  }
  var extractedKeys = {};
  // Extract rolloutKey if present
  if (decisionObj.rolloutId) {
    extractedKeys['rId'] = decisionObj.rolloutId;
  }
  // Extract rolloutVariationId if present
  if (decisionObj.rolloutVariationId) {
    extractedKeys['rvId'] = decisionObj.rolloutVariationId;
  }
  // Extract experimentKey if present
  if (decisionObj.experimentId) {
    extractedKeys['eId'] = decisionObj.experimentId;
  }
  // Extract experimentVariationId if present
  if (decisionObj.experimentVariationId) {
    extractedKeys['evId'] = decisionObj.experimentVariationId;
  }
  return extractedKeys;
}
/**
 * Sends a debug event to Wingify after applying sampled-event sampling rules.
 * @param serviceContainer - The SDK service container.
 * @param eventProps - The properties for the debug event.
 * @returns A promise that resolves when the event is sent or skipped.
 */
function sendDebugEventToWingify(serviceContainer_1) {
  return __awaiter(this, arguments, void 0, function (serviceContainer, eventProps) {
    var messageTemplateKey, isSampledDebugEvent, settings, properties, payload;
    var _a, _b;
    if (eventProps === void 0) {
      eventProps = {};
    }
    return __generator(this, function (_c) {
      switch (_c.label) {
        case 0:
          if (!((_a = serviceContainer.getSettingsService()) === null || _a === void 0 ? void 0 : _a.sdkKey)) {
            return [2 /*return*/];
          }
          // getFlags(shouldSendTrackingCalls: false) and panic mode drop debugger events.
          if (serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated() || serviceContainer.getSuppressTrackingCalls() || ((_b = (0, GetFlagsBatchContext_1.getCurrentGetFlagsBatchContext)()) === null || _b === void 0 ? void 0 : _b.suppressTrackingCalls)) {
            return [2 /*return*/];
          }
          // fetchFlags / event dispatch policy can block debugger events without the legacy suppress flag.
          if (!(0, EventDispatchPolicyUtil_1.getActiveEventDispatchPolicy)(serviceContainer).shouldDispatchDebuggerEvents) {
            return [2 /*return*/];
          }
          messageTemplateKey = eventProps.msg_t;
          isSampledDebugEvent = messageTemplateKey ? (0, InternalEventsRuntimeUtil_1.isSampledDebugErrorTemplateKey)(messageTemplateKey) : false;
          settings = serviceContainer.getOriginalSettingsDocument();
          if (isSampledDebugEvent && !serviceContainer.getInternalEventsThrottleService().shouldSendSampledDebugEvent(settings)) {
            return [2 /*return*/];
          }
          properties = (0, NetworkUtil_1.getEventsBaseProperties)(serviceContainer.getSettingsService(), EventEnum_1.EventEnum.DEBUGGER_EVENT, null, null);
          payload = (0, NetworkUtil_1.getDebuggerEventPayload)(serviceContainer.getSettingsService(), eventProps);
          if (serviceContainer.getBatchEventsQueue()) {
            serviceContainer.getBatchEventsQueue().enqueue(payload);
            return [2 /*return*/];
          }
          // send the debug event to the server.
          return [4 /*yield*/, (0, NetworkUtil_1.sendEvent)(serviceContainer, properties, payload, EventEnum_1.EventEnum.DEBUGGER_EVENT).catch(function () {})];
        case 1:
          // send the debug event to the server.
          _c.sent();
          return [2 /*return*/];
      }
    });
  });
}

/***/ }),

/***/ "./dist/server-unpacked/utils/DecisionUtil.js":
/*!****************************************************!*\
  !*** ./dist/server-unpacked/utils/DecisionUtil.js ***!
  \****************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.evaluateTrafficAndGetVariation = exports.checkWhitelistingAndPreSeg = void 0;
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
var CampaignTypeEnum_1 = __webpack_require__(/*! ../enums/CampaignTypeEnum */ "./dist/server-unpacked/enums/CampaignTypeEnum.js");
var StatusEnum_1 = __webpack_require__(/*! ../enums/StatusEnum */ "./dist/server-unpacked/enums/StatusEnum.js");
var log_messages_1 = __webpack_require__(/*! ../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var VariationModel_1 = __webpack_require__(/*! ../models/campaign/VariationModel */ "./dist/server-unpacked/models/campaign/VariationModel.js");
var decision_maker_1 = __webpack_require__(/*! ../packages/decision-maker */ "./dist/server-unpacked/packages/decision-maker/index.js");
var CampaignDecisionService_1 = __webpack_require__(/*! ../services/CampaignDecisionService */ "./dist/server-unpacked/services/CampaignDecisionService.js");
var DataTypeUtil_1 = __webpack_require__(/*! ../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var constants_1 = __webpack_require__(/*! ../constants */ "./dist/server-unpacked/constants/index.js");
var CampaignUtil_1 = __webpack_require__(/*! ./CampaignUtil */ "./dist/server-unpacked/utils/CampaignUtil.js");
var LogMessageUtil_1 = __webpack_require__(/*! ./LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
var MegUtil_1 = __webpack_require__(/*! ./MegUtil */ "./dist/server-unpacked/utils/MegUtil.js");
var UuidUtil_1 = __webpack_require__(/*! ./UuidUtil */ "./dist/server-unpacked/utils/UuidUtil.js");
var StorageDecorator_1 = __webpack_require__(/*! ../decorators/StorageDecorator */ "./dist/server-unpacked/decorators/StorageDecorator.js");
var checkWhitelistingAndPreSeg = function (serviceContainer, feature, campaign, context, evaluatedFeatureMap, megGroupWinnerCampaigns, storageService, decision) {
  return __awaiter(void 0, void 0, void 0, function () {
    var vwoUserId, campaignId, _a, whitelistedVariation, groupId, groupWinnerCampaignId, storedData, isPreSegmentationPassed, winnerCampaign;
    return __generator(this, function (_b) {
      switch (_b.label) {
        case 0:
          vwoUserId = (0, UuidUtil_1.getUUID)(context.getId(), serviceContainer.getSettings().getAccountId());
          campaignId = campaign.getId();
          if (!_isForceWhitelistingEligible(campaign)) return [3 /*break*/, 5];
          // Rollout/Personalize force lists store UUID hashes; Testing keeps plain ids unless isUserListEnabled
          context.setVariationTargetingVariables(Object.assign({}, context.getVariationTargetingVariables(), {
            _wingifyUserId: _forceMatchUserId(campaign, context.getId(), vwoUserId)
          }));
          Object.assign(decision, {
            variationTargetingVariables: context.getVariationTargetingVariables()
          }); // for integration
          if (!campaign.getIsForcedVariationEnabled()) return [3 /*break*/, 4];
          _a = _isRolloutCampaign(campaign);
          if (!_a) return [3 /*break*/, 2];
          return [4 /*yield*/, _isUserOnRolloutForceOffList(campaign, context, serviceContainer)];
        case 1:
          _a = _b.sent();
          _b.label = 2;
        case 2:
          // Forced OUT (Rollout only): user must not get this rollout at all
          // check if the user is on the forced off list
          if (_a) {
            // Log that Forced OUT matched for this user
            serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.WHITELISTING_FORCED_OFF, {
              userId: context.getId(),
              ruleType: _forceRuleTypeLabel(campaign),
              campaignKey: _forceCampaignKey(campaign)
            }));
            return [2 /*return*/, [false, null]];
          }
          return [4 /*yield*/, _checkCampaignWhitelisting(campaign, context, serviceContainer)];
        case 3:
          whitelistedVariation = _b.sent();
          if (whitelistedVariation && Object.keys(whitelistedVariation).length > 0) {
            return [2 /*return*/, [true, whitelistedVariation]];
          }
          return [3 /*break*/, 5];
        case 4:
          serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.WHITELISTING_SKIP, {
            userId: context.getId(),
            ruleType: _forceRuleTypeLabel(campaign),
            campaignKey: _forceCampaignKey(campaign),
            variation: ''
          }));
          _b.label = 5;
        case 5:
          // userlist segment is also available for campaign pre segmentation
          context.setCustomVariables(Object.assign({}, context.getCustomVariables(), {
            _wingifyUserId: campaign.getIsUserListEnabled() ? vwoUserId : context.getId()
          }));
          Object.assign(decision, {
            customVariables: context.getCustomVariables()
          }); // for integeration
          groupId = (0, CampaignUtil_1.getGroupDetailsIfCampaignPartOfIt)(serviceContainer.getSettings(), campaign.getId(), campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE ? campaign.getVariations()[0].getId() : null).groupId;
          groupWinnerCampaignId = megGroupWinnerCampaigns === null || megGroupWinnerCampaigns === void 0 ? void 0 : megGroupWinnerCampaigns.get(groupId);
          if (!groupWinnerCampaignId) return [3 /*break*/, 6];
          if (campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.AB) {
            // check if the campaign is the winner of the group
            if (groupWinnerCampaignId === campaignId) {
              return [2 /*return*/, [true, null]];
            }
          } else if (campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE) {
            // check if the campaign is the winner of the group
            if (groupWinnerCampaignId === campaignId + '_' + campaign.getVariations()[0].getId()) {
              return [2 /*return*/, [true, null]];
            }
          }
          // as group is already evaluated, no need to check again, return false directly
          return [2 /*return*/, [false, null]];
        case 6:
          if (!groupId) return [3 /*break*/, 8];
          return [4 /*yield*/, new StorageDecorator_1.StorageDecorator().getFeatureFromStorage("".concat(constants_1.Constants.META_MEG_KEY).concat(groupId), context, storageService, serviceContainer)];
        case 7:
          storedData = _b.sent();
          if (storedData && storedData.experimentKey && storedData.experimentId) {
            serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.MEG_CAMPAIGN_FOUND_IN_STORAGE, {
              campaignKey: storedData.experimentKey,
              userId: context.getId()
            }));
            if (storedData.experimentId === campaignId) {
              // return the campaign if the called campaignId matches
              if (campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE) {
                if (storedData.experimentVariationId === campaign.getVariations()[0].getId()) {
                  // if personalise then check if the reqeusted variation is the winner
                  return [2 /*return*/, [true, null]];
                } else {
                  // if requested variation is not the winner then set the winner campaign in the map and return
                  megGroupWinnerCampaigns.set(groupId, storedData.experimentId + '_' + storedData.experimentVariationId);
                  return [2 /*return*/, [false, null]];
                }
              } else {
                return [2 /*return*/, [true, null]];
              }
            }
            if (storedData.experimentVariationId != -1) {
              megGroupWinnerCampaigns.set(groupId, storedData.experimentId + '_' + storedData.experimentVariationId);
            } else {
              megGroupWinnerCampaigns.set(groupId, storedData.experimentId);
            }
            return [2 /*return*/, [false, null]];
          }
          _b.label = 8;
        case 8:
          return [4 /*yield*/, new CampaignDecisionService_1.CampaignDecisionService().getPreSegmentationDecision(campaign, context, serviceContainer)];
        case 9:
          isPreSegmentationPassed = _b.sent();
          if (!(isPreSegmentationPassed && groupId)) return [3 /*break*/, 11];
          return [4 /*yield*/, (0, MegUtil_1.evaluateGroups)(serviceContainer, feature, groupId, evaluatedFeatureMap, context, storageService)];
        case 10:
          winnerCampaign = _b.sent();
          if (winnerCampaign && winnerCampaign.id === campaignId) {
            if (winnerCampaign.type === CampaignTypeEnum_1.CampaignTypeEnum.AB) {
              return [2 /*return*/, [true, null]];
            } else {
              // if personalise then check if the reqeusted variation is the winner
              if (winnerCampaign.variations[0].id === campaign.getVariations()[0].getId()) {
                return [2 /*return*/, [true, null]];
              } else {
                megGroupWinnerCampaigns.set(groupId, winnerCampaign.id + '_' + winnerCampaign.variations[0].id);
                return [2 /*return*/, [false, null]];
              }
            }
          } else if (winnerCampaign) {
            if (winnerCampaign.type === CampaignTypeEnum_1.CampaignTypeEnum.AB) {
              megGroupWinnerCampaigns.set(groupId, winnerCampaign.id);
            } else {
              megGroupWinnerCampaigns.set(groupId, winnerCampaign.id + '_' + winnerCampaign.variations[0].id);
            }
            return [2 /*return*/, [false, null]];
          }
          megGroupWinnerCampaigns.set(groupId, -1);
          return [2 /*return*/, [false, null]];
        case 11:
          return [2 /*return*/, [isPreSegmentationPassed, null]];
      }
    });
  });
};
exports.checkWhitelistingAndPreSeg = checkWhitelistingAndPreSeg;
var evaluateTrafficAndGetVariation = function (serviceContainer, campaign, context) {
  var variation = new CampaignDecisionService_1.CampaignDecisionService().getVariationAlloted(context, serviceContainer.getSettings().getAccountId(), campaign, serviceContainer);
  var userId = context.getId();
  var bucketingSeed = context.getBucketingSeed();
  var bucketingId = bucketingSeed || userId;
  if (!variation) {
    serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.USER_CAMPAIGN_BUCKET_INFO, {
      campaignKey: campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.AB ? campaign.getKey() : campaign.getName() + '_' + campaign.getRuleKey(),
      userId: bucketingId !== userId ? "".concat(userId, " (Seed: ").concat(bucketingId, ")") : userId,
      status: 'did not get any variation'
    }));
    return null;
  }
  serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.USER_CAMPAIGN_BUCKET_INFO, {
    campaignKey: campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.AB ? campaign.getKey() : campaign.getName() + '_' + campaign.getRuleKey(),
    userId: bucketingId !== userId ? "".concat(userId, " (Seed: ").concat(bucketingId, ")") : userId,
    status: "got variation:".concat(variation.getKey())
  }));
  return variation;
};
exports.evaluateTrafficAndGetVariation = evaluateTrafficAndGetVariation;
/******************
 * PRIVATE METHODS
 ******************/
/**
 * Check for whitelisting and log the result.
 * @param campaign Campaign object
 * @param context User context
 * @param serviceContainer Service container
 * @returns Whitelisted variation map or undefined if not whitelisted
 */
var _checkCampaignWhitelisting = function (campaign, context, serviceContainer) {
  return __awaiter(void 0, void 0, void 0, function () {
    var whitelistingResult, status, variationName, variationString;
    return __generator(this, function (_a) {
      switch (_a.label) {
        case 0:
          return [4 /*yield*/, _evaluateWhitelisting(campaign, context, serviceContainer)];
        case 1:
          whitelistingResult = _a.sent();
          status = whitelistingResult ? StatusEnum_1.StatusEnum.PASSED : StatusEnum_1.StatusEnum.FAILED;
          variationName = whitelistingResult ? whitelistingResult.variation.getKey() : '';
          variationString = variationName ? "for variation: ".concat(variationName) : '';
          serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.WHITELISTING_STATUS, {
            userId: context.getId(),
            ruleType: _forceRuleTypeLabel(campaign),
            campaignKey: _forceCampaignKey(campaign),
            status: status,
            variationString: variationString
          }));
          return [2 /*return*/, whitelistingResult];
      }
    });
  });
};
/**
 * Deep copy for bucketing among multiple matches without mutating campaign variation weights/ranges.
 * JSON + modelFromDictionary restores VariationModel methods (getWeight, setStartRange, …).
 */
var _cloneVariationModelForWhitelisting = function (variation) {
  return new VariationModel_1.VariationModel().modelFromDictionary(JSON.parse(JSON.stringify(variation)));
};
/**
 * Evaluate whitelisting for a campaign.
 * Rollout / Personalize use variations[0].whitelistedSegments; Testing uses variation segments.
 * @param campaign Campaign object
 * @param context User context
 * @param serviceContainer Service container
 * @returns Whitelisted variation map or undefined if not whitelisted
 */
var _evaluateWhitelisting = function (campaign, context, serviceContainer) {
  return __awaiter(void 0, void 0, void 0, function () {
    var variations, results, matched, targetedVariations, i, currentAllocation, stepFactor, whitelistedVariation;
    return __generator(this, function (_a) {
      switch (_a.label) {
        case 0:
          // Rollout / Personalize: force list lives on variations[0].whitelistedSegments
          if (campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT || campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE) {
            return [2 /*return*/, _evaluateVariationWhitelistedSegments(campaign, context, serviceContainer)];
          }
          variations = campaign.getVariations();
          return [4 /*yield*/, Promise.all(variations.map(function (variation) {
            return __awaiter(void 0, void 0, void 0, function () {
              var evaluationResult;
              return __generator(this, function (_a) {
                switch (_a.label) {
                  case 0:
                    if ((0, DataTypeUtil_1.isObject)(variation.getSegments()) && !Object.keys(variation.getSegments()).length) {
                      serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.WHITELISTING_SKIP, {
                        userId: context.getId(),
                        ruleType: _forceRuleTypeLabel(campaign),
                        campaignKey: _forceCampaignKey(campaign),
                        variation: variation.getKey() ? "for variation: ".concat(variation.getKey()) : ''
                      }));
                      return [2 /*return*/, {
                        matched: false,
                        variation: variation
                      }];
                    }
                    if (!(0, DataTypeUtil_1.isObject)(variation.getSegments())) {
                      return [2 /*return*/, {
                        matched: false,
                        variation: variation
                      }];
                    }
                    return [4 /*yield*/, serviceContainer.getSegmentationManager().validateSegmentation(variation.getSegments(), context.getVariationTargetingVariables())];
                  case 1:
                    evaluationResult = _a.sent();
                    return [2 /*return*/, {
                      matched: evaluationResult,
                      variation: variation
                    }];
                }
              });
            });
          }))];
        case 1:
          results = _a.sent();
          matched = results.filter(function (r) {
            return r.matched;
          }).map(function (r) {
            return r.variation;
          });
          if (matched.length === 0) {
            return [2 /*return*/];
          }
          if (matched.length === 1) {
            // return the variation if only one variation is matched
            return [2 /*return*/, _whitelistingResultMap(matched[0])];
          }
          targetedVariations = matched.map(function (v) {
            return _cloneVariationModelForWhitelisting(v);
          });
          (0, CampaignUtil_1.scaleVariationWeights)(targetedVariations);
          for (i = 0, currentAllocation = 0, stepFactor = 0; i < targetedVariations.length; i++) {
            stepFactor = (0, CampaignUtil_1.assignRangeValues)(targetedVariations[i], currentAllocation);
            currentAllocation += stepFactor;
          }
          whitelistedVariation = new CampaignDecisionService_1.CampaignDecisionService().getVariation(targetedVariations, new decision_maker_1.DecisionMaker().calculateBucketValue((0, CampaignUtil_1.getBucketingSeed)(context.getBucketingSeed() || context.getId(), campaign, null)));
          return [2 /*return*/, _whitelistingResultMap(whitelistedVariation)];
      }
    });
  });
};
/**
 * Log label for force/whitelist messages (parity with Testing "experiment").
 * @param campaign Campaign being evaluated
 * @returns Rule type label used in WHITELISTING_* messages
 */
var _forceRuleTypeLabel = function (campaign) {
  if (campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT) {
    return 'rollout';
  }
  if (campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE) {
    return 'personalize';
  }
  return 'experiment';
};
/**
 * Campaign key used in force/whitelist log messages.
 * @param campaign Campaign being evaluated
 * @returns Campaign key string for logs
 */
var _forceCampaignKey = function (campaign) {
  // Testing: variation-level segments
  if (campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.AB) {
    return campaign.getKey();
  }
  var campaignName = campaign.getName() || '';
  var ruleKey = campaign.getRuleKey() || '';
  if (campaignName && ruleKey) {
    return "".concat(campaignName, "_").concat(ruleKey);
  }
  // return the campaign key if it is available
  if (campaign.getKey()) {
    return campaign.getKey();
  }
  // return the rule key or campaign name if it is available
  return ruleKey || campaignName;
};
/**
 * Whether this campaign is a Rollout rule.
 * @param campaign Campaign being evaluated
 * @returns True for FLAG_ROLLOUT
 */
var _isRolloutCampaign = function (campaign) {
  return campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT;
};
/**
 * Whether this campaign type supports force/whitelisting evaluation.
 * @param campaign Campaign being evaluated
 * @returns True if AB, Rollout, or Personalize
 */
var _isForceWhitelistingEligible = function (campaign) {
  var type = campaign.getType();
  return type === CampaignTypeEnum_1.CampaignTypeEnum.AB || type === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT || type === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE;
};
/**
 * User id compared against force lists in variation targeting variables.
 * Rollout / Personalize always use the hashed UUID (settings store hashed ids).
 * Testing (AB) uses the hashed id only when isUserListEnabled; otherwise the raw user id.
 * @param campaign Campaign being evaluated
 * @param userId Raw user id from context
 * @param hashedUserId Precomputed getUUID hash
 * @returns Id to put into _wingifyUserId
 */
var _forceMatchUserId = function (campaign, userId, hashedUserId) {
  var type = campaign.getType();
  // return the hashed user id if the campaign is a rollout or personalize
  if (type === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT || type === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE) {
    return hashedUserId;
  }
  return campaign.getIsUserListEnabled() ? hashedUserId : userId;
};
/**
 * Rollout-only: true when the user is on the Forced OUT list in whitelistedSegments.
 * Personalize has Forced IN only (no not / Forced OUT list).
 * BE encodes Forced OUT as a not operand around a comma-separated user hash list.
 * @param campaign Rollout campaign
 * @param context User context (must already have _wingifyUserId set)
 * @param serviceContainer Service container
 * @returns True if this user must be hard-excluded from the rollout rule
 */
var _isUserOnRolloutForceOffList = function (campaign, context, serviceContainer) {
  return __awaiter(void 0, void 0, void 0, function () {
    var variations, rolloutForceSegments, rolloutForceOffOperands, targetingVariables, _i, rolloutForceOffOperands_1, rolloutForceOffOperand, matched;
    return __generator(this, function (_a) {
      switch (_a.label) {
        case 0:
          if (!_isRolloutCampaign(campaign)) {
            return [2 /*return*/, false];
          }
          variations = campaign.getVariations();
          if (!variations || variations.length === 0) {
            return [2 /*return*/, false];
          }
          rolloutForceSegments = variations[0].getWhitelistedSegments();
          if (!(0, DataTypeUtil_1.isObject)(rolloutForceSegments) || !Object.keys(rolloutForceSegments).length) {
            return [2 /*return*/, false];
          }
          rolloutForceOffOperands = [];
          _collectRolloutForceOffNotOperands(rolloutForceSegments, rolloutForceOffOperands);
          if (rolloutForceOffOperands.length === 0) {
            return [2 /*return*/, false];
          }
          targetingVariables = context.getVariationTargetingVariables();
          _i = 0, rolloutForceOffOperands_1 = rolloutForceOffOperands;
          _a.label = 1;
        case 1:
          if (!(_i < rolloutForceOffOperands_1.length)) return [3 /*break*/, 4];
          rolloutForceOffOperand = rolloutForceOffOperands_1[_i];
          if (!(0, DataTypeUtil_1.isObject)(rolloutForceOffOperand)) {
            return [3 /*break*/, 3];
          }
          return [4 /*yield*/, serviceContainer.getSegmentationManager().validateSegmentation(rolloutForceOffOperand, targetingVariables)];
        case 2:
          matched = _a.sent();
          if (matched) {
            return [2 /*return*/, true];
          }
          _a.label = 3;
        case 3:
          _i++;
          return [3 /*break*/, 1];
        case 4:
          return [2 /*return*/, false];
      }
    });
  });
};
/**
 * Collects every value under a "not" key in Rollout force-list DSL (Forced OUT lists only).
 * @param node Current DSL node (object / array / other)
 * @param results Accumulator for "not" operand values
 */
var _collectRolloutForceOffNotOperands = function (node, results) {
  if ((0, DataTypeUtil_1.isObject)(node)) {
    for (var _i = 0, _a = Object.entries(node); _i < _a.length; _i++) {
      var _b = _a[_i],
        key = _b[0],
        value = _b[1];
      // Found a Forced OUT list — keep its inner operand
      if (key === 'not') {
        results.push(value);
      }
      // Keep searching nested maps/lists for more "not" blocks
      _collectRolloutForceOffNotOperands(value, results);
    }
  } else if (Array.isArray(node)) {
    for (var _c = 0, node_1 = node; _c < node_1.length; _c++) {
      var item = node_1[_c];
      _collectRolloutForceOffNotOperands(item, results);
    }
  }
};
/**
 * Drop Forced OUT ("not") nodes so a force-off-only list is not treated as Force On.
 * Returns undefined when nothing but Forced OUT remains.
 * @param node Current DSL node
 * @returns DSL with "not" nodes removed, or undefined when empty
 */
var _forceOnSegmentsOnly = function (node) {
  if (Array.isArray(node)) {
    var kept = node.map(function (item) {
      return _forceOnSegmentsOnly(item);
    }).filter(function (item) {
      return item !== undefined;
    });
    return kept.length > 0 ? kept : undefined;
  }
  if (!(0, DataTypeUtil_1.isObject)(node)) {
    return node;
  }
  var result = {};
  for (var _i = 0, _a = Object.entries(node); _i < _a.length; _i++) {
    var _b = _a[_i],
      key = _b[0],
      value = _b[1];
    if (key === 'not') {
      continue;
    }
    var stripped = _forceOnSegmentsOnly(value);
    if (stripped !== undefined) {
      result[key] = stripped;
    }
  }
  return Object.keys(result).length > 0 ? result : undefined;
};
/**
 * Force On for Rollout / Personalize using VariationModel.getWhitelistedSegments().
 * Rollout may also include Force Off (not); that is handled upstream as hard-exclude.
 * A list that contains only Force Off must not count as a whitelist pass.
 * Personalize supports Force On only; any "not" there is ignored rather than inverted.
 * @param campaign Campaign object
 * @param context User context
 * @param serviceContainer Service container
 * @returns Whitelisted variation map or undefined if not forced on
 */
var _evaluateVariationWhitelistedSegments = function (campaign, context, serviceContainer) {
  return __awaiter(void 0, void 0, void 0, function () {
    var variations, variation, whitelistSegments, forceOnSegments, segmentationResult;
    return __generator(this, function (_a) {
      switch (_a.label) {
        case 0:
          variations = campaign.getVariations();
          if (!variations || variations.length === 0) {
            return [2 /*return*/];
          }
          variation = variations[0];
          whitelistSegments = variation.getWhitelistedSegments();
          // return if the variation does not have any whitelisted segments
          if (!(0, DataTypeUtil_1.isObject)(whitelistSegments) || !Object.keys(whitelistSegments).length) {
            serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.WHITELISTING_SKIP, {
              userId: context.getId(),
              ruleType: _forceRuleTypeLabel(campaign),
              campaignKey: _forceCampaignKey(campaign),
              variation: ''
            }));
            return [2 /*return*/];
          }
          forceOnSegments = _forceOnSegmentsOnly(whitelistSegments);
          if (!(0, DataTypeUtil_1.isObject)(forceOnSegments) || !Object.keys(forceOnSegments).length) {
            return [2 /*return*/];
          }
          return [4 /*yield*/, serviceContainer.getSegmentationManager().validateSegmentation(forceOnSegments, context.getVariationTargetingVariables())];
        case 1:
          segmentationResult = _a.sent();
          if (!segmentationResult) {
            return [2 /*return*/];
          }
          // Force On hit → return a clone of this variation
          return [2 /*return*/, _whitelistingResultMap(_cloneVariationModelForWhitelisting(variation))];
      }
    });
  });
};
/**
 * Build the standard whitelisting result map from a variation.
 * @param whitelistedVariation Variation to wrap, or null/undefined
 * @returns Map with variation / variationName / variationId, or undefined
 */
var _whitelistingResultMap = function (whitelistedVariation) {
  // return if the variation is not found
  if (!whitelistedVariation) {
    return;
  }
  // return the variation, variation name, and variation id if it is found
  return {
    variation: whitelistedVariation,
    variationName: whitelistedVariation.getKey(),
    variationId: whitelistedVariation.getId()
  };
};

/***/ }),

/***/ "./dist/server-unpacked/utils/DeferredImpressionCollector.js":
/*!*******************************************************************!*\
  !*** ./dist/server-unpacked/utils/DeferredImpressionCollector.js ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.runWithDeferredImpressionScope = runWithDeferredImpressionScope;
exports.collectDeferredImpression = collectDeferredImpression;
exports.takeDeferredImpressions = takeDeferredImpressions;
exports.hasDeferredImpressionScope = hasDeferredImpressionScope;
var DataTypeUtil_1 = __webpack_require__(/*! ./DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var deferredImpressionAsyncLocalStorage = null;
var fallbackScopeStack = [];
/**
 * Initializes AsyncLocalStorage on Node so parallel flag evaluations keep separate scopes.
 *
 * @returns {typeof deferredImpressionAsyncLocalStorage} AsyncLocalStorage wrapper when running on Node, otherwise null.
 */
function initDeferredImpressionAsyncLocalStorage() {
  var _a;
  // Browser bundles have no Node process. typeof is required because reading an undeclared process throws.
  if (typeof process === 'undefined' || !((_a = process.versions) === null || _a === void 0 ? void 0 : _a.node)) {
    return null;
  }
  try {
    // Load async_hooks only on Node so the browser bundle does not depend on it.
    var AsyncLocalStorage = eval('require')('async_hooks').AsyncLocalStorage;
    var asyncLocalStorage_1 = new AsyncLocalStorage();
    return {
      run: function (scope, callback) {
        return asyncLocalStorage_1.run(scope, callback);
      },
      getStore: function () {
        return asyncLocalStorage_1.getStore();
      }
    };
  } catch (_b) {
    // Runtimes without async_hooks keep using the fallback stack.
    return null;
  }
}
deferredImpressionAsyncLocalStorage = initDeferredImpressionAsyncLocalStorage();
/**
 * Returns the deferred-impression scope of the current evaluation.
 *
 * @returns {DeferredImpressionScope | undefined} Active scope from AsyncLocalStorage, or the top of the fallback stack.
 */
function getActiveDeferredImpressionScope() {
  var _a;
  // Prefer the Node scope. The stack is only used when AsyncLocalStorage is unavailable.
  return (_a = deferredImpressionAsyncLocalStorage === null || deferredImpressionAsyncLocalStorage === void 0 ? void 0 : deferredImpressionAsyncLocalStorage.getStore()) !== null && _a !== void 0 ? _a : fallbackScopeStack[fallbackScopeStack.length - 1];
}
/**
 * Checks whether a value is a promise or thenable.
 *
 * @param value - Value to check.
 * @returns {boolean} True when the value has a callable `then`.
 */
function isPromiseLike(value) {
  // Thenables must keep the scope alive until they settle. Plain return values do not.
  return !!value && (0, DataTypeUtil_1.isFunction)(value.then);
}
/**
 * Runs flag evaluation inside a deferred-impression collection scope.
 * Supports async callbacks (scope stays active until the promise settles).
 *
 * @param featureKey - Feature key being evaluated.
 * @param flagEvaluationCallback - Evaluation callback to run inside the scope.
 * @returns {T} The callback result.
 */
function runWithDeferredImpressionScope(featureKey, flagEvaluationCallback) {
  // Each evaluation gets its own bucket so parallel flags cannot mix payloads.
  var scope = {
    payloads: [],
    featureKey: featureKey
  };
  // On Node the scope follows the async call stack, including across awaits.
  if (deferredImpressionAsyncLocalStorage) {
    return deferredImpressionAsyncLocalStorage.run(scope, flagEvaluationCallback);
  }
  // Browser has no AsyncLocalStorage, so a stack stands in for the current evaluation.
  fallbackScopeStack.push(scope);
  try {
    var callbackResult = flagEvaluationCallback();
    // Leave the scope in place until the promise settles, or an await would lose it.
    if (isPromiseLike(callbackResult)) {
      return Promise.resolve(callbackResult).finally(function () {
        // Pop only this scope, so a nested evaluation that is still on top stays put.
        if (fallbackScopeStack[fallbackScopeStack.length - 1] === scope) {
          fallbackScopeStack.pop();
        }
      });
    }
    fallbackScopeStack.pop();
    return callbackResult;
  } catch (error) {
    // A sync throw must not leave a stale scope for the next evaluation.
    fallbackScopeStack.pop();
    throw error;
  }
}
/**
 * Collects a variationShown payload when impressions are deferred (fetchFlags).
 *
 * @param payload - Impression payload to hold in the active scope.
 * @returns {void}
 */
function collectDeferredImpression(payload) {
  // Empty payloads are ignored so exposeResult does not try to send them later.
  if (!payload) {
    return;
  }
  var scope = getActiveDeferredImpressionScope();
  // Outside a deferred evaluation there is nowhere to hold the payload.
  if (scope) {
    scope.payloads.push(payload);
  }
}
/**
 * Returns (and clears) payloads collected in the active evaluation scope.
 *
 * @returns {any[]} Collected payloads, or an empty array when no scope is active.
 */
function takeDeferredImpressions() {
  var scope = getActiveDeferredImpressionScope();
  // No active evaluation means nothing was collected for exposeResult.
  if (!scope) {
    return [];
  }
  // Copy first so the caller still has the payloads after the scope is cleared.
  var payloads = scope.payloads.slice();
  // Clear in place so a second read in the same evaluation cannot duplicate them.
  scope.payloads.length = 0;
  return payloads;
}
/**
 * Returns whether an active deferred-impression scope exists.
 *
 * @returns {boolean} True when called during a flag evaluation.
 */
function hasDeferredImpressionScope() {
  return !!getActiveDeferredImpressionScope();
}

/***/ }),

/***/ "./dist/server-unpacked/utils/EventDispatchPolicyUtil.js":
/*!***************************************************************!*\
  !*** ./dist/server-unpacked/utils/EventDispatchPolicyUtil.js ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.DEFAULT_EVENT_DISPATCH_POLICY = void 0;
exports.createEventDispatchPolicy = createEventDispatchPolicy;
exports.getActiveEventDispatchPolicy = getActiveEventDispatchPolicy;
exports.canDispatchEvent = canDispatchEvent;
var EventEnum_1 = __webpack_require__(/*! ../enums/EventEnum */ "./dist/server-unpacked/enums/EventEnum.js");
var GetFlagsBatchContext_1 = __webpack_require__(/*! ../services/GetFlagsBatchContext */ "./dist/server-unpacked/services/GetFlagsBatchContext.js");
/** Default policy for getFlag/getFlags: all events enabled. */
exports.DEFAULT_EVENT_DISPATCH_POLICY = {
  shouldDispatchImpressions: true,
  shouldDispatchUsageEvents: true,
  shouldDispatchDebuggerEvents: true
};
/**
 * Builds an event dispatch policy from getFlags/fetchFlags network toggles.
 *
 * @param shouldSendTrackingCalls - When false, blocks impressions and debugger events.
 * @param shouldSendMAU - When false, blocks MAU usage events.
 * @returns {EventDispatchPolicy} Event dispatch policy for the current evaluation.
 */
function createEventDispatchPolicy(shouldSendTrackingCalls, shouldSendMAU) {
  // Impressions and debugger calls share the tracking toggle. MAU stays separate so fetchFlags can still send usage.
  return {
    shouldDispatchImpressions: shouldSendTrackingCalls,
    shouldDispatchUsageEvents: shouldSendMAU,
    shouldDispatchDebuggerEvents: shouldSendTrackingCalls
  };
}
/**
 * Resolves the active event dispatch policy for the current evaluation worker.
 * Batch ALS policy takes precedence; browser falls back to the service container.
 *
 * @param serviceContainer - Shared SDK service container.
 * @returns {EventDispatchPolicy} Active event dispatch policy.
 */
function getActiveEventDispatchPolicy(serviceContainer) {
  var _a;
  // Parallel workers keep their own policy so one batch cannot overwrite another.
  var batchEventDispatchPolicy = (_a = (0, GetFlagsBatchContext_1.getCurrentGetFlagsBatchContext)()) === null || _a === void 0 ? void 0 : _a.eventDispatchPolicy;
  if (batchEventDispatchPolicy) {
    return batchEventDispatchPolicy;
  }
  // Browser runs one getFlags call at a time, so the shared container holds the policy.
  return serviceContainer.getEventDispatchPolicy();
}
/**
 * Returns whether an event may be dispatched under the given policy.
 *
 * @param eventDispatchPolicy - Active event dispatch policy.
 * @param eventName - Event name from the payload, when present.
 * @returns {boolean} True when the event should be dispatched.
 */
function canDispatchEvent(eventDispatchPolicy, eventName) {
  // Usage tracking follows the MAU toggle, not the impression toggle.
  if (eventName === EventEnum_1.EventEnum.USER_EVALUATED) {
    return eventDispatchPolicy.shouldDispatchUsageEvents;
  }
  // Debugger events follow the same tracking toggle as impressions.
  if (eventName === EventEnum_1.EventEnum.DEBUGGER_EVENT) {
    return eventDispatchPolicy.shouldDispatchDebuggerEvents;
  }
  // variationShown, and any payload without a name, is treated as an impression.
  return eventDispatchPolicy.shouldDispatchImpressions;
}

/***/ }),

/***/ "./dist/server-unpacked/utils/FetchUtil.js":
/*!*************************************************!*\
  !*** ./dist/server-unpacked/utils/FetchUtil.js ***!
  \*************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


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
var __createBinding = this && this.__createBinding || (Object.create ? function (o, m, k, k2) {
  if (k2 === undefined) k2 = k;
  var desc = Object.getOwnPropertyDescriptor(m, k);
  if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
    desc = {
      enumerable: true,
      get: function () {
        return m[k];
      }
    };
  }
  Object.defineProperty(o, k2, desc);
} : function (o, m, k, k2) {
  if (k2 === undefined) k2 = k;
  o[k2] = m[k];
});
var __setModuleDefault = this && this.__setModuleDefault || (Object.create ? function (o, v) {
  Object.defineProperty(o, "default", {
    enumerable: true,
    value: v
  });
} : function (o, v) {
  o["default"] = v;
});
var __importStar = this && this.__importStar || function () {
  var ownKeys = function (o) {
    ownKeys = Object.getOwnPropertyNames || function (o) {
      var ar = [];
      for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
      return ar;
    };
    return ownKeys(o);
  };
  return function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
    __setModuleDefault(result, mod);
    return result;
  };
}();
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.sendGetCall = sendGetCall;
exports.sendPostCall = sendPostCall;
var HttpMethodEnum_1 = __webpack_require__(/*! ../enums/HttpMethodEnum */ "./dist/server-unpacked/enums/HttpMethodEnum.js");
var FunctionUtil_1 = __webpack_require__(/*! ./FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
var LogMessageUtil_1 = __webpack_require__(/*! ./LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
var log_messages_1 = __webpack_require__(/*! ../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var EventEnum_1 = __webpack_require__(/*! ../enums/EventEnum */ "./dist/server-unpacked/enums/EventEnum.js");
var ResponseModel_1 = __webpack_require__(/*! ../packages/network-layer/models/ResponseModel */ "./dist/server-unpacked/packages/network-layer/models/ResponseModel.js");
// Cache the fetch function to avoid re-importing on every request
var cachedFetch = null;
var fetchPromise = null;
/**
 * Gets the fetch function to use, checking for global fetch first, then falling back to node-fetch.
 * @returns The fetch function to use
 */
function getFetch(logManager) {
  return __awaiter(this, void 0, void 0, function () {
    var _this = this;
    return __generator(this, function (_a) {
      // Return cached fetch if available
      if (cachedFetch) {
        return [2 /*return*/, cachedFetch];
      }
      // If a fetch initialization is already in progress, wait for it
      if (fetchPromise) {
        return [2 /*return*/, fetchPromise];
      }
      // Initialize fetch
      fetchPromise = function () {
        return __awaiter(_this, void 0, void 0, function () {
          var nodeFetchModule, nodeFetch, fetchFn, error_1;
          return __generator(this, function (_a) {
            switch (_a.label) {
              case 0:
                // Check if fetch is available globally (Node.js 18+, browsers, etc.)
                if (typeof fetch !== 'undefined') {
                  logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.USING_API_WITH_PROCESS, {
                    api: 'Global fetch',
                    process: typeof process === 'undefined' ? 'undefined' : 'defined'
                  }));
                  cachedFetch = fetch;
                  return [2 /*return*/, fetch];
                }
                _a.label = 1;
              case 1:
                _a.trys.push([1, 3,, 4]);
                logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.USING_API_WITH_PROCESS, {
                  api: 'Node-fetch',
                  process: typeof process === 'undefined' ? 'undefined' : 'defined'
                }));
                nodeFetchModule = 'node-' + 'fetch';
                return [4 /*yield*/, Promise.resolve("".concat(nodeFetchModule)).then(function (s) {
                  return __importStar(__webpack_require__("./dist/server-unpacked/utils sync recursive")(s));
                })];
              case 2:
                nodeFetch = _a.sent();
                fetchFn = nodeFetch.default || nodeFetch;
                cachedFetch = fetchFn;
                return [2 /*return*/, fetchFn];
              case 3:
                error_1 = _a.sent();
                logManager.error((0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.ERROR_INITIALIZING_FETCH, {
                  error: (0, FunctionUtil_1.getFormattedErrorMessage)(error_1)
                }));
                return [3 /*break*/, 4];
              case 4:
                return [2 /*return*/];
            }
          });
        });
      }();
      return [2 /*return*/, fetchPromise];
    });
  });
}
function sendGetCall(request, logManager) {
  return sendRequest(HttpMethodEnum_1.HttpMethodEnum.GET, request, logManager);
}
function sendPostCall(request, logManager) {
  return sendRequest(HttpMethodEnum_1.HttpMethodEnum.POST, request, logManager);
}
/**
 * Sends a request to the server using the Fetch API.
 * @param method - The HTTP method to use for the request.
 * @param request - The request model.
 * @returns A Promise that resolves to the response data.
 */
function sendRequest(method, request, logManager) {
  return __awaiter(this, void 0, void 0, function () {
    var responseModel, networkOptions, url, retryCount, fetchFn_1, retryConfig_1, shouldRetry_1, maxRetries_1, executeRequest_1, handleError_1, err_1;
    return __generator(this, function (_a) {
      switch (_a.label) {
        case 0:
          responseModel = new ResponseModel_1.ResponseModel();
          networkOptions = request.getOptions();
          url = "".concat(networkOptions.scheme, "://").concat(networkOptions.hostname).concat(networkOptions.path);
          if (networkOptions.port) {
            url = "".concat(networkOptions.scheme, "://").concat(networkOptions.hostname, ":").concat(networkOptions.port).concat(networkOptions.path);
          }
          retryCount = 0;
          _a.label = 1;
        case 1:
          _a.trys.push([1, 3,, 4]);
          return [4 /*yield*/, getFetch(logManager)];
        case 2:
          fetchFn_1 = _a.sent();
          retryConfig_1 = request.getRetryConfig();
          shouldRetry_1 = retryConfig_1.shouldRetry;
          maxRetries_1 = retryConfig_1.maxRetries;
          if (method === HttpMethodEnum_1.HttpMethodEnum.POST) {
            networkOptions.body = JSON.stringify(networkOptions.body);
          }
          executeRequest_1 = function () {
            return new Promise(function (resolve, reject) {
              fetchFn_1(url, networkOptions).then(function (res) {
                // Some endpoints return empty strings as the response body; treat
                // as raw text and handle potential JSON parsing errors below
                return res.text().then(function (text) {
                  responseModel.setStatusCode(res.status);
                  if (retryCount > 0) {
                    responseModel.setTotalAttempts(retryCount);
                    responseModel.setError(request.getLastError());
                  }
                  try {
                    if (method === HttpMethodEnum_1.HttpMethodEnum.GET) {
                      responseModel.setData(JSON.parse(text));
                    } else {
                      responseModel.setData(text);
                    }
                  } catch (err) {
                    responseModel.setError((0, FunctionUtil_1.getFormattedErrorMessage)(err));
                    reject(responseModel);
                  }
                  if (res.status === 200) {
                    resolve(responseModel);
                  } else if (res.status === 400) {
                    responseModel.setError((0, FunctionUtil_1.getFormattedErrorMessage)(res.statusText));
                    responseModel.setTotalAttempts(retryCount);
                    reject(responseModel);
                  } else {
                    handleError_1("".concat(res.statusText, ", status: ").concat(res.status), resolve, reject);
                  }
                });
              }).catch(function (err) {
                var errorMessage = (0, FunctionUtil_1.getFormattedErrorMessage)(err);
                // incase of no internet connection, error will have cause property which is the error message
                if (err && err.cause) {
                  errorMessage = "".concat(errorMessage, " ").concat(err.cause);
                }
                handleError_1(errorMessage, resolve, reject);
              });
            });
          };
          handleError_1 = function (error, resolve, reject) {
            var endpoint = String(networkOptions.path || url).split('?')[0];
            if (shouldRetry_1 && retryCount < maxRetries_1) {
              var delay = retryConfig_1.initialDelay * Math.pow(retryConfig_1.backoffMultiplier, retryCount) * 1000; // Exponential backoff
              retryCount++;
              logManager.errorLog('ATTEMPTING_RETRY_FOR_FAILED_NETWORK_CALL', {
                endPoint: endpoint,
                err: (0, FunctionUtil_1.getFormattedErrorMessage)(error),
                delay: delay / 1000,
                attempt: retryCount,
                maxRetries: maxRetries_1
              }, {}, false);
              request.setLastError((0, FunctionUtil_1.getFormattedErrorMessage)(error));
              setTimeout(function () {
                executeRequest_1().then(resolve).catch(reject);
              }, delay);
            } else {
              if (!String(networkOptions.path).includes(EventEnum_1.EventEnum.DEBUGGER_EVENT)) {
                logManager.errorLog('NETWORK_CALL_FAILURE_AFTER_MAX_RETRIES', {
                  extraData: endpoint,
                  attempts: retryCount,
                  err: (0, FunctionUtil_1.getFormattedErrorMessage)(error)
                }, {}, false);
              }
              responseModel.setError((0, FunctionUtil_1.getFormattedErrorMessage)(error));
              responseModel.setTotalAttempts(retryCount);
              reject(responseModel);
            }
          };
          return [2 /*return*/, executeRequest_1()];
        case 3:
          err_1 = _a.sent();
          responseModel.setError((0, FunctionUtil_1.getFormattedErrorMessage)(err_1));
          responseModel.setTotalAttempts(retryCount);
          throw responseModel;
        case 4:
          return [2 /*return*/];
      }
    });
  });
}

/***/ }),

/***/ "./dist/server-unpacked/utils/FunctionUtil.js":
/*!****************************************************!*\
  !*** ./dist/server-unpacked/utils/FunctionUtil.js ***!
  \****************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __assign = this && this.__assign || function () {
  __assign = Object.assign || function (t) {
    for (var s, i = 1, n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
    }
    return t;
  };
  return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.cloneObject = cloneObject;
exports.getCurrentTime = getCurrentTime;
exports.getCurrentUnixTimestamp = getCurrentUnixTimestamp;
exports.getCurrentUnixTimestampInMillis = getCurrentUnixTimestampInMillis;
exports.getRandomNumber = getRandomNumber;
exports.getSpecificRulesBasedOnType = getSpecificRulesBasedOnType;
exports.getAllExperimentRules = getAllExperimentRules;
exports.getFeatureFromKey = getFeatureFromKey;
exports.doesEventBelongToAnyFeature = doesEventBelongToAnyFeature;
exports.doesEventBelongToAnyHoldout = doesEventBelongToAnyHoldout;
exports.addLinkedCampaignsToSettings = addLinkedCampaignsToSettings;
exports.getFormattedErrorMessage = getFormattedErrorMessage;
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
var CampaignTypeEnum_1 = __webpack_require__(/*! ../enums/CampaignTypeEnum */ "./dist/server-unpacked/enums/CampaignTypeEnum.js");
var CampaignModel_1 = __webpack_require__(/*! ../models/campaign/CampaignModel */ "./dist/server-unpacked/models/campaign/CampaignModel.js");
var DataTypeUtil_1 = __webpack_require__(/*! ./DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
/**
 * Clones an object deeply.
 * @param {dynamic} obj - The object to clone.
 * @returns {any} The cloned object.
 */
function cloneObject(obj) {
  if (!obj) {
    // Return the original object if it is null or undefined
    return obj;
  }
  // Use JSON stringify and parse method to perform a deep clone
  var clonedObj = JSON.parse(JSON.stringify(obj));
  return clonedObj;
}
/**
 * Gets the current time in ISO string format.
 * @returns {string} The current time in ISO string format.
 */
function getCurrentTime() {
  return new Date().toISOString();
}
/**
 * Gets the current Unix timestamp in seconds.
 * @returns {number} The current Unix timestamp.
 */
function getCurrentUnixTimestamp() {
  // Convert the current date to Unix timestamp in seconds
  return Math.ceil(+new Date() / 1000);
}
/**
 * Gets the current Unix timestamp in milliseconds.
 * @returns {number} The current Unix timestamp in milliseconds.
 */
function getCurrentUnixTimestampInMillis() {
  // Convert the current date to Unix timestamp in milliseconds
  return +new Date();
}
/**
 * Generates a random number between 0 and 1.
 * @returns {number} A random number.
 */
function getRandomNumber() {
  // Use Math.random to generate a random number
  return Math.random();
}
/**
 * Retrieves specific rules based on the type from a feature.
 * @param {FeatureModel} feature - The key of the feature.
 * @param {CampaignTypeEnum | null} type - The type of the rules to retrieve.
 * @returns {Array} An array of rules that match the type.
 */
function getSpecificRulesBasedOnType(feature, type) {
  if (type === void 0) {
    type = null;
  }
  // Return an empty array if no linked campaigns are found
  if (feature && !(feature === null || feature === void 0 ? void 0 : feature.getRulesLinkedCampaign())) {
    return [];
  }
  // Filter the rules by type if a type is specified and is a string
  if (feature && feature.getRulesLinkedCampaign() && type && (0, DataTypeUtil_1.isString)(type)) {
    return feature.getRulesLinkedCampaign().filter(function (rule) {
      var ruleModel = new CampaignModel_1.CampaignModel().modelFromDictionary(rule);
      return ruleModel.getType() === type;
    });
  }
  // Return all linked campaigns if no type is specified
  return feature.getRulesLinkedCampaign();
}
/**
 * Retrieves all AB and Personalize rules from a feature.
 * @param {any} settings - The settings containing features.
 * @param {string} featureKey - The key of the feature.
 * @returns {Array} An array of AB and Personalize rules.
 */
function getAllExperimentRules(feature) {
  // Retrieve the feature by its key
  // Filter the rules to include only AB and Personalize types
  return (feature === null || feature === void 0 ? void 0 : feature.getRulesLinkedCampaign().filter(function (rule) {
    return rule.getType() === CampaignTypeEnum_1.CampaignTypeEnum.AB || rule.getType() === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE;
  })) || [];
}
/**
 * Retrieves a feature by its key from the settings.
 * @param {any} settings - The settings containing features.
 * @param {string} featureKey - The key of the feature to find.
 * @returns {any} The feature if found, otherwise undefined.
 */
function getFeatureFromKey(settings, featureKey) {
  var _a;
  // Find the feature by its key
  return (_a = settings === null || settings === void 0 ? void 0 : settings.getFeatures()) === null || _a === void 0 ? void 0 : _a.find(function (feature) {
    return feature.getKey() === featureKey;
  });
}
/**
 * Checks if an event exists within any feature's metrics.
 * @param {string} eventName - The name of the event to check.
 * @param {any} settings - The settings containing features.
 * @returns {boolean} True if the event exists, otherwise false.
 */
function doesEventBelongToAnyFeature(eventName, settings) {
  // Use the `some` method to check if any feature contains the event in its metrics
  return settings.getFeatures().some(function (feature) {
    return feature.getMetrics().some(function (metric) {
      return metric.getIdentifier() === eventName;
    });
  });
}
/**
 * Checks if an event exists within any holdout's metrics.
 * @param {string} eventName - The name of the event to check.
 * @param {any} settings - The settings containing holdouts.
 * @returns {boolean} True if the event exists, otherwise false.
 */
function doesEventBelongToAnyHoldout(eventName, settings) {
  // Use the `some` method to check if any holdout contains the event in its metrics
  return settings.getHoldouts().some(function (holdout) {
    return holdout.getMetrics().some(function (metric) {
      return metric.getIdentifier() === eventName;
    });
  });
}
/**
 * Adds linked campaigns to each feature in the settings based on rules.
 * @param {any} settings - The settings file to modify.
 */
function addLinkedCampaignsToSettings(settings) {
  // Create maps for quick access to campaigns and variations
  var campaignMap = new Map(settings.getCampaigns().map(function (campaign) {
    return [campaign.getId(), campaign];
  }));
  // Loop over all features
  for (var _i = 0, _a = settings.getFeatures(); _i < _a.length; _i++) {
    var feature = _a[_i];
    var rulesLinkedCampaign = feature.getRules().map(function (rule) {
      var campaign = campaignMap.get(rule.getCampaignId());
      if (!campaign) return null;
      // Create a linked campaign object with the rule and campaign
      var linkedCampaign = __assign(__assign({
        key: campaign.getKey()
      }, campaign), {
        ruleKey: rule.getRuleKey()
      });
      // If a variationId is specified, find and add the variation
      if (rule.getVariationId()) {
        var variation = campaign.getVariations().find(function (v) {
          return v.getId() === rule.getVariationId();
        });
        if (variation) {
          linkedCampaign.variations = [variation];
        }
      }
      return linkedCampaign;
    }).filter(function (campaign) {
      return campaign !== null;
    }); // Filter out any null entries
    var rulesLinkedCampaignModel = rulesLinkedCampaign.map(function (campaign) {
      var campaignModel = new CampaignModel_1.CampaignModel();
      campaignModel.modelFromDictionary(campaign);
      return campaignModel;
    });
    // Assign the linked campaigns to the feature
    feature.setRulesLinkedCampaign(rulesLinkedCampaignModel);
  }
}
/**
 * Formats an error message.
 * @param {any} error - The error to format.
 * @returns {string} The formatted error message.
 */
function getFormattedErrorMessage(error) {
  var errorMessage = '';
  if (error instanceof Error) {
    errorMessage = error.message;
  } else if (typeof error === 'string') {
    errorMessage = error;
  } else if (error && typeof error === 'object') {
    errorMessage = JSON.stringify(error);
  }
  return errorMessage;
}

/***/ }),

/***/ "./dist/server-unpacked/utils/GatewayServiceUtil.js":
/*!**********************************************************!*\
  !*** ./dist/server-unpacked/utils/GatewayServiceUtil.js ***!
  \**********************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.getFromGatewayService = getFromGatewayService;
exports.getQueryParams = getQueryParams;
exports.addIsGatewayServiceRequiredFlag = addIsGatewayServiceRequiredFlag;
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
var ApiEnum_1 = __webpack_require__(/*! ../enums/ApiEnum */ "./dist/server-unpacked/enums/ApiEnum.js");
var CampaignTypeEnum_1 = __webpack_require__(/*! ../enums/CampaignTypeEnum */ "./dist/server-unpacked/enums/CampaignTypeEnum.js");
var HttpMethodEnum_1 = __webpack_require__(/*! ../enums/HttpMethodEnum */ "./dist/server-unpacked/enums/HttpMethodEnum.js");
var network_layer_1 = __webpack_require__(/*! ../packages/network-layer */ "./dist/server-unpacked/packages/network-layer/index.js");
var PromiseUtil_1 = __webpack_require__(/*! ./PromiseUtil */ "./dist/server-unpacked/utils/PromiseUtil.js");
/**
 * Asynchronously retrieves data from a web service using the specified query parameters and endpoint.
 * @param serviceContainer - The service container instance.
 * @param queryParams - The parameters to be used in the query string of the request.
 * @param endpoint - The endpoint URL to which the request is sent.
 * @returns A promise that resolves to the response data or false if an error occurs.
 */
function getFromGatewayService(serviceContainer, queryParams, endpoint, context) {
  return __awaiter(this, void 0, void 0, function () {
    var deferredObject, networkInstance, retryConfig, gatewayServiceUrl, gatewayServicePort, gatewayServiceProtocol, request;
    return __generator(this, function (_a) {
      deferredObject = new PromiseUtil_1.Deferred();
      networkInstance = serviceContainer.getNetworkManager();
      retryConfig = networkInstance.getRetryConfig();
      // Check if the base URL is not set correctly
      if (!serviceContainer.getSettingsService().isGatewayServiceProvided) {
        // Log an informational message about the invalid URL
        serviceContainer.getLogManager().errorLog('INVALID_GATEWAY_URL', {}, {
          an: ApiEnum_1.ApiEnum.GET_FLAG,
          uuid: context.getUuid(),
          sId: context.getSessionId()
        });
        // Resolve the promise with false indicating an error or invalid state
        deferredObject.resolve(false);
        return [2 /*return*/, deferredObject.promise];
      }
      // required if sdk is running in browser environment
      // using dacdn where accountid is required
      queryParams['accountId'] = serviceContainer.getSettingsService().accountId;
      gatewayServiceUrl = null;
      gatewayServicePort = null;
      gatewayServiceProtocol = null;
      if (serviceContainer.getSettingsService().gatewayServiceConfig.hostname != null) {
        gatewayServiceUrl = serviceContainer.getSettingsService().gatewayServiceConfig.hostname;
        gatewayServicePort = serviceContainer.getSettingsService().gatewayServiceConfig.port;
        gatewayServiceProtocol = serviceContainer.getSettingsService().gatewayServiceConfig.protocol;
      } else {
        gatewayServiceUrl = serviceContainer.getSettingsService().hostname;
        gatewayServicePort = serviceContainer.getSettingsService().port;
        gatewayServiceProtocol = serviceContainer.getSettingsService().protocol;
      }
      try {
        request = new network_layer_1.RequestModel(gatewayServiceUrl, HttpMethodEnum_1.HttpMethodEnum.GET, endpoint, queryParams, null, null, gatewayServiceProtocol, gatewayServicePort, retryConfig);
        // Perform the network GET request
        networkInstance.get(request).then(function (response) {
          // Resolve the deferred object with the data from the response
          deferredObject.resolve(response.getData());
        }).catch(function (err) {
          // Reject the deferred object with the error response
          deferredObject.reject(err);
        });
        return [2 /*return*/, deferredObject.promise];
      } catch (err) {
        // Resolve the promise with false as fallback
        deferredObject.resolve(false);
        return [2 /*return*/, deferredObject.promise];
      }
      return [2 /*return*/];
    });
  });
}
/**
 * Encodes the query parameters to ensure they are URL-safe.
 * @param queryParams  The query parameters to be encoded.
 * @returns  An object containing the encoded query parameters.
 */
function getQueryParams(queryParams) {
  var encodedParams = {};
  for (var _i = 0, _a = Object.entries(queryParams); _i < _a.length; _i++) {
    var _b = _a[_i],
      key = _b[0],
      value = _b[1];
    // Encode the parameter value to ensure it is URL-safe
    var encodedValue = encodeURIComponent(String(value));
    // Add the encoded parameter to the result object
    encodedParams[key] = encodedValue;
  }
  return encodedParams;
}
/**
 * Adds isGatewayServiceRequired flag to each feature and holdout in the settings based on pre segmentation.
 * @param settings - The settings file to modify.
 */
function addIsGatewayServiceRequiredFlag(settings) {
  var keywordPattern = /\b(country|region|city|os|device_type|browser_string|ua|browser_version|os_version)\b/g;
  var inlistPattern = /"custom_variable"\s*:\s*{[^}]*inlist\([^)]*\)/g;
  // for FEATURE
  for (var _i = 0, _a = settings.getFeatures(); _i < _a.length; _i++) {
    var feature = _a[_i];
    var rules = feature.getRulesLinkedCampaign();
    for (var _b = 0, rules_1 = rules; _b < rules_1.length; _b++) {
      var rule = rules_1[_b];
      var isRollout = rule.getType() === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT;
      var isPersonalize = rule.getType() === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE;
      var segments = null;
      if (isRollout || isPersonalize) {
        var variations = rule.getVariations();
        if (variations && variations.length > 0) {
          segments = variations[0].getSegments();
        }
      } else {
        segments = rule.getSegments();
      }
      if (segments) {
        var jsonSegments = JSON.stringify(segments);
        var keywordMatches = jsonSegments.match(keywordPattern);
        var inlistMatches = jsonSegments.match(inlistPattern);
        if (keywordMatches && keywordMatches.length > 0 || inlistMatches && inlistMatches.length > 0) {
          feature.setIsGatewayServiceRequired(true);
          break;
        }
      }
    }
  }
  // for Holdouts
  for (var _c = 0, _d = settings.getHoldouts(); _c < _d.length; _c++) {
    var holdout = _d[_c];
    var segments = holdout.getSegments();
    if (segments) {
      var jsonSegments = JSON.stringify(segments);
      var keywordMatches = jsonSegments.match(keywordPattern);
      var inlistMatches = jsonSegments.match(inlistPattern);
      if (keywordMatches && keywordMatches.length > 0 || inlistMatches && inlistMatches.length > 0) {
        holdout.setIsGatewayServiceRequired(true);
        break;
      }
    }
  }
}

/***/ }),

/***/ "./dist/server-unpacked/utils/HoldoutUtil.js":
/*!***************************************************!*\
  !*** ./dist/server-unpacked/utils/HoldoutUtil.js ***!
  \***************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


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
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
var __spreadArray = this && this.__spreadArray || function (to, from, pack) {
  if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
    if (ar || !(i in from)) {
      if (!ar) ar = Array.prototype.slice.call(from, 0, i);
      ar[i] = from[i];
    }
  }
  return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.getApplicableHoldouts = getApplicableHoldouts;
exports.getMatchedHoldouts = getMatchedHoldouts;
exports.sendNetworkCallsForNotInHoldouts = sendNetworkCallsForNotInHoldouts;
var decision_maker_1 = __webpack_require__(/*! ../packages/decision-maker */ "./dist/server-unpacked/packages/decision-maker/index.js");
var LogMessageUtil_1 = __webpack_require__(/*! ./LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
var log_messages_1 = __webpack_require__(/*! ../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var NetworkUtil_1 = __webpack_require__(/*! ./NetworkUtil */ "./dist/server-unpacked/utils/NetworkUtil.js");
var EventEnum_1 = __webpack_require__(/*! ../enums/EventEnum */ "./dist/server-unpacked/enums/EventEnum.js");
var ImpressionUtil_1 = __webpack_require__(/*! ./ImpressionUtil */ "./dist/server-unpacked/utils/ImpressionUtil.js");
var index_1 = __webpack_require__(/*! ../constants/index */ "./dist/server-unpacked/constants/index.js");
var StorageDecorator_1 = __webpack_require__(/*! ../decorators/StorageDecorator */ "./dist/server-unpacked/decorators/StorageDecorator.js");
/**
 * Gets the applicable holdouts for a given feature ID.
 * @param settings - The settings object.
 * @param featureId - The feature ID.
 * @returns The applicable holdouts.
 */
function getApplicableHoldouts(settings, featureId) {
  var holdouts = settings.getHoldouts() || [];
  // filter the holdouts to only include global holdouts and holdouts that have the given feature ID
  return holdouts.filter(function (holdout) {
    return holdout.getIsGlobal() || holdout.getFeatureIds().includes(featureId);
  });
}
/**
 * Gets the matched holdout(s) for a given feature ID and context.
 * Evaluates all applicable holdouts, creates batched impressions for all of them,
 * and returns all matched holdouts (i.e. holdouts the user is part of).
 * @param settings - The settings object.
 * @param feature - The feature object.
 * @param context - The context object.
 * @returns The matched holdouts or null if no holdout is matched.
 */
function getMatchedHoldouts(serviceContainer, feature, context, storedData) {
  return __awaiter(this, void 0, void 0, function () {
    var settings, isInHoldoutIds, notInHoldoutIds, alreadyEvaluatedHoldoutIds, featureId, applicableHoldouts, notMatchedHoldouts, matchedHoldouts, holdoutPayloads, _i, applicableHoldouts_1, holdout, segments, segmentPass, variationId, isInHoldout, hashKey, bucket, payload;
    var _a, _b;
    return __generator(this, function (_c) {
      switch (_c.label) {
        case 0:
          settings = serviceContainer.getSettings();
          isInHoldoutIds = (_a = storedData === null || storedData === void 0 ? void 0 : storedData.isInHoldoutId) !== null && _a !== void 0 ? _a : [];
          notInHoldoutIds = (_b = storedData === null || storedData === void 0 ? void 0 : storedData.notInHoldoutId) !== null && _b !== void 0 ? _b : [];
          alreadyEvaluatedHoldoutIds = __spreadArray(__spreadArray([], isInHoldoutIds, true), notInHoldoutIds, true);
          featureId = feature.getId();
          applicableHoldouts = getApplicableHoldouts(settings, featureId);
          notMatchedHoldouts = [];
          // if there are no applicable holdouts, return null
          if (!applicableHoldouts.length) return [2 /*return*/, {
            matchedHoldouts: [],
            notMatchedHoldouts: [],
            holdoutPayloads: []
          }];
          matchedHoldouts = [];
          holdoutPayloads = [];
          _i = 0, applicableHoldouts_1 = applicableHoldouts;
          _c.label = 1;
        case 1:
          if (!(_i < applicableHoldouts_1.length)) return [3 /*break*/, 6];
          holdout = applicableHoldouts_1[_i];
          if (alreadyEvaluatedHoldoutIds.includes(holdout.getId())) {
            serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.HOLDOUT_SKIP_EVALUATION, {
              holdoutId: holdout.getId(),
              reason: "user ".concat(context.getId(), " was already evaluated for feature with id: ").concat(featureId, "; SKIP decision making altogether.")
            }));
            return [3 /*break*/, 5];
          }
          segments = holdout.getSegments() || {};
          segmentPass = true;
          if (!(segments && Object.keys(segments).length > 0)) return [3 /*break*/, 3];
          return [4 /*yield*/, serviceContainer.getSegmentationManager().validateSegmentation(segments, context.getCustomVariables())];
        case 2:
          segmentPass = _c.sent();
          return [3 /*break*/, 4];
        case 3:
          serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.HOLDOUT_SEGMENTATION_SKIP, {
            holdoutId: holdout.getId(),
            userId: context.getId()
          }));
          _c.label = 4;
        case 4:
          variationId = void 0;
          isInHoldout = false;
          // if the segmentation fails, user is NOT IN holdout (variationId = 2)
          if (!segmentPass) {
            serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.HOLDOUT_SEGMENTATION_FAIL, {
              userId: context.getId(),
              holdoutGroupName: holdout.getName()
            }));
            variationId = index_1.Constants.VARIATION_NOT_PART_OF_HOLDOUT; // NOT IN holdout
            notMatchedHoldouts.push(holdout);
          } else {
            hashKey = "".concat(settings.getAccountId(), "_").concat(holdout.getId(), "_").concat(context.getId());
            bucket = new decision_maker_1.DecisionMaker().getBucketValueForUser(hashKey, 100);
            // If bucket is within percentTraffic, user is IN holdout (variationId = 1)
            // Otherwise, user is NOT IN holdout (variationId = 2)
            isInHoldout = bucket !== 0 && bucket <= holdout.getPercentTraffic();
            variationId = isInHoldout ? index_1.Constants.VARIATION_IS_PART_OF_HOLDOUT : index_1.Constants.VARIATION_NOT_PART_OF_HOLDOUT;
            // Add all matched holdouts (user is IN)
            if (isInHoldout) {
              serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.HOLDOUT_SHOULD_EXCLUDE_USER, {
                userId: context.getId(),
                bucketValue: bucket,
                holdoutGroupName: holdout.getName(),
                percentTraffic: holdout.getPercentTraffic(),
                featureId: featureId
              }));
              matchedHoldouts.push(holdout);
            } else {
              serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.HOLDOUT_SHOULD_NOT_EXCLUDE_USER, {
                userId: context.getId(),
                holdoutGroupName: holdout.getName(),
                featureId: featureId
              }));
              notMatchedHoldouts.push(holdout);
            }
          }
          payload = (0, NetworkUtil_1.createHoldoutPayload)(serviceContainer, EventEnum_1.EventEnum.VARIATION_SHOWN, holdout.getId(),
          // campaignId is the holdoutId
          variationId,
          // 1 if IN holdout, 2 if NOT IN holdout
          context, featureId);
          holdoutPayloads.push(payload);
          _c.label = 5;
        case 5:
          _i++;
          return [3 /*break*/, 1];
        case 6:
          return [2 /*return*/, {
            matchedHoldouts: matchedHoldouts,
            notMatchedHoldouts: notMatchedHoldouts,
            holdoutPayloads: holdoutPayloads
          }];
      }
    });
  });
}
/**
 * Sends network calls for not in holdouts that are applicable but not stored in storage.
 * @param serviceContainer - The service container.
 * @param feature - The feature model.
 * @param context - The context model.
 * @param storedData - The stored data.
 * @param storageService - The storage service.
 */
function sendNetworkCallsForNotInHoldouts(serviceContainer, feature, context, decision, storedData, storageService) {
  return __awaiter(this, void 0, void 0, function () {
    var applicableHoldouts, updatedNotInHoldoutIds, isInHoldoutIds, batchPayload, initialNotInHoldoutCount, _i, applicableHoldouts_2, holdout, payload, response;
    var _a, _b;
    return __generator(this, function (_c) {
      switch (_c.label) {
        case 0:
          applicableHoldouts = getApplicableHoldouts(serviceContainer.getSettings(), feature.getId());
          updatedNotInHoldoutIds = __spreadArray([], (_a = storedData === null || storedData === void 0 ? void 0 : storedData.notInHoldoutId) !== null && _a !== void 0 ? _a : [], true);
          isInHoldoutIds = __spreadArray([], (_b = storedData === null || storedData === void 0 ? void 0 : storedData.isInHoldoutId) !== null && _b !== void 0 ? _b : [], true);
          batchPayload = [];
          initialNotInHoldoutCount = updatedNotInHoldoutIds.length;
          if (applicableHoldouts.length > 0) {
            decision.isHoldoutPresent = true;
          }
          _i = 0, applicableHoldouts_2 = applicableHoldouts;
          _c.label = 1;
        case 1:
          if (!(_i < applicableHoldouts_2.length)) return [3 /*break*/, 6];
          holdout = applicableHoldouts_2[_i];
          if (!(!(updatedNotInHoldoutIds === null || updatedNotInHoldoutIds === void 0 ? void 0 : updatedNotInHoldoutIds.includes(holdout.getId())) && !(isInHoldoutIds === null || isInHoldoutIds === void 0 ? void 0 : isInHoldoutIds.includes(holdout.getId())))) return [3 /*break*/, 5];
          //update the holdout ids in storage
          updatedNotInHoldoutIds.push(holdout.getId());
          payload = (0, NetworkUtil_1.createHoldoutPayload)(serviceContainer, EventEnum_1.EventEnum.VARIATION_SHOWN, holdout.getId(), index_1.Constants.VARIATION_NOT_PART_OF_HOLDOUT, context, feature.getId());
          if (!(serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null)) return [3 /*break*/, 4];
          response = (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, holdout.getId(), index_1.Constants.VARIATION_NOT_PART_OF_HOLDOUT, context, feature.getKey(), payload);
          if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 3];
          return [4 /*yield*/, response];
        case 2:
          _c.sent();
          _c.label = 3;
        case 3:
          return [3 /*break*/, 5];
        case 4:
          if (payload != null) {
            batchPayload.push(payload);
          }
          _c.label = 5;
        case 5:
          _i++;
          return [3 /*break*/, 1];
        case 6:
          if (updatedNotInHoldoutIds.length > initialNotInHoldoutCount) {
            new StorageDecorator_1.StorageDecorator().setDataInStorage({
              featureKey: feature.getKey(),
              context: context,
              notInHoldoutId: updatedNotInHoldoutIds
            }, storageService, serviceContainer);
          }
          if (!(batchPayload.length > 0)) return [3 /*break*/, 9];
          if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 8];
          return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShownInBatch)(serviceContainer, batchPayload)];
        case 7:
          _c.sent();
          return [3 /*break*/, 9];
        case 8:
          (0, ImpressionUtil_1.sendImpressionForVariationShownInBatch)(serviceContainer, batchPayload);
          _c.label = 9;
        case 9:
          return [2 /*return*/, updatedNotInHoldoutIds];
      }
    });
  });
}

/***/ }),

/***/ "./dist/server-unpacked/utils/ImpressionExposureUtil.js":
/*!**************************************************************!*\
  !*** ./dist/server-unpacked/utils/ImpressionExposureUtil.js ***!
  \**************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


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
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.sendDeferredVariationShownPayloads = sendDeferredVariationShownPayloads;
exports.exposeFlagResult = exposeFlagResult;
var BatchEventsDispatcher_1 = __webpack_require__(/*! ./BatchEventsDispatcher */ "./dist/server-unpacked/utils/BatchEventsDispatcher.js");
var NetworkUtil_1 = __webpack_require__(/*! ./NetworkUtil */ "./dist/server-unpacked/utils/NetworkUtil.js");
var EventEnum_1 = __webpack_require__(/*! ../enums/EventEnum */ "./dist/server-unpacked/enums/EventEnum.js");
var SDKMetaUtil_1 = __webpack_require__(/*! ./SDKMetaUtil */ "./dist/server-unpacked/utils/SDKMetaUtil.js");
var CampaignUtil_1 = __webpack_require__(/*! ./CampaignUtil */ "./dist/server-unpacked/utils/CampaignUtil.js");
var constants_1 = __webpack_require__(/*! ../constants */ "./dist/server-unpacked/constants/index.js");
var log_messages_1 = __webpack_require__(/*! ../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var LogMessageUtil_1 = __webpack_require__(/*! ./LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
/**
 * Sends deferred variationShown payloads, bypassing the fetchFlags dispatch policy.
 * Uses the same transport paths as normal impression sending.
 *
 * @param serviceContainer - Shared SDK service container.
 * @param context - User context from the original evaluation.
 * @param featureKey - Feature key the payloads belong to.
 * @param payloads - Deferred variationShown payloads to send.
 * @returns {boolean} True when payloads were enqueued or sent, false when there was nothing to send.
 */
function sendDeferredVariationShownPayloads(serviceContainer, context, featureKey, payloads) {
  return __awaiter(this, void 0, void 0, function () {
    var _i, payloads_1, payload, _a, payloads_2, payload, campaignId, variationId, properties, campaignKeyWithFeatureName, variationName, campaignKey, campaignType;
    var _b, _c, _d, _e, _f, _g;
    return __generator(this, function (_h) {
      switch (_h.label) {
        case 0:
          // Nothing was held back, so exposeResult should report that it did not send.
          if (!(payloads === null || payloads === void 0 ? void 0 : payloads.length)) {
            return [2 /*return*/, false];
          }
          // A user-configured queue delivers on its own schedule. Enqueueing counts as a successful expose.
          if (serviceContainer.getBatchEventsQueue()) {
            for (_i = 0, payloads_1 = payloads; _i < payloads_1.length; _i++) {
              payload = payloads_1[_i];
              serviceContainer.getBatchEventsQueue().enqueue(payload);
            }
            serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.DEFERRED_EXPOSE_ENQUEUED, {
              count: payloads.length.toString(),
              featureKey: featureKey
            }));
            return [2 /*return*/, true];
          }
          if (!serviceContainer.getSettingsService().isGatewayServiceProvided) return [3 /*break*/, 6];
          _a = 0, payloads_2 = payloads;
          _h.label = 1;
        case 1:
          if (!(_a < payloads_2.length)) return [3 /*break*/, 5];
          payload = payloads_2[_a];
          campaignId = (_d = (_c = (_b = payload === null || payload === void 0 ? void 0 : payload.d) === null || _b === void 0 ? void 0 : _b.event) === null || _c === void 0 ? void 0 : _c.props) === null || _d === void 0 ? void 0 : _d.id;
          variationId = (_g = (_f = (_e = payload === null || payload === void 0 ? void 0 : payload.d) === null || _e === void 0 ? void 0 : _e.event) === null || _f === void 0 ? void 0 : _f.props) === null || _g === void 0 ? void 0 : _g.variation;
          properties = (0, NetworkUtil_1.getEventsBaseProperties)(serviceContainer.getSettingsService(), EventEnum_1.EventEnum.VARIATION_SHOWN, encodeURIComponent(context.getUserAgent()), context.getIpAddress());
          campaignKeyWithFeatureName = (0, CampaignUtil_1.getCampaignKeyFromCampaignId)(serviceContainer.getSettings(), campaignId);
          variationName = (0, CampaignUtil_1.getVariationNameFromCampaignIdAndVariationId)(serviceContainer.getSettings(), campaignId, variationId);
          campaignKey = '';
          if (featureKey === campaignKeyWithFeatureName) {
            campaignKey = constants_1.Constants.IMPACT_ANALYSIS;
          } else {
            campaignKey = campaignKeyWithFeatureName === null || campaignKeyWithFeatureName === void 0 ? void 0 : campaignKeyWithFeatureName.split("".concat(featureKey, "_"))[1];
          }
          campaignType = (0, CampaignUtil_1.getCampaignTypeFromCampaignId)(serviceContainer.getSettings(), campaignId);
          if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 3];
          return [4 /*yield*/, (0, NetworkUtil_1.sendPostApiRequest)(serviceContainer, properties, payload, context.getId(), {}, {
            campaignKey: campaignKey,
            variationName: variationName,
            featureKey: featureKey,
            campaignType: campaignType
          })];
        case 2:
          _h.sent();
          return [3 /*break*/, 4];
        case 3:
          (0, NetworkUtil_1.sendPostApiRequest)(serviceContainer, properties, payload, context.getId(), {}, {
            campaignKey: campaignKey,
            variationName: variationName,
            featureKey: featureKey,
            campaignType: campaignType
          });
          _h.label = 4;
        case 4:
          _a++;
          return [3 /*break*/, 1];
        case 5:
          return [2 /*return*/, true];
        case 6:
          if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 8];
          return [4 /*yield*/, BatchEventsDispatcher_1.BatchEventsDispatcher.dispatch(serviceContainer, {
            ev: payloads
          }, function () {}, {
            a: serviceContainer.getSettingsService().accountId,
            env: serviceContainer.getSettingsService().sdkKey,
            sn: SDKMetaUtil_1.SDKMetaUtil.getInstance().getSdkName(),
            sv: SDKMetaUtil_1.SDKMetaUtil.getInstance().getVersion()
          })];
        case 7:
          _h.sent();
          return [3 /*break*/, 9];
        case 8:
          // Fire-and-forget when the client does not wait on tracking calls.
          BatchEventsDispatcher_1.BatchEventsDispatcher.dispatch(serviceContainer, {
            ev: payloads
          }, function () {}, {
            a: serviceContainer.getSettingsService().accountId,
            env: serviceContainer.getSettingsService().sdkKey,
            sn: SDKMetaUtil_1.SDKMetaUtil.getInstance().getSdkName(),
            sv: SDKMetaUtil_1.SDKMetaUtil.getInstance().getVersion()
          });
          _h.label = 9;
        case 9:
          return [2 /*return*/, true];
      }
    });
  });
}
/**
 * Enqueues deferred variationShown impressions for a Flag result (Android-style exposeResult).
 * Idempotent: second call is a no-op after stash is cleared / marked sent.
 *
 * @param flag - Flag holding deferred impressions and expose deps.
 * @returns {boolean} True when impressions were enqueued or sent, false otherwise.
 */
function exposeFlagResult(flag) {
  return __awaiter(this, void 0, void 0, function () {
    var exposeDependencies, payloads, isSent;
    return __generator(this, function (_a) {
      switch (_a.label) {
        case 0:
          // A later exposeResult call must not send the same impressions again.
          if (flag.isImpressionAlreadySent()) {
            return [2 /*return*/, false];
          }
          exposeDependencies = flag.getExposeDependencies();
          payloads = flag.consumeDeferredImpressions();
          // Error flags and evaluations that produced no impression have nothing to send.
          if (!exposeDependencies || !payloads.length) {
            return [2 /*return*/, false];
          }
          return [4 /*yield*/, sendDeferredVariationShownPayloads(exposeDependencies.serviceContainer, exposeDependencies.context, exposeDependencies.featureKey, payloads)];
        case 1:
          isSent = _a.sent();
          // Mark sent only after transport accepted the payloads.
          if (isSent) {
            flag.markImpressionSent();
          }
          return [2 /*return*/, isSent];
      }
    });
  });
}

/***/ }),

/***/ "./dist/server-unpacked/utils/ImpressionUtil.js":
/*!******************************************************!*\
  !*** ./dist/server-unpacked/utils/ImpressionUtil.js ***!
  \******************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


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
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.sendImpressionForVariationShownInBatch = exports.sendImpressionForVariationShown = void 0;
var NetworkUtil_1 = __webpack_require__(/*! ./NetworkUtil */ "./dist/server-unpacked/utils/NetworkUtil.js");
var EventEnum_1 = __webpack_require__(/*! ../enums/EventEnum */ "./dist/server-unpacked/enums/EventEnum.js");
var CampaignUtil_1 = __webpack_require__(/*! ./CampaignUtil */ "./dist/server-unpacked/utils/CampaignUtil.js");
var CampaignUtil_2 = __webpack_require__(/*! ./CampaignUtil */ "./dist/server-unpacked/utils/CampaignUtil.js");
var constants_1 = __webpack_require__(/*! ../constants */ "./dist/server-unpacked/constants/index.js");
var BatchEventsDispatcher_1 = __webpack_require__(/*! ./BatchEventsDispatcher */ "./dist/server-unpacked/utils/BatchEventsDispatcher.js");
var SDKMetaUtil_1 = __webpack_require__(/*! ./SDKMetaUtil */ "./dist/server-unpacked/utils/SDKMetaUtil.js");
var EventDispatchPolicyUtil_1 = __webpack_require__(/*! ./EventDispatchPolicyUtil */ "./dist/server-unpacked/utils/EventDispatchPolicyUtil.js");
var DeferredImpressionCollector_1 = __webpack_require__(/*! ./DeferredImpressionCollector */ "./dist/server-unpacked/utils/DeferredImpressionCollector.js");
var GetFlagsBatchContext_1 = __webpack_require__(/*! ../services/GetFlagsBatchContext */ "./dist/server-unpacked/services/GetFlagsBatchContext.js");
/**
 * Returns whether getFlags has asked to drop tracking calls.
 * Legacy suppress flags take precedence over the event dispatch policy so existing getFlags callers stay unchanged.
 *
 * @param serviceContainer - The service container instance.
 * @returns {boolean} True when impressions must be dropped and not deferred.
 */
function isTrackingSuppressed(serviceContainer) {
  var _a;
  // Either the shared container flag or the current batch worker can request the drop.
  return !!(serviceContainer.getSuppressTrackingCalls() || ((_a = (0, GetFlagsBatchContext_1.getCurrentGetFlagsBatchContext)()) === null || _a === void 0 ? void 0 : _a.suppressTrackingCalls));
}
/**
 * Creates and sends an impression for a variation shown event.
 * This function constructs the necessary properties and payload for the event
 * and uses the NetworkUtil to send a POST API request.
 *
 * @param {ServiceContainer} serviceContainer - The service container instance.
 * @param {number} campaignId - The ID of the campaign.
 * @param {number} variationId - The ID of the variation shown to the user.
 * @param {ContextModel} context - The user context model containing user-specific data.
 * @param {string} featureKey - The feature key the impression belongs to.
 * @param {any} payload - The variationShown payload; held for exposeResult() when impressions are deferred.
 * @returns {Promise<void>} Resolves when the impression is sent, stashed, or dropped.
 */
var sendImpressionForVariationShown = function (serviceContainer, campaignId, variationId, context, featureKey, payload) {
  return __awaiter(void 0, void 0, void 0, function () {
    var properties, campaignKeyWithFeatureName, variationName, campaignKey, campaignType;
    return __generator(this, function (_a) {
      switch (_a.label) {
        case 0:
          // getFlags(shouldSendTrackingCalls: false) drops the impression. Do not stash it for exposeResult.
          if (isTrackingSuppressed(serviceContainer)) {
            return [2 /*return*/];
          }
          if (!(0, EventDispatchPolicyUtil_1.getActiveEventDispatchPolicy)(serviceContainer).shouldDispatchImpressions) {
            // fetchFlags / deferred mode: stash payload for Flag.exposeResult() instead of dropping it.
            if ((0, DeferredImpressionCollector_1.hasDeferredImpressionScope)()) {
              (0, DeferredImpressionCollector_1.collectDeferredImpression)(payload);
            }
            return [2 /*return*/];
          }
          properties = (0, NetworkUtil_1.getEventsBaseProperties)(serviceContainer.getSettingsService(), EventEnum_1.EventEnum.VARIATION_SHOWN, encodeURIComponent(context.getUserAgent()),
          // Encode user agent to ensure URL safety
          context.getIpAddress());
          campaignKeyWithFeatureName = (0, CampaignUtil_1.getCampaignKeyFromCampaignId)(serviceContainer.getSettings(), campaignId);
          variationName = (0, CampaignUtil_2.getVariationNameFromCampaignIdAndVariationId)(serviceContainer.getSettings(), campaignId, variationId);
          campaignKey = '';
          if (featureKey === campaignKeyWithFeatureName) {
            campaignKey = constants_1.Constants.IMPACT_ANALYSIS;
          } else {
            campaignKey = campaignKeyWithFeatureName === null || campaignKeyWithFeatureName === void 0 ? void 0 : campaignKeyWithFeatureName.split("".concat(featureKey, "_"))[1];
          }
          campaignType = (0, CampaignUtil_1.getCampaignTypeFromCampaignId)(serviceContainer.getSettings(), campaignId);
          if (!serviceContainer.getBatchEventsQueue()) return [3 /*break*/, 1];
          serviceContainer.getBatchEventsQueue().enqueue(payload);
          return [3 /*break*/, 3];
        case 1:
          // Send the constructed properties and payload as a POST request
          return [4 /*yield*/, (0, NetworkUtil_1.sendPostApiRequest)(serviceContainer, properties, payload, context.getId(), {}, {
            campaignKey: campaignKey,
            variationName: variationName,
            featureKey: featureKey,
            campaignType: campaignType
          })];
        case 2:
          // Send the constructed properties and payload as a POST request
          _a.sent();
          _a.label = 3;
        case 3:
          return [2 /*return*/];
      }
    });
  });
};
exports.sendImpressionForVariationShown = sendImpressionForVariationShown;
/**
 * Sends batched event payloads through the SDK batch pipeline.
 * Legacy getFlags suppression drops the whole batch. Otherwise payloads are filtered by the active event dispatch policy.
 *
 * @param serviceContainer - The service container instance.
 * @param payloads - Event payloads to send.
 * @returns {Promise<void>} Resolves when allowed payloads are enqueued, dispatched, or dropped.
 */
var sendImpressionForVariationShownInBatch = function (serviceContainer, payloads) {
  return __awaiter(void 0, void 0, void 0, function () {
    var eventDispatchPolicy, _i, payloads_1, payload, payloadsToDispatch, _a, payloadsToDispatch_1, payload;
    var _b, _c, _d, _e;
    return __generator(this, function (_f) {
      switch (_f.label) {
        case 0:
          // getFlags(shouldSendTrackingCalls: false) drops the batch. Those impressions must not be deferred.
          if (isTrackingSuppressed(serviceContainer)) {
            return [2 /*return*/];
          }
          eventDispatchPolicy = (0, EventDispatchPolicyUtil_1.getActiveEventDispatchPolicy)(serviceContainer);
          // fetchFlags blocks live impressions but still wants variationShown later via exposeResult.
          if (!eventDispatchPolicy.shouldDispatchImpressions && (0, DeferredImpressionCollector_1.hasDeferredImpressionScope)()) {
            for (_i = 0, payloads_1 = payloads; _i < payloads_1.length; _i++) {
              payload = payloads_1[_i];
              // Unnamed payloads in this batch are variationShown. Usage and debugger stay for the filter below.
              if (((_c = (_b = payload === null || payload === void 0 ? void 0 : payload.d) === null || _b === void 0 ? void 0 : _b.event) === null || _c === void 0 ? void 0 : _c.name) === EventEnum_1.EventEnum.VARIATION_SHOWN || !((_e = (_d = payload === null || payload === void 0 ? void 0 : payload.d) === null || _d === void 0 ? void 0 : _d.event) === null || _e === void 0 ? void 0 : _e.name)) {
                (0, DeferredImpressionCollector_1.collectDeferredImpression)(payload);
              }
            }
          }
          payloadsToDispatch = payloads.filter(function (payload) {
            var _a, _b;
            return (0, EventDispatchPolicyUtil_1.canDispatchEvent)(eventDispatchPolicy, (_b = (_a = payload === null || payload === void 0 ? void 0 : payload.d) === null || _a === void 0 ? void 0 : _a.event) === null || _b === void 0 ? void 0 : _b.name);
          });
          if (!payloadsToDispatch.length) {
            return [2 /*return*/];
          }
          // A user-configured queue sends on its own schedule, so enqueue and return.
          if (serviceContainer.getBatchEventsQueue()) {
            for (_a = 0, payloadsToDispatch_1 = payloadsToDispatch; _a < payloadsToDispatch_1.length; _a++) {
              payload = payloadsToDispatch_1[_a];
              serviceContainer.getBatchEventsQueue().enqueue(payload);
            }
            return [2 /*return*/];
          }
          return [4 /*yield*/, BatchEventsDispatcher_1.BatchEventsDispatcher.dispatch(serviceContainer, {
            ev: payloadsToDispatch
          }, function () {}, {
            a: serviceContainer.getSettingsService().accountId,
            env: serviceContainer.getSettingsService().sdkKey,
            sn: SDKMetaUtil_1.SDKMetaUtil.getInstance().getSdkName(),
            sv: SDKMetaUtil_1.SDKMetaUtil.getInstance().getVersion()
          })];
        case 1:
          _f.sent();
          return [2 /*return*/];
      }
    });
  });
};
exports.sendImpressionForVariationShownInBatch = sendImpressionForVariationShownInBatch;

/***/ }),

/***/ "./dist/server-unpacked/utils/InternalEventsRuntimeUtil.js":
/*!*****************************************************************!*\
  !*** ./dist/server-unpacked/utils/InternalEventsRuntimeUtil.js ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.wasSdkInitializedEarlier = wasSdkInitializedEarlier;
exports.getInternalEventsRuntimeKey = getInternalEventsRuntimeKey;
exports.getDefaultSamplingPercent = getDefaultSamplingPercent;
exports.normalizeSamplingPercent = normalizeSamplingPercent;
exports.getRuntimeSamplingPercent = getRuntimeSamplingPercent;
exports.getUsageStatsSamplingPercent = getUsageStatsSamplingPercent;
exports.getDebugEventSamplingPercent = getDebugEventSamplingPercent;
exports.shouldApplyEventSampling = shouldApplyEventSampling;
exports.passesSamplingPercent = passesSamplingPercent;
exports.isSampledDebugErrorTemplateKey = isSampledDebugErrorTemplateKey;
var constants_1 = __webpack_require__(/*! ../constants */ "./dist/server-unpacked/constants/index.js");
var SampledDebugErrorTemplateKeys_1 = __webpack_require__(/*! ../constants/SampledDebugErrorTemplateKeys */ "./dist/server-unpacked/constants/SampledDebugErrorTemplateKeys.js");
/**
 * Indicates whether the backend has already received an SDK init event for the account.
 * @param settings - The raw or normalized settings document.
 * @returns True when the account was initialized earlier.
 */
function wasSdkInitializedEarlier(settings) {
  var _a;
  if (settings === void 0) {
    settings = {};
  }
  return ((_a = settings === null || settings === void 0 ? void 0 : settings.sdkMetaInfo) === null || _a === void 0 ? void 0 : _a.wasInitializedEarlier) === true;
}
/**
 * Resolves the runtime key used to read values from `sdkMetaInfo.sampling` and
 * `sdkMetaInfo.alwaysApplySampling`.
 * @returns The runtime key for the current environment.
 */
function getInternalEventsRuntimeKey() {
  if (typeof process === 'undefined') {
    // process is absent — could be browser or edge/serverless
    if (typeof XMLHttpRequest !== 'undefined') {
      return 'client'; // browser: no process, but XHR exists
    }
    return 'serverless'; // edge environment (Cloudflare Workers, Vercel Edge, Deno): no process, no XHR
  }
  return 'server'; // any Node.js environment (regular server, AWS Lambda, Cloud Functions, etc.)
}
/**
 * Returns the default sampling percentage for a runtime when settings omit or invalidate the value.
 * @param runtimeKey - The runtime key (`server`, `client`, or `serverless`).
 * @returns The default sampling percentage for that runtime.
 */
function getDefaultSamplingPercent(runtimeKey) {
  return constants_1.Constants.INTERNAL_EVENTS_DEFAULT_SAMPLING_PERCENT[runtimeKey];
}
/**
 * Normalizes a sampling percentage to the inclusive range [0, 100].
 * @param samplingValue - The raw value from settings.
 * @param runtimeKey - The runtime key used to resolve the default when the value is absent or invalid.
 * @returns A valid sampling percentage, or the runtime default when invalid.
 */
function normalizeSamplingPercent(samplingValue, runtimeKey) {
  if (typeof samplingValue === 'number' && samplingValue >= 0 && samplingValue <= 100) {
    return samplingValue;
  }
  return getDefaultSamplingPercent(runtimeKey);
}
/**
 * Reads a per-runtime sampling percentage from a nested settings object.
 * @param runtimeSamplingConfig - The nested config (e.g. `sdkMetaInfo.sampling.usage`).
 * @param runtimeKey - The runtime key (`server`, `client`, or `serverless`).
 * @returns The sampling percentage for that runtime.
 */
function getRuntimeSamplingPercent(runtimeSamplingConfig, runtimeKey) {
  return normalizeSamplingPercent(runtimeSamplingConfig === null || runtimeSamplingConfig === void 0 ? void 0 : runtimeSamplingConfig[runtimeKey], runtimeKey);
}
/**
 * Reads the usage-stats sampling percentage for the current runtime.
 * @param settings - The raw or normalized settings document.
 * @returns The configured usage-stats sampling percentage (0–100).
 */
function getUsageStatsSamplingPercent(settings) {
  var _a;
  if (settings === void 0) {
    settings = {};
  }
  var usageSamplingConfig = (_a = settings === null || settings === void 0 ? void 0 : settings[constants_1.Constants.INTERNAL_EVENTS_SAMPLING_KEY]) === null || _a === void 0 ? void 0 : _a[constants_1.Constants.INTERNAL_EVENTS_USAGE_SAMPLING_KEY];
  return getRuntimeSamplingPercent(usageSamplingConfig, getInternalEventsRuntimeKey());
}
/**
 * Reads the debug-event sampling percentage for the current runtime.
 * @param settings - The raw or normalized settings document.
 * @returns The configured debug sampling percentage (0–100).
 */
function getDebugEventSamplingPercent(settings) {
  var _a;
  if (settings === void 0) {
    settings = {};
  }
  var debugSamplingConfig = (_a = settings === null || settings === void 0 ? void 0 : settings[constants_1.Constants.INTERNAL_EVENTS_SAMPLING_KEY]) === null || _a === void 0 ? void 0 : _a[constants_1.Constants.INTERNAL_EVENTS_DEBUG_SAMPLING_KEY];
  return getRuntimeSamplingPercent(debugSamplingConfig, getInternalEventsRuntimeKey());
}
/**
 * Indicates whether sampling should be applied for the current runtime.
 * Reads `alwaysApplySampling.{server|client|serverless}`; defaults to false when absent as the server anyways dedupes the events.
 * @param settings - The raw or normalized settings document.
 * @returns True when sampling must be evaluated before sending an internal event.
 */
function shouldApplyEventSampling(settings) {
  if (settings === void 0) {
    settings = {};
  }
  var alwaysApplyConfig = settings === null || settings === void 0 ? void 0 : settings[constants_1.Constants.INTERNAL_EVENTS_ALWAYS_APPLY_SAMPLING_KEY];
  var runtimeFlag = alwaysApplyConfig === null || alwaysApplyConfig === void 0 ? void 0 : alwaysApplyConfig[getInternalEventsRuntimeKey()];
  if (typeof runtimeFlag === 'boolean') {
    return runtimeFlag;
  }
  return constants_1.Constants.INTERNAL_EVENTS_DEFAULT_ALWAYS_APPLY_SAMPLING;
}
/**
 * Evaluates whether an event qualifies under the configured sampling percentage.
 * @param samplingPercent - The configured sampling percentage (0–100).
 * @param randomValue - A random value in the range [0, 1). Defaults to `Math.random()`.
 * @returns True when the generated value falls within the sampling threshold.
 */
function passesSamplingPercent(samplingPercent, randomValue) {
  if (randomValue === void 0) {
    randomValue = Math.random();
  }
  var normalizedRandomPercent = Math.floor(randomValue * 101);
  return normalizedRandomPercent <= samplingPercent;
}
/**
 * Indicates whether a debug error template key is categorized as sampled.
 * @param messageTemplateKey - The error log template key (`msg_t`).
 * @returns True when the key is listed in {@link SAMPLED_DEBUG_ERROR_TEMPLATE_KEYS}.
 */
function isSampledDebugErrorTemplateKey(messageTemplateKey) {
  if (!messageTemplateKey) {
    return false;
  }
  return SampledDebugErrorTemplateKeys_1.SAMPLED_DEBUG_ERROR_TEMPLATE_KEYS.has(messageTemplateKey);
}

/***/ }),

/***/ "./dist/server-unpacked/utils/LogMessageUtil.js":
/*!******************************************************!*\
  !*** ./dist/server-unpacked/utils/LogMessageUtil.js ***!
  \******************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __assign = this && this.__assign || function () {
  __assign = Object.assign || function (t) {
    for (var s, i = 1, n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
    }
    return t;
  };
  return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.buildMessage = buildMessage;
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
var DataTypeUtil_1 = __webpack_require__(/*! ../utils/DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var constants_1 = __webpack_require__(/*! ../constants */ "./dist/server-unpacked/constants/index.js");
var nargs = /\{([0-9a-zA-Z_]+)\}/g;
/**
 * Constructs a message by replacing placeholders in a template with corresponding values from a data object.
 *
 * @param {string} template - The message template containing placeholders in the format `{key}`.
 * @param {Record<string, any>} data - An object containing keys and values used to replace the placeholders in the template.
 * @returns {string} The constructed message with all placeholders replaced by their corresponding values from the data object.
 */
function buildMessage(template, data) {
  if (template === void 0) {
    template = '';
  }
  if (data === void 0) {
    data = {};
  }
  var payload = __assign({
    brand: constants_1.Constants.BRAND_DISPLAY_NAME,
    logPrefix: constants_1.Constants.LOG_PREFIX
  }, data);
  try {
    return template.replace(nargs, function (match, key, index) {
      // Check for escaped placeholders
      if (template[index - 1] === '{' && template[index + match.length] === '}') {
        return key;
      }
      // Retrieve the value from the data object
      var value = payload[key];
      // If the key does not exist or the value is null/undefined, return an empty string
      if (value === undefined || value === null) {
        return '';
      }
      // If the value is a function, evaluate it
      return (0, DataTypeUtil_1.isFunction)(value) ? value() : value;
    });
  } catch (err) {
    return template; // Return the original template in case of an error
  }
}

/***/ }),

/***/ "./dist/server-unpacked/utils/MegUtil.js":
/*!***********************************************!*\
  !*** ./dist/server-unpacked/utils/MegUtil.js ***!
  \***********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.evaluateGroups = void 0;
exports.getFeatureKeysFromGroup = getFeatureKeysFromGroup;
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
var constants_1 = __webpack_require__(/*! ../constants */ "./dist/server-unpacked/constants/index.js");
var StorageDecorator_1 = __webpack_require__(/*! ../decorators/StorageDecorator */ "./dist/server-unpacked/decorators/StorageDecorator.js");
var CampaignTypeEnum_1 = __webpack_require__(/*! ../enums/CampaignTypeEnum */ "./dist/server-unpacked/enums/CampaignTypeEnum.js");
var log_messages_1 = __webpack_require__(/*! ../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var CampaignModel_1 = __webpack_require__(/*! ../models/campaign/CampaignModel */ "./dist/server-unpacked/models/campaign/CampaignModel.js");
var VariationModel_1 = __webpack_require__(/*! ../models/campaign/VariationModel */ "./dist/server-unpacked/models/campaign/VariationModel.js");
var decision_maker_1 = __webpack_require__(/*! ../packages/decision-maker */ "./dist/server-unpacked/packages/decision-maker/index.js");
var CampaignDecisionService_1 = __webpack_require__(/*! ../services/CampaignDecisionService */ "./dist/server-unpacked/services/CampaignDecisionService.js");
var RuleEvaluationUtil_1 = __webpack_require__(/*! ../utils/RuleEvaluationUtil */ "./dist/server-unpacked/utils/RuleEvaluationUtil.js");
var CampaignUtil_1 = __webpack_require__(/*! ./CampaignUtil */ "./dist/server-unpacked/utils/CampaignUtil.js");
var DataTypeUtil_1 = __webpack_require__(/*! ./DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var DecisionUtil_1 = __webpack_require__(/*! ./DecisionUtil */ "./dist/server-unpacked/utils/DecisionUtil.js");
var HoldoutUtil_1 = __webpack_require__(/*! ./HoldoutUtil */ "./dist/server-unpacked/utils/HoldoutUtil.js");
var FunctionUtil_1 = __webpack_require__(/*! ./FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
var LogMessageUtil_1 = __webpack_require__(/*! ./LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
/**
 * Evaluates groups for a given feature and group ID.
 *
 * @param serviceContainer - The service container instance.
 * @param feature - The feature model to evaluate.
 * @param groupId - The ID of the group.
 * @param evaluatedFeatureMap - A map containing evaluated features.
 * @param context - The context model.
 * @param storageService - The storage service.
 * @returns A promise that resolves to the evaluation result.
 */
var evaluateGroups = function (serviceContainer, feature, groupId, evaluatedFeatureMap, context, storageService) {
  return __awaiter(void 0, void 0, void 0, function () {
    var featureToSkip, campaignMap, _a, featureKeys, groupCampaignIds, _loop_1, _i, featureKeys_1, featureKey, _b, eligibleCampaigns, eligibleCampaignsWithStorage;
    var _c;
    return __generator(this, function (_d) {
      switch (_d.label) {
        case 0:
          featureToSkip = [];
          campaignMap = new Map();
          _a = getFeatureKeysFromGroup(serviceContainer.getSettings(), groupId), featureKeys = _a.featureKeys, groupCampaignIds = _a.groupCampaignIds;
          _loop_1 = function (featureKey) {
            var feature_1, storedData, storedIsInHoldoutId, matchedHoldouts, qualifiedHoldoutIds, isRolloutRulePassed;
            return __generator(this, function (_e) {
              switch (_e.label) {
                case 0:
                  feature_1 = (0, FunctionUtil_1.getFeatureFromKey)(serviceContainer.getSettings(), featureKey);
                  // check if the feature is already evaluated
                  if (featureToSkip.includes(featureKey)) {
                    return [2 /*return*/, "continue"];
                  }
                  return [4 /*yield*/, new StorageDecorator_1.StorageDecorator().getFeatureFromStorage(featureKey, context, storageService, serviceContainer)];
                case 1:
                  storedData = _e.sent();
                  storedIsInHoldoutId = (_c = storedData === null || storedData === void 0 ? void 0 : storedData.isInHoldoutId) !== null && _c !== void 0 ? _c : storedData === null || storedData === void 0 ? void 0 : storedData.holdoutGroupId;
                  if (storedIsInHoldoutId && ((0, DataTypeUtil_1.isArray)(storedIsInHoldoutId) ? storedIsInHoldoutId.length > 0 : true)) {
                    featureToSkip.push(featureKey);
                    serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.PART_OF_HOLDOUT_IN_MEG, {
                      featureKey: featureKey,
                      holdoutId: storedIsInHoldoutId,
                      userId: context.getId()
                    }));
                    return [2 /*return*/, "continue"];
                  }
                  return [4 /*yield*/, (0, HoldoutUtil_1.getMatchedHoldouts)(serviceContainer, feature_1, context, storedData)];
                case 2:
                  matchedHoldouts = _e.sent().matchedHoldouts;
                  if (!(matchedHoldouts !== null && matchedHoldouts.length > 0)) return [3 /*break*/, 3];
                  featureToSkip.push(featureKey);
                  qualifiedHoldoutIds = matchedHoldouts.map(function (holdout) {
                    return holdout.getId();
                  }).join(',');
                  new StorageDecorator_1.StorageDecorator().setDataInStorage({
                    featureKey: featureKey,
                    context: context,
                    isInHoldoutId: matchedHoldouts.map(function (holdout) {
                      return holdout.getId();
                    })
                  }, storageService, serviceContainer);
                  serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.PART_OF_HOLDOUT_IN_MEG, {
                    featureKey: featureKey,
                    holdoutId: qualifiedHoldoutIds,
                    userId: context.getId()
                  }));
                  return [3 /*break*/, 5];
                case 3:
                  return [4 /*yield*/, _isRolloutRuleForFeaturePassed(serviceContainer, feature_1, evaluatedFeatureMap, featureToSkip, storageService, context)];
                case 4:
                  isRolloutRulePassed = _e.sent();
                  if (isRolloutRulePassed) {
                    serviceContainer.getSettings().getFeatures().forEach(function (feature) {
                      if (feature.getKey() === featureKey) {
                        feature.getRulesLinkedCampaign().forEach(function (rule) {
                          if (groupCampaignIds.includes(rule.getId().toString()) || groupCampaignIds.includes("".concat(rule.getId(), "_").concat(rule.getVariations()[0].getId()).toString())) {
                            if (!campaignMap.has(featureKey)) {
                              campaignMap.set(featureKey, []);
                            }
                            // check if the campaign is already present in the campaignMap for the feature
                            if (campaignMap.get(featureKey).findIndex(function (item) {
                              return item.ruleKey === rule.getRuleKey();
                            }) === -1) {
                              campaignMap.get(featureKey).push(rule);
                            }
                          }
                        });
                      }
                    });
                  }
                  _e.label = 5;
                case 5:
                  return [2 /*return*/];
              }
            });
          };
          _i = 0, featureKeys_1 = featureKeys;
          _d.label = 1;
        case 1:
          if (!(_i < featureKeys_1.length)) return [3 /*break*/, 4];
          featureKey = featureKeys_1[_i];
          return [5 /*yield**/, _loop_1(featureKey)];
        case 2:
          _d.sent();
          _d.label = 3;
        case 3:
          _i++;
          return [3 /*break*/, 1];
        case 4:
          return [4 /*yield*/, _getEligbleCampaigns(serviceContainer, campaignMap, context, storageService)];
        case 5:
          _b = _d.sent(), eligibleCampaigns = _b.eligibleCampaigns, eligibleCampaignsWithStorage = _b.eligibleCampaignsWithStorage;
          return [4 /*yield*/, _findWinnerCampaignAmongEligibleCampaigns(serviceContainer, feature.getKey(), eligibleCampaigns, eligibleCampaignsWithStorage, groupId, context, storageService)];
        case 6:
          return [2 /*return*/, _d.sent()];
      }
    });
  });
};
exports.evaluateGroups = evaluateGroups;
/**
 * Retrieves feature keys associated with a group based on the group ID.
 *
 * @param settings - The settings model.
 * @param groupId - The ID of the group.
 * @returns An object containing feature keys and group campaign IDs.
 */
function getFeatureKeysFromGroup(settings, groupId) {
  var groupCampaignIds = (0, CampaignUtil_1.getCampaignsByGroupId)(settings, groupId);
  var featureKeys = (0, CampaignUtil_1.getFeatureKeysFromCampaignIds)(settings, groupCampaignIds);
  return {
    featureKeys: featureKeys,
    groupCampaignIds: groupCampaignIds
  };
}
/*******************************
 * PRIVATE methods - MegUtil
 ******************************/
/**
 * Evaluates the feature rollout rules for a given feature.
 *
 * @param serviceContainer - The service container instance.
 * @param feature - The feature model to evaluate.
 * @param evaluatedFeatureMap - A map containing evaluated features.
 * @param featureToSkip - An array of features to skip during evaluation.
 * @param storageService - The storage service.
 * @param context - The context model.
 * @returns A promise that resolves to true if the feature passes the rollout rules, false otherwise.
 */
var _isRolloutRuleForFeaturePassed = function (serviceContainer, feature, evaluatedFeatureMap, featureToSkip, storageService, context) {
  return __awaiter(void 0, void 0, void 0, function () {
    var rollOutRules, ruleToTestForTraffic, _i, rollOutRules_1, rule, preSegmentationResult, campaign, variation;
    return __generator(this, function (_a) {
      switch (_a.label) {
        case 0:
          if (evaluatedFeatureMap.has(feature.getKey()) && 'rolloutId' in evaluatedFeatureMap.get(feature.getKey())) {
            return [2 /*return*/, true];
          }
          rollOutRules = (0, FunctionUtil_1.getSpecificRulesBasedOnType)(feature, CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT);
          if (!(rollOutRules.length > 0)) return [3 /*break*/, 5];
          ruleToTestForTraffic = null;
          _i = 0, rollOutRules_1 = rollOutRules;
          _a.label = 1;
        case 1:
          if (!(_i < rollOutRules_1.length)) return [3 /*break*/, 4];
          rule = rollOutRules_1[_i];
          return [4 /*yield*/, (0, RuleEvaluationUtil_1.evaluateRule)(serviceContainer, feature, rule, context, evaluatedFeatureMap, null, storageService, {})];
        case 2:
          preSegmentationResult = _a.sent().preSegmentationResult;
          if (preSegmentationResult) {
            ruleToTestForTraffic = rule;
            return [3 /*break*/, 4];
          }
          return [3 /*break*/, 3];
        case 3:
          _i++;
          return [3 /*break*/, 1];
        case 4:
          if (ruleToTestForTraffic !== null) {
            campaign = new CampaignModel_1.CampaignModel().modelFromDictionary(ruleToTestForTraffic);
            variation = (0, DecisionUtil_1.evaluateTrafficAndGetVariation)(serviceContainer, campaign, context);
            if ((0, DataTypeUtil_1.isObject)(variation) && Object.keys(variation).length > 0) {
              evaluatedFeatureMap.set(feature.getKey(), {
                rolloutId: ruleToTestForTraffic.id,
                rolloutKey: ruleToTestForTraffic.key,
                rolloutVariationId: ruleToTestForTraffic.variations[0].id
              });
              return [2 /*return*/, true];
            }
          }
          // no rollout rule passed
          featureToSkip.push(feature.getKey());
          return [2 /*return*/, false];
        case 5:
          // no rollout rule, evaluate experiments
          serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.MEG_SKIP_ROLLOUT_EVALUATE_EXPERIMENTS, {
            featureKey: feature.getKey()
          }));
          return [2 /*return*/, true];
      }
    });
  });
};
/**
 * Retrieves eligible campaigns based on the provided campaign map and context.
 *
 * @param serviceContainer - The service container instance.
 * @param campaignMap - A map containing feature keys and corresponding campaigns.
 * @param context - The context model.
 * @param storageService - The storage service.
 * @returns A promise that resolves to an object containing eligible campaigns, campaigns with storage, and ineligible campaigns.
 */
var _getEligbleCampaigns = function (serviceContainer, campaignMap, context, storageService) {
  return __awaiter(void 0, void 0, void 0, function () {
    var eligibleCampaigns, eligibleCampaignsWithStorage, inEligibleCampaigns, campaignMapArray, _i, campaignMapArray_1, _a, featureKey, campaigns, _loop_2, _b, campaigns_1, campaign;
    return __generator(this, function (_c) {
      switch (_c.label) {
        case 0:
          eligibleCampaigns = [];
          eligibleCampaignsWithStorage = [];
          inEligibleCampaigns = [];
          campaignMapArray = Array.from(campaignMap);
          _i = 0, campaignMapArray_1 = campaignMapArray;
          _c.label = 1;
        case 1:
          if (!(_i < campaignMapArray_1.length)) return [3 /*break*/, 6];
          _a = campaignMapArray_1[_i], featureKey = _a[0], campaigns = _a[1];
          _loop_2 = function (campaign) {
            var storedData, variation;
            return __generator(this, function (_d) {
              switch (_d.label) {
                case 0:
                  return [4 /*yield*/, new StorageDecorator_1.StorageDecorator().getFeatureFromStorage(featureKey, context, storageService, serviceContainer)];
                case 1:
                  storedData = _d.sent();
                  // Check if campaign is stored in storage
                  if (storedData === null || storedData === void 0 ? void 0 : storedData.experimentVariationId) {
                    if (storedData.experimentKey && storedData.experimentKey === campaign.getKey()) {
                      variation = (0, CampaignUtil_1.getVariationFromCampaignKey)(serviceContainer.getSettings(), storedData.experimentKey, storedData.experimentVariationId);
                      if (variation) {
                        serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.MEG_CAMPAIGN_FOUND_IN_STORAGE, {
                          campaignKey: storedData.experimentKey,
                          userId: context.getId()
                        }));
                        if (eligibleCampaignsWithStorage.findIndex(function (item) {
                          return item.key === campaign.getKey();
                        }) === -1) {
                          eligibleCampaignsWithStorage.push(campaign);
                        }
                        return [2 /*return*/, "continue"];
                      }
                    }
                  }
                  return [4 /*yield*/, new CampaignDecisionService_1.CampaignDecisionService().getPreSegmentationDecision(new CampaignModel_1.CampaignModel().modelFromDictionary(campaign), context, serviceContainer)];
                case 2:
                  // Check if user is eligible for the campaign
                  if (_d.sent() && new CampaignDecisionService_1.CampaignDecisionService().isUserPartOfCampaign(context, campaign, serviceContainer)) {
                    serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.MEG_CAMPAIGN_ELIGIBLE, {
                      campaignKey: campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.AB ? campaign.getKey() : campaign.getName() + '_' + campaign.getRuleKey(),
                      userId: context.getId()
                    }));
                    eligibleCampaigns.push(campaign);
                    return [2 /*return*/, "continue"];
                  }
                  inEligibleCampaigns.push(campaign);
                  return [2 /*return*/];
              }
            });
          };
          _b = 0, campaigns_1 = campaigns;
          _c.label = 2;
        case 2:
          if (!(_b < campaigns_1.length)) return [3 /*break*/, 5];
          campaign = campaigns_1[_b];
          return [5 /*yield**/, _loop_2(campaign)];
        case 3:
          _c.sent();
          _c.label = 4;
        case 4:
          _b++;
          return [3 /*break*/, 2];
        case 5:
          _i++;
          return [3 /*break*/, 1];
        case 6:
          return [2 /*return*/, Promise.resolve({
            eligibleCampaigns: eligibleCampaigns,
            eligibleCampaignsWithStorage: eligibleCampaignsWithStorage,
            inEligibleCampaigns: inEligibleCampaigns
          })];
      }
    });
  });
};
/**
 * Evaluates the eligible campaigns and determines the winner campaign based on the provided settings, feature key, eligible campaigns, eligible campaigns with storage, group ID, and context.
 *
 * @param serviceContainer - The service container instance.
 * @param featureKey - The key of the feature.
 * @param eligibleCampaigns - An array of eligible campaigns.
 * @param eligibleCampaignsWithStorage - An array of eligible campaigns with storage.
 * @param groupId - The ID of the group.
 * @param context - The context model.
 * @returns A promise that resolves to the winner campaign.
 */
var _findWinnerCampaignAmongEligibleCampaigns = function (serviceContainer, featureKey, eligibleCampaigns, eligibleCampaignsWithStorage, groupId, context, storageService) {
  return __awaiter(void 0, void 0, void 0, function () {
    var winnerCampaign, campaignIds, megAlgoNumber;
    var _a, _b;
    return __generator(this, function (_c) {
      winnerCampaign = null;
      campaignIds = (0, CampaignUtil_1.getCampaignIdsFromFeatureKey)(serviceContainer.getSettings(), featureKey);
      megAlgoNumber = !(0, DataTypeUtil_1.isUndefined)((_b = (_a = serviceContainer.getSettings()) === null || _a === void 0 ? void 0 : _a.getGroups()[groupId]) === null || _b === void 0 ? void 0 : _b.et) ? serviceContainer.getSettings().getGroups()[groupId].et : constants_1.Constants.RANDOM_ALGO;
      // if eligibleCampaignsWithStorage has only one campaign, then that campaign is the winner
      if (eligibleCampaignsWithStorage.length === 1) {
        winnerCampaign = eligibleCampaignsWithStorage[0];
        serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.MEG_WINNER_CAMPAIGN, {
          campaignKey: eligibleCampaignsWithStorage[0].getType() === CampaignTypeEnum_1.CampaignTypeEnum.AB ? eligibleCampaignsWithStorage[0].getKey() : eligibleCampaignsWithStorage[0].getName() + '_' + eligibleCampaignsWithStorage[0].getRuleKey(),
          groupId: groupId,
          userId: context.getId(),
          algo: ''
        }));
      } else if (eligibleCampaignsWithStorage.length > 1 && megAlgoNumber === constants_1.Constants.RANDOM_ALGO) {
        // if eligibleCampaignsWithStorage has more than one campaign and algo is random, then find the winner using random algo
        winnerCampaign = _normalizeWeightsAndFindWinningCampaign(serviceContainer, eligibleCampaignsWithStorage, context, campaignIds, groupId, storageService);
      } else if (eligibleCampaignsWithStorage.length > 1) {
        // if eligibleCampaignsWithStorage has more than one campaign and algo is not random, then find the winner using advanced algo
        winnerCampaign = _getCampaignUsingAdvancedAlgo(serviceContainer, eligibleCampaignsWithStorage, context, campaignIds, groupId, storageService);
      }
      if (eligibleCampaignsWithStorage.length === 0) {
        if (eligibleCampaigns.length === 1) {
          winnerCampaign = eligibleCampaigns[0];
          serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.MEG_WINNER_CAMPAIGN, {
            campaignKey: eligibleCampaigns[0].getType() === CampaignTypeEnum_1.CampaignTypeEnum.AB ? eligibleCampaigns[0].getKey() : eligibleCampaigns[0].getName() + '_' + eligibleCampaigns[0].getRuleKey(),
            groupId: groupId,
            userId: context.getId(),
            algo: ''
          }));
        } else if (eligibleCampaigns.length > 1 && megAlgoNumber === constants_1.Constants.RANDOM_ALGO) {
          winnerCampaign = _normalizeWeightsAndFindWinningCampaign(serviceContainer, eligibleCampaigns, context, campaignIds, groupId, storageService);
        } else if (eligibleCampaigns.length > 1) {
          winnerCampaign = _getCampaignUsingAdvancedAlgo(serviceContainer, eligibleCampaigns, context, campaignIds, groupId, storageService);
        }
      }
      return [2 /*return*/, winnerCampaign];
    });
  });
};
/**
 * Normalizes the weights of shortlisted campaigns and determines the winning campaign using random allocation.
 *
 * @param serviceContainer - The service container instance.
 * @param shortlistedCampaigns - An array of shortlisted campaigns.
 * @param context - The context model.
 * @param calledCampaignIds - An array of campaign IDs that have been called.
 * @param groupId - The ID of the group.
 * @param storageService - The storage service.
 * @returns The winning campaign or null if none is found.
 */
var _normalizeWeightsAndFindWinningCampaign = function (serviceContainer, shortlistedCampaigns, context, calledCampaignIds, groupId, storageService) {
  // Normalize the weights of all the shortlisted campaigns
  shortlistedCampaigns.forEach(function (campaign) {
    campaign.weight = Math.round(100 / shortlistedCampaigns.length * 10000) / 10000;
  });
  // make shortlistedCampaigns as array of VariationModel
  shortlistedCampaigns = shortlistedCampaigns.map(function (campaign) {
    return new VariationModel_1.VariationModel().modelFromDictionary(campaign);
  });
  // re-distribute the traffic for each camapign
  (0, CampaignUtil_1.setCampaignAllocation)(shortlistedCampaigns);
  var winnerCampaign = new CampaignDecisionService_1.CampaignDecisionService().getVariation(shortlistedCampaigns, new decision_maker_1.DecisionMaker().calculateBucketValue((0, CampaignUtil_1.getBucketingSeed)(context.getBucketingSeed() || context.getId(), undefined, groupId)));
  serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.MEG_WINNER_CAMPAIGN, {
    campaignKey: winnerCampaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.AB ? winnerCampaign.getKey() : winnerCampaign.getKey() + '_' + winnerCampaign.getRuleKey(),
    groupId: groupId,
    userId: context.getId(),
    algo: 'using random algorithm'
  }));
  if (winnerCampaign) {
    new StorageDecorator_1.StorageDecorator().setDataInStorage({
      featureKey: "".concat(constants_1.Constants.META_MEG_KEY).concat(groupId),
      context: context,
      experimentId: winnerCampaign.getId(),
      experimentKey: winnerCampaign.getKey(),
      experimentVariationId: winnerCampaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE ? winnerCampaign.getVariations()[0].getId() : -1
    }, storageService, serviceContainer);
    if (calledCampaignIds.includes(winnerCampaign.getId())) {
      return winnerCampaign;
    }
  }
  return null;
};
/**
 * Advanced algorithm to find the winning campaign based on priority order and weighted random distribution.
 *
 * @param serviceContainer - The service container instance.
 * @param shortlistedCampaigns - An array of shortlisted campaigns.
 * @param context - The context model.
 * @param calledCampaignIds - An array of campaign IDs that have been called.
 * @param groupId - The ID of the group.
 * @param storageService - The storage service.
 * @returns The winning campaign or null if none is found.
 */
var _getCampaignUsingAdvancedAlgo = function (serviceContainer, shortlistedCampaigns, context, calledCampaignIds, groupId, storageService) {
  var winnerCampaign = null;
  var found = false; // flag to check whether winnerCampaign has been found or not and helps to break from the outer loop
  var priorityOrder = !(0, DataTypeUtil_1.isUndefined)(serviceContainer.getSettings().getGroups()[groupId].p) ? serviceContainer.getSettings().getGroups()[groupId].p : {};
  var wt = !(0, DataTypeUtil_1.isUndefined)(serviceContainer.getSettings().getGroups()[groupId].wt) ? serviceContainer.getSettings().getGroups()[groupId].wt : {};
  for (var i = 0; i < priorityOrder.length; i++) {
    for (var j = 0; j < shortlistedCampaigns.length; j++) {
      if (shortlistedCampaigns[j].id == priorityOrder[i]) {
        winnerCampaign = (0, FunctionUtil_1.cloneObject)(shortlistedCampaigns[j]);
        found = true;
        break;
      } else if (shortlistedCampaigns[j].id + '_' + shortlistedCampaigns[j].variations[0].id === priorityOrder[i]) {
        winnerCampaign = (0, FunctionUtil_1.cloneObject)(shortlistedCampaigns[j]);
        found = true;
        break;
      }
    }
    if (found === true) break;
  }
  // If winnerCampaign not found through Priority, then go for weighted Random distribution and for that,
  // Store the list of campaigns (participatingCampaigns) out of shortlistedCampaigns and their corresponding weights present in weightage distribution array (wt)
  if (winnerCampaign === null) {
    var participatingCampaignList = [];
    // iterate over shortlisted campaigns and add weights from the weight array
    for (var i = 0; i < shortlistedCampaigns.length; i++) {
      var campaignId = shortlistedCampaigns[i].id;
      if (!(0, DataTypeUtil_1.isUndefined)(wt[campaignId])) {
        var clonedCampaign = (0, FunctionUtil_1.cloneObject)(shortlistedCampaigns[i]);
        clonedCampaign.weight = wt[campaignId];
        participatingCampaignList.push(clonedCampaign);
      } else if (!(0, DataTypeUtil_1.isUndefined)(wt[campaignId + '_' + shortlistedCampaigns[i].variations[0].id])) {
        var clonedCampaign = (0, FunctionUtil_1.cloneObject)(shortlistedCampaigns[i]);
        clonedCampaign.weight = wt[campaignId + '_' + shortlistedCampaigns[i].variations[0].id];
        participatingCampaignList.push(clonedCampaign);
      }
    }
    /* Finding winner campaign using weighted Distibution :
      1. Re-distribute the traffic by assigning range values for each camapign in particaptingCampaignList
      2. Calculate bucket value for the given userId and groupId
      3. Get the winnerCampaign by checking the Start and End Bucket Allocations of each campaign
    */
    // make participatingCampaignList as array of VariationModel
    participatingCampaignList = participatingCampaignList.map(function (campaign) {
      return new VariationModel_1.VariationModel().modelFromDictionary(campaign);
    });
    (0, CampaignUtil_1.setCampaignAllocation)(participatingCampaignList);
    winnerCampaign = new CampaignDecisionService_1.CampaignDecisionService().getVariation(participatingCampaignList, new decision_maker_1.DecisionMaker().calculateBucketValue((0, CampaignUtil_1.getBucketingSeed)(context.getBucketingSeed() || context.getId(), undefined, groupId)));
  }
  // WinnerCampaign should not be null, in case when winnerCampaign hasn't been found through PriorityOrder and
  // also shortlistedCampaigns and wt array does not have a single campaign id in common
  if (winnerCampaign) {
    serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.MEG_WINNER_CAMPAIGN, {
      campaignKey: winnerCampaign.type === CampaignTypeEnum_1.CampaignTypeEnum.AB ? winnerCampaign.key : winnerCampaign.key + '_' + winnerCampaign.ruleKey,
      groupId: groupId,
      userId: context.getId(),
      algo: 'using advanced algorithm'
    }));
  } else {
    // TODO -- Log the error message
    // LogManager.Instance.info(
    //   buildMessage(InfoLogMessagesEnum.MEG_NO_WINNER_CAMPAIGN, {
    //     groupId,
    //     userId: context.getId(),
    //   }),
    // );
    serviceContainer.getLogManager().info("No winner campaign found for MEG group: ".concat(groupId));
  }
  if (winnerCampaign) {
    new StorageDecorator_1.StorageDecorator().setDataInStorage({
      featureKey: "".concat(constants_1.Constants.META_MEG_KEY).concat(groupId),
      context: context,
      experimentId: winnerCampaign.id,
      experimentKey: winnerCampaign.key,
      experimentVariationId: winnerCampaign.type === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE ? winnerCampaign.variations[0].id : -1
    }, storageService, serviceContainer);
    if (calledCampaignIds.includes(winnerCampaign.id)) {
      return winnerCampaign;
    }
  }
  return null;
};

/***/ }),

/***/ "./dist/server-unpacked/utils/NetworkUtil.js":
/*!***************************************************!*\
  !*** ./dist/server-unpacked/utils/NetworkUtil.js ***!
  \***************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __assign = this && this.__assign || function () {
  __assign = Object.assign || function (t) {
    for (var s, i = 1, n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
    }
    return t;
  };
  return __assign.apply(this, arguments);
};
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.getSettingsPath = getSettingsPath;
exports.getTrackEventPath = getTrackEventPath;
exports.getEventsBaseProperties = getEventsBaseProperties;
exports.applyDaCdnControlFromNetworkResponse = applyDaCdnControlFromNetworkResponse;
exports._getEventBasePayload = _getEventBasePayload;
exports.getTrackUserPayloadData = getTrackUserPayloadData;
exports.getTrackGoalPayloadData = getTrackGoalPayloadData;
exports.getAttributePayloadData = getAttributePayloadData;
exports.getTrackingUsagePayloadData = getTrackingUsagePayloadData;
exports.sendPostApiRequest = sendPostApiRequest;
exports.sendPanicCollectHeartbeatRequest = sendPanicCollectHeartbeatRequest;
exports.getMessagingEventPayload = getMessagingEventPayload;
exports.getSDKInitEventPayload = getSDKInitEventPayload;
exports.getSDKUsageStatsEventPayload = getSDKUsageStatsEventPayload;
exports.getDebuggerEventPayload = getDebuggerEventPayload;
exports.sendEvent = sendEvent;
exports.createNetWorkAndRetryDebugEvent = createNetWorkAndRetryDebugEvent;
exports.createHoldoutPayload = createHoldoutPayload;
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
var FunctionUtil_1 = __webpack_require__(/*! ./FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
var UuidUtil_1 = __webpack_require__(/*! ./UuidUtil */ "./dist/server-unpacked/utils/UuidUtil.js");
var constants_1 = __webpack_require__(/*! ../constants */ "./dist/server-unpacked/constants/index.js");
var HeadersEnum_1 = __webpack_require__(/*! ../enums/HeadersEnum */ "./dist/server-unpacked/enums/HeadersEnum.js");
var HttpMethodEnum_1 = __webpack_require__(/*! ../enums/HttpMethodEnum */ "./dist/server-unpacked/enums/HttpMethodEnum.js");
var UrlEnum_1 = __webpack_require__(/*! ../enums/UrlEnum */ "./dist/server-unpacked/enums/UrlEnum.js");
var log_messages_1 = __webpack_require__(/*! ../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var logger_1 = __webpack_require__(/*! ../packages/logger */ "./dist/server-unpacked/packages/logger/index.js");
var network_layer_1 = __webpack_require__(/*! ../packages/network-layer */ "./dist/server-unpacked/packages/network-layer/index.js");
var DataTypeUtil_1 = __webpack_require__(/*! ./DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var LogMessageUtil_1 = __webpack_require__(/*! ./LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
var PromiseUtil_1 = __webpack_require__(/*! ./PromiseUtil */ "./dist/server-unpacked/utils/PromiseUtil.js");
var EventEnum_1 = __webpack_require__(/*! ../enums/EventEnum */ "./dist/server-unpacked/enums/EventEnum.js");
var DebuggerCategoryEnum_1 = __webpack_require__(/*! ../enums/DebuggerCategoryEnum */ "./dist/server-unpacked/enums/DebuggerCategoryEnum.js");
var DebuggerServiceUtil_1 = __webpack_require__(/*! ./DebuggerServiceUtil */ "./dist/server-unpacked/utils/DebuggerServiceUtil.js");
var ApiEnum_1 = __webpack_require__(/*! ../enums/ApiEnum */ "./dist/server-unpacked/enums/ApiEnum.js");
var CampaignTypeEnum_1 = __webpack_require__(/*! ../enums/CampaignTypeEnum */ "./dist/server-unpacked/enums/CampaignTypeEnum.js");
var SDKMetaUtil_1 = __webpack_require__(/*! ./SDKMetaUtil */ "./dist/server-unpacked/utils/SDKMetaUtil.js");
/**
 * Constructs the settings path with API key and account ID.
 * @param {string} sdkKey - The API key.
 * @param {any} accountId - The account identifier.
 * @returns {Record<string, dynamic>} - The settings path including API key, random number, and account ID.
 */
function getSettingsPath(sdkKey, accountId) {
  var path = {
    i: "".concat(sdkKey),
    // Inject API key
    r: Math.random(),
    // Random number for cache busting
    a: accountId // Account ID
  };
  return path;
}
/**
 * Constructs the tracking path for an event.
 * @param {string} event - The event type.
 * @param {string} accountId - The account identifier.
 * @param {string} userId - The user identifier.
 * @returns {Record<string, dynamic>} - The tracking path for the event.
 */
function getTrackEventPath(event, accountId, userId) {
  var path = {
    event_type: event,
    // Type of the event
    account_id: accountId,
    // Account ID
    uId: userId,
    // User ID
    u: (0, UuidUtil_1.getUUID)(userId, accountId),
    // UUID generated for the user
    sdk: SDKMetaUtil_1.SDKMetaUtil.getInstance().getSdkName(),
    // SDK name constant
    'sdk-v': SDKMetaUtil_1.SDKMetaUtil.getInstance().getVersion(),
    // SDK version
    random: (0, FunctionUtil_1.getRandomNumber)(),
    // Random number for uniqueness
    ap: constants_1.Constants.PLATFORM,
    // Application platform
    sId: (0, FunctionUtil_1.getCurrentUnixTimestamp)(),
    // Session ID
    ed: JSON.stringify({
      p: 'server'
    }) // Additional encoded data
  };
  return path;
}
/**
 * Builds generic properties for different tracking calls required by Wingify servers.
 * @param {SettingsService} settingsService - The settings service instance.
 * @param {String} eventName
 * @param {String} visitorUserAgent - The visitor user agent.
 * @param {String} ipAddress - The visitor IP address.
 * @param {Boolean} isUsageStatsEvent - Whether the event is a usage stats event.
 * @param {Number} usageStatsAccountId - The usage stats account ID.
 * @returns {Record<string, any>} - The properties for the event.
 */
function getEventsBaseProperties(settingsService, eventName, visitorUserAgent, ipAddress, isUsageStatsEvent, usageStatsAccountId) {
  if (visitorUserAgent === void 0) {
    visitorUserAgent = '';
  }
  if (ipAddress === void 0) {
    ipAddress = '';
  }
  if (isUsageStatsEvent === void 0) {
    isUsageStatsEvent = false;
  }
  if (usageStatsAccountId === void 0) {
    usageStatsAccountId = null;
  }
  var properties = Object.assign({
    en: eventName,
    a: settingsService.accountId.toString(),
    eTime: (0, FunctionUtil_1.getCurrentUnixTimestampInMillis)(),
    random: (0, FunctionUtil_1.getRandomNumber)(),
    p: 'FS',
    visitor_ua: visitorUserAgent,
    visitor_ip: ipAddress,
    sn: SDKMetaUtil_1.SDKMetaUtil.getInstance().getSdkName(),
    sv: SDKMetaUtil_1.SDKMetaUtil.getInstance().getVersion()
  });
  properties.env = settingsService.sdkKey;
  if (isUsageStatsEvent) {
    // set account id for internal usage stats event
    properties.a = usageStatsAccountId;
  }
  // if browser environment, then add the user agent and ip address to the properties
  if (typeof window !== 'undefined') {
    // use typeof check so referencing `window` stays safe in non-browser environments
    // add the dh (default header) to the properties
    // true means - ignore custom ua and ip address and fetch it from http request
    properties.dh = 1;
  }
  return properties;
}
function isHttpSuccessStatus(statusCode) {
  return statusCode >= 200 && statusCode < 300;
}
/**
 * Reads DaCDN panic / force-refresh fields from a successful collect or batch-events response and updates SDK control state.
 *
 * @param serviceContainer - Application service locator holding panic/refresh control and the forced-refresh handler.
 * @param data - Parsed response body; ignored unless it is a plain object.
 * @param statusCode - HTTP status; control fields apply only on success (2xx).
 * @returns void
 */
function applyDaCdnControlFromNetworkResponse(serviceContainer, data, statusCode) {
  if (!isHttpSuccessStatus(statusCode)) {
    return;
  }
  var parsedData = data;
  if (typeof data === 'string') {
    if (data.trim().length === 0) {
      // Empty response means no active panic mode or force refresh.
      parsedData = {};
    } else {
      try {
        parsedData = JSON.parse(data);
      } catch (e) {
        // Not a valid JSON string, cannot be a control payload.
        return;
      }
    }
  }
  var controlService = serviceContainer.getPanicModeForcedRefreshControlService();
  // Apply the collect control payload.
  var result = controlService.applyCollectControlPayload(parsedData);
  if (!result.shouldTriggerForceRefresh || !controlService.tryStartRefresh()) {
    return;
  }
  // Get the force refresh handler.
  var handler = serviceContainer.getForceRefreshHandler();
  if (handler) {
    void Promise.resolve(handler(result.isRefreshFromPanicClear)).finally(function () {
      return controlService.finishRefresh(result.isRefreshFromPanicClear);
    });
  } else {
    controlService.finishRefresh(result.isRefreshFromPanicClear);
  }
}
/**
 * Builds generic payload required by all the different tracking calls.
 * @param {SettingsService} settingsService - The settings service instance.
 * @param {String} userId     user id
 * @param {String} eventName  event name
 * @param {String} visitorUserAgent - The visitor user agent.
 * @param {String} ipAddress - The visitor IP address.
 * @param {Boolean} isUsageStatsEvent - Whether the event is a usage stats event.
 * @param {Number} usageStatsAccountId - The usage stats account ID.
 * @param {Boolean} shouldGenerateUUID - Whether to generate a UUID.
 * @returns {Record<string, any>} - The payload for the event.
 */
function _getEventBasePayload(settingsService, userId, eventName, visitorUserAgent, ipAddress, isUsageStatsEvent, usageStatsAccountId, shouldGenerateUUID) {
  if (visitorUserAgent === void 0) {
    visitorUserAgent = '';
  }
  if (ipAddress === void 0) {
    ipAddress = '';
  }
  if (isUsageStatsEvent === void 0) {
    isUsageStatsEvent = false;
  }
  if (usageStatsAccountId === void 0) {
    usageStatsAccountId = null;
  }
  if (shouldGenerateUUID === void 0) {
    shouldGenerateUUID = true;
  }
  var accountId = settingsService.accountId;
  if (isUsageStatsEvent) {
    // set account id for internal usage stats event
    accountId = usageStatsAccountId;
  }
  var uuid;
  if (shouldGenerateUUID) {
    uuid = (0, UuidUtil_1.getUUID)(userId.toString(), accountId.toString());
  } else {
    uuid = userId.toString();
  }
  var props = {
    vwo_sdkName: SDKMetaUtil_1.SDKMetaUtil.getInstance().getSdkName(),
    vwo_sdkVersion: SDKMetaUtil_1.SDKMetaUtil.getInstance().getVersion()
  };
  if (!isUsageStatsEvent) {
    // set env key for standard sdk events
    props.vwo_envKey = settingsService.sdkKey;
  }
  var properties = {
    d: {
      msgId: "".concat(uuid, "-").concat((0, FunctionUtil_1.getCurrentUnixTimestampInMillis)()),
      visId: uuid,
      sessionId: (0, FunctionUtil_1.getCurrentUnixTimestamp)(),
      visitor_ua: visitorUserAgent,
      visitor_ip: ipAddress,
      event: {
        props: props,
        name: eventName,
        time: (0, FunctionUtil_1.getCurrentUnixTimestampInMillis)()
      }
    }
  };
  if (!isUsageStatsEvent) {
    // set visitor props for standard sdk events
    properties.d.visitor = {
      props: {
        vwo_fs_environment: settingsService.sdkKey
      }
    };
  }
  return properties;
}
/**
 * Builds payload to track the visitor.
 * @param {ServiceContainer} serviceContainer - The service container instance.
 * @param {String} eventName - The name of the event.
 * @param {Number} campaignId - The campaign ID.
 * @param {Number} variationId - The variation ID.
 * @param {ContextModel} context - The context model instance.
 * @returns {Record<string, any>} - The payload for the event.
 */
function getTrackUserPayloadData(serviceContainer, eventName, campaignId, variationId, context) {
  var userId = context.getId();
  var visitorUserAgent = context.getUserAgent();
  var ipAddress = context.getIpAddress();
  var customVariables = context.getCustomVariables();
  var postSegmentationVariables = context.getPostSegmentationVariables();
  var properties = _getEventBasePayload(serviceContainer.getSettingsService(), userId, eventName, visitorUserAgent, ipAddress);
  if (context.getSessionId() !== 0) {
    properties.d.sessionId = context.getSessionId();
  }
  // if uuid is present in the context, use it, otherwise generate a new one
  if (context.getUuid()) {
    properties.d.msgId = "".concat(context.getUuid(), "-").concat((0, FunctionUtil_1.getCurrentUnixTimestampInMillis)());
    properties.d.visId = context.getUuid();
  }
  properties.d.event.props.id = campaignId;
  properties.d.event.props.variation = variationId;
  properties.d.event.props.isFirst = 1;
  // Add post-segmentation variables if they exist in custom variables
  if (postSegmentationVariables && postSegmentationVariables.length > 0 && customVariables && Object.keys(customVariables).length > 0) {
    for (var _i = 0, postSegmentationVariables_1 = postSegmentationVariables; _i < postSegmentationVariables_1.length; _i++) {
      var key = postSegmentationVariables_1[_i];
      if (customVariables[key]) {
        properties.d.visitor.props[key] = customVariables[key];
      }
    }
  }
  // Add IP address as a standard attribute if available
  if (ipAddress) {
    properties.d.visitor.props.ip = ipAddress;
  }
  serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.IMPRESSION_FOR_TRACK_USER, {
    accountId: serviceContainer.getSettingsService().accountId.toString(),
    userId: userId,
    campaignId: campaignId
  }));
  return properties;
}
/**
 * Constructs the payload data for tracking goals with custom event properties.
 * @param {ServiceContainer} serviceContainer - The service container instance.
 * @param {string} eventName - Name of the event.
 * @param {any} eventProperties - Custom properties for the event.
 * @param {ContextModel} context - The context model instance.
 * @returns {any} - The constructed payload data.
 */
function getTrackGoalPayloadData(serviceContainer, eventName, eventProperties, context) {
  var properties = _getEventBasePayload(serviceContainer.getSettingsService(), context.getId(), eventName, context.getUserAgent(), context.getIpAddress());
  if (context.getSessionId() !== 0) {
    properties.d.sessionId = context.getSessionId();
  }
  // if uuid is present in the context, use it, otherwise generate a new one
  if (context.getUuid()) {
    properties.d.msgId = "".concat(context.getUuid(), "-").concat((0, FunctionUtil_1.getCurrentUnixTimestampInMillis)());
    properties.d.visId = context.getUuid();
  }
  properties.d.event.props.isCustomEvent = true; // Mark as a custom event
  properties.d.event.props.variation = 1; // Temporary value for variation
  properties.d.event.props.id = 1; // Temporary value for ID
  // Add custom event properties if provided
  if (eventProperties && (0, DataTypeUtil_1.isObject)(eventProperties) && Object.keys(eventProperties).length > 0) {
    for (var prop in eventProperties) {
      properties.d.event.props[prop] = eventProperties[prop];
    }
  }
  serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.IMPRESSION_FOR_TRACK_GOAL, {
    eventName: eventName,
    accountId: serviceContainer.getSettingsService().accountId.toString(),
    userId: context.getId()
  }));
  return properties;
}
/**
 * Constructs the payload data for syncing multiple visitor attributes.
 * @param {ServiceContainer} serviceContainer - The service container instance.
 * @param {string} eventName - Event name.
 * @param {Record<string, any>} attributes - Key-value map of attributes.
 * @param {ContextModel} context - The context model instance.
 * @returns {Record<string, any>} - Payload object to be sent in the request.
 */
function getAttributePayloadData(serviceContainer, eventName, attributes, context) {
  var properties = _getEventBasePayload(serviceContainer.getSettingsService(), context.getId(), eventName, context.getUserAgent(), context.getIpAddress());
  if (context.getSessionId() !== 0) {
    properties.d.sessionId = context.getSessionId();
  }
  // if uuid is present in the context, use it, otherwise generate a new one
  if (context.getUuid()) {
    properties.d.msgId = "".concat(context.getUuid(), "-").concat((0, FunctionUtil_1.getCurrentUnixTimestampInMillis)());
    properties.d.visId = context.getUuid();
  }
  properties.d.event.props.isCustomEvent = true; // Mark as a custom event
  properties.d.event.props[constants_1.Constants.FS_ENVIRONMENT_KEY] = serviceContainer.getSettingsService().sdkKey; // Set environment key
  // Iterate over the attributes map and append to the visitor properties
  for (var _i = 0, _a = Object.entries(attributes); _i < _a.length; _i++) {
    var _b = _a[_i],
      key = _b[0],
      value = _b[1];
    properties.d.visitor.props[key] = value;
  }
  serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.IMPRESSION_FOR_SYNC_VISITOR_PROP, {
    eventName: eventName,
    accountId: serviceContainer.getSettingsService().accountId.toString(),
    userId: context.getId()
  }));
  return properties;
}
/**
 * Constructs the payload data for usage tracking call.
 * Sent to server when a user is evaluated via getFlag() but no variationShown
 * event is dispatched by the SDK (i.e., decision served from storage cache or
 * flag evaluation returned false with no holdout impression already fired).
 *
 * Payload contains only user identity + session + SDK metadata.
 * There is NO campaignId or variationId — this is a pure user-evaluation signal.
 *
 * @param {ServiceContainer} serviceContainer - The service container instance.
 * @param {ContextModel} context - The context model instance.
 * @returns {Record<string, any>} - The usage tracking payload.
 */
function getTrackingUsagePayloadData(serviceContainer, context) {
  var userId = context.getId();
  var properties = _getEventBasePayload(serviceContainer.getSettingsService(), userId, EventEnum_1.EventEnum.USER_EVALUATED, context.getUserAgent(), context.getIpAddress());
  if (context.getSessionId() !== 0) {
    properties.d.sessionId = context.getSessionId();
  }
  // if uuid is present in the context, use it, otherwise generate a new one
  if (context.getUuid()) {
    properties.d.msgId = "".concat(context.getUuid(), "-").concat((0, FunctionUtil_1.getCurrentUnixTimestampInMillis)());
    properties.d.visId = context.getUuid();
  }
  serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.IMPRESSION_FOR_TRACKING_USAGE, {
    accountId: serviceContainer.getSettingsService().accountId.toString(),
    userId: userId
  }));
  return properties;
}
/**
 * Sends a POST API request with the specified properties and payload.
 * @param {ServiceContainer} serviceContainer - The service container instance.
 * @param {any} properties - Properties for the request.
 * @param {any} payload - Payload for the request.
 * @param {string} userId - User ID.
 */
function sendPostApiRequest(serviceContainer_1, properties_1, payload_1, userId_1) {
  return __awaiter(this, arguments, void 0, function (serviceContainer, properties, payload, userId, eventProperties, campaignInfo) {
    var retryConfig, isGatewayServiceConfigured, headers, userAgent, ipAddress, request, apiName, extraDataForMessage;
    var _a;
    if (eventProperties === void 0) {
      eventProperties = {};
    }
    if (campaignInfo === void 0) {
      campaignInfo = {};
    }
    return __generator(this, function (_b) {
      switch (_b.label) {
        case 0:
          retryConfig = serviceContainer.getNetworkManager().getRetryConfig();
          isGatewayServiceConfigured = Boolean((_a = serviceContainer.getWingifyOptions()) === null || _a === void 0 ? void 0 : _a.gatewayService);
          headers = {};
          userAgent = payload.d.visitor_ua;
          ipAddress = payload.d.visitor_ip;
          // Set headers if available
          if (userAgent) headers[HeadersEnum_1.HeadersEnum.USER_AGENT] = userAgent;
          if (ipAddress) headers[HeadersEnum_1.HeadersEnum.IP] = ipAddress;
          request = new network_layer_1.RequestModel(serviceContainer.getSettingsService().getCollectionHostname(), HttpMethodEnum_1.HttpMethodEnum.POST, serviceContainer.getUpdatedEndpointWithCollectionPrefix(UrlEnum_1.UrlEnum.EVENTS, isGatewayServiceConfigured), properties, payload, headers, serviceContainer.getSettingsService().protocol, serviceContainer.getSettingsService().port, retryConfig);
          request.setEventName(properties.en);
          request.setUuid(payload.d.visId);
          if (properties.en === EventEnum_1.EventEnum.VARIATION_SHOWN) {
            apiName = ApiEnum_1.ApiEnum.GET_FLAG;
            if (campaignInfo.campaignType === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT || campaignInfo.campaignType === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE) {
              extraDataForMessage = "feature: ".concat(campaignInfo.featureKey, ", rule: ").concat(campaignInfo.variationName);
            } else {
              extraDataForMessage = "feature: ".concat(campaignInfo.featureKey, ", rule: ").concat(campaignInfo.campaignKey, " and variation: ").concat(campaignInfo.variationName);
            }
            request.setCampaignId(payload.d.event.props.id);
          } else if (properties.en != EventEnum_1.EventEnum.VARIATION_SHOWN) {
            if (properties.en === EventEnum_1.EventEnum.SYNC_VISITOR_PROP) {
              apiName = ApiEnum_1.ApiEnum.SET_ATTRIBUTE;
              extraDataForMessage = apiName;
            } else if (properties.en !== EventEnum_1.EventEnum.DEBUGGER_EVENT && properties.en !== EventEnum_1.EventEnum.LOG_EVENT && properties.en !== EventEnum_1.EventEnum.LOG_EVENT && properties.en !== EventEnum_1.EventEnum.COLLECT_CONTROL_PING) {
              apiName = ApiEnum_1.ApiEnum.TRACK_EVENT;
              extraDataForMessage = "event: ".concat(properties.en);
            }
            if (Object.keys(eventProperties).length > 0) {
              request.setEventProperties(eventProperties);
            }
          }
          return [4 /*yield*/, serviceContainer.getNetworkManager().post(request).then(function (response) {
            applyDaCdnControlFromNetworkResponse(serviceContainer, response.getData(), response.getStatusCode());
            // if attempt is more than 0
            if (response.getTotalAttempts() > 0) {
              var debugEventProps = createNetWorkAndRetryDebugEvent(response, payload, apiName, extraDataForMessage);
              debugEventProps.uuid = request.getUuid();
              // send debug event
              (0, DebuggerServiceUtil_1.sendDebugEventToWingify)(serviceContainer, debugEventProps);
            }
            serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.NETWORK_CALL_SUCCESS, {
              event: properties.en,
              endPoint: UrlEnum_1.UrlEnum.EVENTS,
              accountId: serviceContainer.getSettingsService().accountId.toString(),
              userId: userId,
              uuid: payload.d.visId
            }));
          }).catch(function (err) {
            var debugEventProps = createNetWorkAndRetryDebugEvent(err, payload, apiName, extraDataForMessage);
            debugEventProps.uuid = request.getUuid();
            (0, DebuggerServiceUtil_1.sendDebugEventToWingify)(serviceContainer, debugEventProps);
            serviceContainer.getLogManager().errorLog('NETWORK_CALL_FAILED', {
              method: HttpMethodEnum_1.HttpMethodEnum.POST,
              err: (0, FunctionUtil_1.getFormattedErrorMessage)(err)
            }, {}, false);
          })];
        case 1:
          _b.sent();
          return [2 /*return*/];
      }
    });
  });
}
/**
 * Sends a minimal collect during panic so DaCDN can return updated panic / refresh control in the response.
 *
 * @param serviceContainer - SDK services used to POST the control ping.
 * @param pulseContext - Visitor identity fields forwarded into the collect payload.
 * @returns Promise resolved when the network dispatch completes (errors are logged inside the client layer).
 */
function sendPanicCollectHeartbeatRequest(serviceContainer, pulseContext) {
  return __awaiter(this, void 0, void 0, function () {
    var settingsService, visitorUserAgent, visitorIp, properties, payload;
    return __generator(this, function (_a) {
      switch (_a.label) {
        case 0:
          settingsService = serviceContainer.getSettingsService();
          visitorUserAgent = '';
          visitorIp = '';
          properties = getEventsBaseProperties(settingsService, EventEnum_1.EventEnum.COLLECT_CONTROL_PING, visitorUserAgent, visitorIp);
          payload = _getEventBasePayload(settingsService, pulseContext.uuid, EventEnum_1.EventEnum.COLLECT_CONTROL_PING, visitorUserAgent, visitorIp, false, null, false);
          if (pulseContext.sessionId !== undefined && pulseContext.sessionId !== null) {
            payload.d.sessionId = pulseContext.sessionId;
          }
          return [4 /*yield*/, sendPostApiRequest(serviceContainer, properties, payload, pulseContext.id, {}, {})];
        case 1:
          _a.sent();
          return [2 /*return*/];
      }
    });
  });
}
/**
 * Constructs the payload for a messaging event.
 * @param {SettingsService} settingsService - The settings service instance.
 * @param messageType - The type of the message.
 * @param message - The message to send.
 * @param eventName - The name of the event.
 * @returns The constructed payload.
 */
function getMessagingEventPayload(settingsService, messageType, message, eventName, extraData) {
  if (extraData === void 0) {
    extraData = {};
  }
  var userId = settingsService.accountId + '_' + settingsService.sdkKey;
  var properties = _getEventBasePayload(settingsService, userId, eventName);
  properties.d.event.props[constants_1.Constants.FS_ENVIRONMENT_KEY] = settingsService.sdkKey; // Set environment key
  properties.d.event.props.product = constants_1.Constants.PRODUCT_NAME;
  var data = {
    type: messageType,
    content: {
      title: message,
      dateTime: (0, FunctionUtil_1.getCurrentUnixTimestampInMillis)()
    },
    metaInfo: __assign({}, extraData)
  };
  properties.d.event.props.data = data;
  return properties;
}
/**
 * Constructs the payload for init called event.
 * @param {SettingsService} settingsService - The settings service instance.
 * @param eventName - The name of the event.
 * @returns The constructed payload with required fields.
 */
function getSDKInitEventPayload(settingsService, eventName) {
  var userId = settingsService.accountId + '_' + settingsService.sdkKey;
  var properties = _getEventBasePayload(settingsService, userId, eventName);
  // Set the required fields as specified
  properties.d.event.props[constants_1.Constants.FS_ENVIRONMENT_KEY] = settingsService.sdkKey;
  properties.d.event.props.product = constants_1.Constants.PRODUCT_NAME;
  var data = {
    isSDKInitialized: true
  };
  properties.d.event.props.data = data;
  return properties;
}
/**
 * Constructs the payload for sdk usage stats event.
 * @param {SettingsService} settingsService - The settings service instance.
 * @param eventName - The name of the event.
 * @param settingsFetchTime - Time taken to fetch settings in milliseconds.
 * @param sdkInitTime - Time taken to initialize the SDK in milliseconds.
 * @returns The constructed payload with required fields.
 */
function getSDKUsageStatsEventPayload(settingsService, eventName, usageStatsAccountId, usageStatsUtil, settingsFetchTime, sdkInitTime, initConfig) {
  var userId = settingsService.accountId + '_' + settingsService.sdkKey;
  var properties = _getEventBasePayload(settingsService, userId, eventName, '', '', true, usageStatsAccountId);
  // Set the required fields as specified
  properties.d.event.props.product = constants_1.Constants.PRODUCT_NAME;
  properties.d.event.props.vwoMeta = usageStatsUtil.getUsageStats();
  var data = {
    settingsFetchTime: settingsFetchTime,
    sdkInitTime: sdkInitTime,
    initConfig: initConfig
  };
  properties.d.event.props.data = data;
  return properties;
}
/**
 * Constructs the payload for debugger event.
 * @param {SettingsService} settingsService - The settings service instance.
 * @param eventProps - The properties for the event.
 * @returns The constructed payload.
 */
function getDebuggerEventPayload(settingsService, eventProps) {
  if (eventProps === void 0) {
    eventProps = {};
  }
  var uuid;
  var accountId = settingsService.accountId.toString();
  var sdkKey = settingsService.sdkKey;
  // generate uuid if not present
  if (!eventProps.uuid) {
    uuid = (0, UuidUtil_1.getUUID)(accountId + '_' + sdkKey, accountId);
    eventProps.uuid = uuid;
  } else {
    uuid = eventProps.uuid;
  }
  // create standard event payload
  var properties = _getEventBasePayload(settingsService, uuid, EventEnum_1.EventEnum.DEBUGGER_EVENT, '', '', false, null, false);
  properties.d.event.props = {};
  // add session id to the event props if not present
  if (eventProps.sId) {
    properties.d.sessionId = eventProps.sId;
  } else {
    eventProps.sId = properties.d.sessionId;
  }
  // add a safety check for apiName
  if (!eventProps.an) {
    eventProps.an = EventEnum_1.EventEnum.DEBUGGER_EVENT;
  }
  // add all debugger props inside vwoMeta
  properties.d.event.props.vwoMeta = __assign(__assign({}, eventProps), {
    a: settingsService.accountId.toString(),
    product: constants_1.Constants.PRODUCT_NAME,
    sn: SDKMetaUtil_1.SDKMetaUtil.getInstance().getSdkName(),
    sv: SDKMetaUtil_1.SDKMetaUtil.getInstance().getVersion(),
    'src-v': constants_1.Constants.SDK_NAME + '-' + constants_1.Constants.SDK_VERSION,
    eventId: (0, UuidUtil_1.getRandomUUID)(settingsService.sdkKey)
  });
  return properties;
}
/**
 * Sends an event to Wingify (generic event sender).
 * @param {NetworkManager} networkManager - The network manager instance.
 * @param {SettingsService} settingsService - The settings service instance.
 * @param properties - Query parameters for the request.
 * @param payload - The payload for the request.
 * @param eventName - The name of the event to send.
 * @returns A promise that resolves to the response from the server.
 */
function sendEvent(serviceContainer, properties, payload, eventName) {
  return __awaiter(this, void 0, void 0, function () {
    var deferredObject, isGatewayServiceConfigured, retryConfig, request;
    var _a;
    return __generator(this, function (_b) {
      deferredObject = new PromiseUtil_1.Deferred();
      isGatewayServiceConfigured = Boolean((_a = serviceContainer.getWingifyOptions()) === null || _a === void 0 ? void 0 : _a.gatewayService);
      retryConfig = serviceContainer.getNetworkManager().getRetryConfig();
      // disable retry for event (no retry for generic events)
      if (eventName === EventEnum_1.EventEnum.DEBUGGER_EVENT) retryConfig.shouldRetry = false;
      try {
        request = new network_layer_1.RequestModel(serviceContainer.getSettingsService().getCollectionHostname(), HttpMethodEnum_1.HttpMethodEnum.POST, serviceContainer.getUpdatedEndpointWithCollectionPrefix(UrlEnum_1.UrlEnum.EVENTS, isGatewayServiceConfigured), properties, payload, null, serviceContainer.getSettingsService().protocol, serviceContainer.getSettingsService().port, retryConfig);
        request.setEventName(properties.en);
        // Perform the network POST request
        serviceContainer.getNetworkManager().post(request).then(function (response) {
          // Same as sendPostApiRequest: init / usage-stats / debug responses may carry panicMode / forceRefresh.
          applyDaCdnControlFromNetworkResponse(serviceContainer, response.getData(), response.getStatusCode());
          // Resolve the deferred object with the data from the response
          deferredObject.resolve(response.getData());
        }).catch(function (err) {
          // Reject the deferred object with the error response
          deferredObject.reject(err);
        });
        return [2 /*return*/, deferredObject.promise];
      } catch (err) {
        // Resolve the promise with false as fallback
        deferredObject.resolve(false);
        return [2 /*return*/, deferredObject.promise];
      }
      return [2 /*return*/];
    });
  });
}
/**
 * Creates a network and retry debug event.
 * @param response The response model.
 * @param payload The payload for the request.
 * @param apiName The name of the API.
 * @param extraData Extra data for the message.
 * @param isBatchingDebugEvent Whether the debug event was triggered due to batching.
 * @returns The debug event properties.
 */
function createNetWorkAndRetryDebugEvent(response, payload, apiName, extraData) {
  var _a;
  try {
    // set category, if call got success then category is retry, otherwise network
    var category = DebuggerCategoryEnum_1.DebuggerCategoryEnum.RETRY;
    var msg_t = constants_1.Constants.NETWORK_CALL_SUCCESS_WITH_RETRIES;
    var msg = (0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.NETWORK_CALL_SUCCESS_WITH_RETRIES, {
      extraData: extraData,
      attempts: response.getTotalAttempts(),
      err: (0, FunctionUtil_1.getFormattedErrorMessage)(response.getError())
    });
    var lt = logger_1.LogLevelEnum.INFO.toString();
    if (response.getStatusCode() !== 200) {
      category = DebuggerCategoryEnum_1.DebuggerCategoryEnum.NETWORK;
      msg_t = constants_1.Constants.NETWORK_CALL_FAILURE_AFTER_MAX_RETRIES;
      msg = (0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.NETWORK_CALL_FAILURE_AFTER_MAX_RETRIES, {
        extraData: extraData,
        attempts: response.getTotalAttempts(),
        err: (0, FunctionUtil_1.getFormattedErrorMessage)(response.getError())
      });
      lt = logger_1.LogLevelEnum.ERROR.toString();
    }
    var debugEventProps = {
      cg: category,
      msg_t: msg_t,
      msg: msg,
      lt: lt
    };
    if (apiName) {
      debugEventProps.an = apiName;
    }
    if ((_a = payload === null || payload === void 0 ? void 0 : payload.d) === null || _a === void 0 ? void 0 : _a.sessionId) {
      debugEventProps.sId = payload.d.sessionId;
    } else {
      debugEventProps.sId = (0, FunctionUtil_1.getCurrentUnixTimestamp)();
    }
    return debugEventProps;
  } catch (err) {
    return {
      cg: DebuggerCategoryEnum_1.DebuggerCategoryEnum.NETWORK,
      an: apiName,
      msg_t: 'NETWORK_CALL_FAILED',
      msg: (0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.NETWORK_CALL_FAILED, {
        method: extraData,
        err: (0, FunctionUtil_1.getFormattedErrorMessage)(err)
      }),
      lt: logger_1.LogLevelEnum.ERROR.toString(),
      sId: (0, FunctionUtil_1.getCurrentUnixTimestamp)()
    };
  }
}
/**
 * Creates payload for holdout variation shown event.
 * Similar to getTrackUserPayloadData but specifically for holdouts.
 * @param {SettingsModel} settings - The settings model containing configuration.
 * @param {string} eventName - The event name.
 * @param {number} holdoutId - The holdout ID (used as campaignId).
 * @param {number} variationId - The variation ID (1 if IN holdout, 2 if NOT IN holdout).
 * @param {ContextModel} context - The user context model containing user-specific data.
 * @param {number} featureId - The feature ID.
 * @returns {Record<string, any>} - The holdout payload data.
 */
function createHoldoutPayload(serviceContainer, eventName, holdoutId, variationId, context, featureId) {
  var userId = context.getId();
  var properties = _getEventBasePayload(serviceContainer.getSettingsService(), userId, eventName, context === null || context === void 0 ? void 0 : context.getUserAgent(), context === null || context === void 0 ? void 0 : context.getIpAddress());
  properties.d.event.props.id = holdoutId;
  properties.d.event.props.variation = variationId;
  properties.d.event.props.isFirst = 1;
  properties.d.event.props.fId = featureId;
  return properties;
}

/***/ }),

/***/ "./dist/server-unpacked/utils/PromiseUtil.js":
/*!***************************************************!*\
  !*** ./dist/server-unpacked/utils/PromiseUtil.js ***!
  \***************************************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.Deferred = Deferred;
/**
 * Creates a Deferred object with properties for promise, resolve, and reject.
 * This allows manual control over the resolution and rejection of a promise.
 * @returns {Deferred} The Deferred object with promise, resolve, and reject methods.
 */
function Deferred() {
  var _this = this;
  // Create a new Promise and attach resolve and reject methods to the Deferred object
  this.promise = new Promise(function (resolve, reject) {
    _this.resolve = resolve; // Method to resolve the promise
    _this.reject = reject; // Method to reject the promise
  });
  return this; // Return the Deferred object with attached methods
}

/***/ }),

/***/ "./dist/server-unpacked/utils/PulsePreSegmentationUtil.js":
/*!****************************************************************!*\
  !*** ./dist/server-unpacked/utils/PulsePreSegmentationUtil.js ***!
  \****************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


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
var __assign = this && this.__assign || function () {
  __assign = Object.assign || function (t) {
    for (var s, i = 1, n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
    }
    return t;
  };
  return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.VWO_UUID_COOKIE_NAME = void 0;
exports.dslContainsPulseSurveyKey = dslContainsPulseSurveyKey;
exports.getCampaignPreSegmentationDsl = getCampaignPreSegmentationDsl;
exports.featureHasPulseSurveyPreSegmentation = featureHasPulseSurveyPreSegmentation;
exports.getVwoUuidFromCookie = getVwoUuidFromCookie;
exports.doesConvertedUuidMatchPulseVisitor = doesConvertedUuidMatchPulseVisitor;
exports.isPulseVisitorVerified = isPulseVisitorVerified;
exports.resolvePulsePreSegmentationIdentity = resolvePulsePreSegmentationIdentity;
var CampaignTypeEnum_1 = __webpack_require__(/*! ../enums/CampaignTypeEnum */ "./dist/server-unpacked/enums/CampaignTypeEnum.js");
var log_messages_1 = __webpack_require__(/*! ../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var DataTypeUtil_1 = __webpack_require__(/*! ./DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var HoldoutUtil_1 = __webpack_require__(/*! ./HoldoutUtil */ "./dist/server-unpacked/utils/HoldoutUtil.js");
var LogMessageUtil_1 = __webpack_require__(/*! ./LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
var SurveyDslKey_1 = __webpack_require__(/*! ../packages/segmentation-evaluator/evaluators/SurveyDslKey */ "./dist/server-unpacked/packages/segmentation-evaluator/evaluators/SurveyDslKey.js");
/** SmartCode visitor cookie written once per browser. */
exports.VWO_UUID_COOKIE_NAME = '_vwo_uuid';
/**
 * Recursively returns true when any DSL node is a Pulse survey event key.
 * @param dsl - Campaign/variation/holdout segments object.
 * @returns {boolean} True when a Pulse survey event key is found, false otherwise.
 */
function dslContainsPulseSurveyKey(dsl) {
  if (!(0, DataTypeUtil_1.isObject)(dsl)) {
    return false;
  }
  for (var _i = 0, _a = Object.keys(dsl); _i < _a.length; _i++) {
    var operator = _a[_i];
    if (SurveyDslKey_1.SurveyDslKey.parse(operator)) {
      return true;
    }
    var operand = dsl[operator];
    if ((0, DataTypeUtil_1.isArray)(operand)) {
      for (var _b = 0, operand_1 = operand; _b < operand_1.length; _b++) {
        var subDsl = operand_1[_b];
        if (dslContainsPulseSurveyKey(subDsl)) {
          return true;
        }
      }
    } else if ((0, DataTypeUtil_1.isObject)(operand) && dslContainsPulseSurveyKey(operand)) {
      return true;
    }
  }
  return false;
}
/**
 * Segments live on the campaign for AB, and on variation[0] for rollout/personalize.
 * @param campaign - Linked campaign or rule campaign.
 * @returns {Record<string, dynamic>} Pre-segmentation DSL for the campaign, or an empty object when none is set.
 */
function getCampaignPreSegmentationDsl(campaign) {
  var _a, _b;
  var campaignType = campaign.getType();
  if (campaignType === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT || campaignType === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE) {
    return ((_b = (_a = campaign.getVariations()) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.getSegments()) || {};
  }
  return campaign.getSegments() || {};
}
/**
 * True when any linked campaign or applicable holdout uses Pulse survey pre-segmentation.
 * @param feature - Feature being evaluated.
 * @param settings - Full settings (needed for holdouts).
 * @returns {boolean} True when a linked campaign or applicable holdout contains a Pulse survey key, false otherwise.
 */
function featureHasPulseSurveyPreSegmentation(feature, settings) {
  if (!feature) {
    return false;
  }
  // check if the feature has linked campaigns with pulse survey pre-segmentation
  var linkedCampaigns = feature.getRulesLinkedCampaign() || [];
  for (var _i = 0, linkedCampaigns_1 = linkedCampaigns; _i < linkedCampaigns_1.length; _i++) {
    var campaign = linkedCampaigns_1[_i];
    if (dslContainsPulseSurveyKey(getCampaignPreSegmentationDsl(campaign))) {
      return true;
    }
  }
  if (!settings) {
    return false;
  }
  // check if the feature has applicable holdouts with pulse survey pre-segmentation
  var applicableHoldouts = (0, HoldoutUtil_1.getApplicableHoldouts)(settings, feature.getId());
  for (var _a = 0, applicableHoldouts_1 = applicableHoldouts; _a < applicableHoldouts_1.length; _a++) {
    var holdout = applicableHoldouts_1[_a];
    if (dslContainsPulseSurveyKey(holdout.getSegments())) {
      return true;
    }
  }
  return false;
}
/**
 * Reads `_vwo_uuid` from `document.cookie`. Returns null on the server or when missing.
 * @param cookieString - Optional cookie string for tests; defaults to `document.cookie`.
 * @returns {string | null} The cookie value, or null when it is missing or this is not a browser.
 */
function getVwoUuidFromCookie(cookieString) {
  var source = cookieString !== null && cookieString !== void 0 ? cookieString : typeof document !== 'undefined' ? document.cookie : '';
  if (!source) {
    return null;
  }
  var cookies = source.split(';');
  for (var _i = 0, cookies_1 = cookies; _i < cookies_1.length; _i++) {
    var cookie = cookies_1[_i];
    var separatorIndex = cookie.indexOf('=');
    if (separatorIndex === -1) {
      continue;
    }
    var cookieName = cookie.slice(0, separatorIndex).trim();
    if (cookieName !== exports.VWO_UUID_COOKIE_NAME) {
      continue;
    }
    var cookieValue = decodeURIComponent(cookie.slice(separatorIndex + 1).trim());
    return cookieValue || null;
  }
  return null;
}
/**
 * Case-insensitive equality for visitor ids (FME uuid is uppercase; cookie casing may differ).
 * @param convertedUserUuid - UUID derived from context.id (web uuid as-is, or v5 hash).
 * @param pulseVisitorUuid - Value of `_vwo_uuid`.
 * @returns {boolean} True when both ids are present and equal ignoring case.
 */
function doesConvertedUuidMatchPulseVisitor(convertedUserUuid, pulseVisitorUuid) {
  if (!convertedUserUuid || !pulseVisitorUuid) {
    return false;
  }
  return convertedUserUuid.toLowerCase() === pulseVisitorUuid.toLowerCase();
}
/**
 * True when the evaluated user is the SmartCode visitor, so survey leaves may read their events.
 * @param contextUuid - UUID of the user being evaluated (`ContextModel.getUuid()`).
 * @param cookieString - Optional cookie string for tests; defaults to `document.cookie`.
 * @returns {boolean} True when the context UUID matches `_vwo_uuid`.
 */
function isPulseVisitorVerified(contextUuid, cookieString) {
  return doesConvertedUuidMatchPulseVisitor(contextUuid !== null && contextUuid !== void 0 ? contextUuid : null, getVwoUuidFromCookie(cookieString));
}
/**
 * Applies the Pulse identity rules for getFlag and logs why survey leaves will fail.
 *
 * 1. Cookie missing → log; survey leaves fail.
 * 2. Cookie present, no context.id → use cookie as id.
 * 3. Cookie + userId → compare converted uuid to cookie; mismatch logs and survey leaves fail.
 * 4. Caller should not invoke this when the feature has no Pulse survey segments.
 *
 * Survey leaves enforce the result themselves via {@link isPulseVisitorVerified}.
 * `trackEvent` and `setAttribute` call the same resolver when Pulse is enabled at init (no per-feature gate).
 *
 * @param context - Original getFlag context.
 * @param pulseVisitorUuid - `_vwo_uuid` cookie value.
 * @param convertedUserUuid - Result of getUUIDFromContext when context.id is present.
 * @param logError - Logger for failure cases.
 * @returns {Record<string, any>} Context to evaluate with (id filled from the cookie in case 2).
 */
function resolvePulsePreSegmentationIdentity(context, pulseVisitorUuid, convertedUserUuid, logError) {
  var safeContext = (0, DataTypeUtil_1.isObject)(context) ? __assign({}, context) : {};
  if (!pulseVisitorUuid) {
    logError((0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.PULSE_PRE_SEGMENTATION_UUID_COOKIE_MISSING));
    return safeContext;
  }
  if (!safeContext.id) {
    // Flow 2: treat the SmartCode visitor as the FME user for this evaluation.
    safeContext.id = pulseVisitorUuid;
    return safeContext;
  }
  if (!doesConvertedUuidMatchPulseVisitor(convertedUserUuid, pulseVisitorUuid)) {
    logError((0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.PULSE_PRE_SEGMENTATION_FE_USER_MISMATCH));
  }
  return safeContext;
}

/***/ }),

/***/ "./dist/server-unpacked/utils/RetiredFlagUtil.js":
/*!*******************************************************!*\
  !*** ./dist/server-unpacked/utils/RetiredFlagUtil.js ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.isFeatureFlagRetired = isFeatureFlagRetired;
exports.isEventFromRetiredFlag = isEventFromRetiredFlag;
var DataTypeUtil_1 = __webpack_require__(/*! ./DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
/**
 * Checks if a feature flag key is in the retired flags list.
 * Used to suppress FEATURE_NOT_FOUND errors for intentionally retired flags.
 *
 * @param featureKey - The feature flag key to check
 * @param settings - The settings model containing retired flags configuration
 * @returns {boolean} True if the flag is retired, false otherwise
 */
function isFeatureFlagRetired(featureKey, settings) {
  var _a, _b;
  // Reject non-string keys early
  if (!(0, DataTypeUtil_1.isString)(featureKey)) {
    return false;
  }
  // get retired flag key names from settings (always returns an object)
  var retiredFlagKeysMapping = (_b = (_a = settings === null || settings === void 0 ? void 0 : settings.getRetiredFlagKeys) === null || _a === void 0 ? void 0 : _a.call(settings)) !== null && _b !== void 0 ? _b : {};
  // Absent or invalid mapping means nothing is retired
  if (!(0, DataTypeUtil_1.isObject)(retiredFlagKeysMapping)) {
    return false;
  }
  // Presence of the key on the map marks the flag as intentionally retired
  var hasRetiredFlagKey = Object.prototype.hasOwnProperty.call(retiredFlagKeysMapping, featureKey);
  return hasRetiredFlagKey;
}
/**
 * Checks if an event name belongs to any retired feature flag.
 * Used to suppress EVENT_NOT_FOUND errors for events from retired flags.
 *
 * @param eventName - The event name to check
 * @param settings - The settings model containing retired flags configuration
 * @returns {boolean} True if the event belongs to a retired flag, false otherwise
 */
function isEventFromRetiredFlag(eventName, settings) {
  var _a, _b;
  // Reject non-string event names early
  if (!(0, DataTypeUtil_1.isString)(eventName)) {
    return false;
  }
  // Flattened list of all events attached to retired flags
  var retiredEventNames = (_b = (_a = settings === null || settings === void 0 ? void 0 : settings.getRetiredEventNames) === null || _a === void 0 ? void 0 : _a.call(settings)) !== null && _b !== void 0 ? _b : [];
  // Match against events collected from valid event arrays on the mapping
  var isRetiredEvent = retiredEventNames.includes(eventName);
  return isRetiredEvent;
}

/***/ }),

/***/ "./dist/server-unpacked/utils/RuleEvaluationUtil.js":
/*!**********************************************************!*\
  !*** ./dist/server-unpacked/utils/RuleEvaluationUtil.js ***!
  \**********************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.evaluateRule = void 0;
var DataTypeUtil_1 = __webpack_require__(/*! ./DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var DecisionUtil_1 = __webpack_require__(/*! ./DecisionUtil */ "./dist/server-unpacked/utils/DecisionUtil.js");
var NetworkUtil_1 = __webpack_require__(/*! ./NetworkUtil */ "./dist/server-unpacked/utils/NetworkUtil.js");
var EventEnum_1 = __webpack_require__(/*! ../enums/EventEnum */ "./dist/server-unpacked/enums/EventEnum.js");
/**
 * Evaluates the rules for a given campaign and feature based on the provided context.
 * This function checks for whitelisting and pre-segmentation conditions, and if applicable,
 * sends an impression for the variation shown.
 *
 * @param {ServiceContainer} serviceContainer - The service container instance.
 * @param {FeatureModel} feature - The feature being evaluated.
 * @param {CampaignModel} campaign - The campaign associated with the feature.
 * @param {ContextModel} context - The user context for evaluation.
 * @param {Map<string, any>} evaluatedFeatureMap - A map of evaluated features.
 * @param {Map<number, number>} megGroupWinnerCampaigns - A map of MEG group winner campaigns.
 * @param {StorageService} storageService - The storage service for persistence.
 * @param {any} decision - The decision object that will be updated based on the evaluation.
 * @returns {Promise<[boolean, any]>} A promise that resolves to a tuple containing the result of the pre-segmentation
 * and the whitelisted object, if any.
 */
var evaluateRule = function (serviceContainer, feature, campaign, context, evaluatedFeatureMap, megGroupWinnerCampaigns, storageService, decision) {
  return __awaiter(void 0, void 0, void 0, function () {
    var payload, _a, preSegmentationResult, whitelistedObject;
    return __generator(this, function (_b) {
      switch (_b.label) {
        case 0:
          payload = null;
          return [4 /*yield*/, (0, DecisionUtil_1.checkWhitelistingAndPreSeg)(serviceContainer, feature, campaign, context, evaluatedFeatureMap, megGroupWinnerCampaigns, storageService, decision)];
        case 1:
          _a = _b.sent(), preSegmentationResult = _a[0], whitelistedObject = _a[1];
          // If pre-segmentation is successful and a whitelisted object exists, proceed to send an impression
          if (preSegmentationResult && (0, DataTypeUtil_1.isObject)(whitelistedObject) && Object.keys(whitelistedObject).length > 0) {
            // Update the decision object with campaign and variation details
            Object.assign(decision, {
              experimentId: campaign.getId(),
              experimentKey: campaign.getKey(),
              experimentVariationId: whitelistedObject.variationId
            });
            // Send an impression for the variation shown
            payload = (0, NetworkUtil_1.getTrackUserPayloadData)(serviceContainer, EventEnum_1.EventEnum.VARIATION_SHOWN, campaign.getId(), whitelistedObject.variation.id, context);
          }
          // Return the results of the evaluation
          return [2 /*return*/, {
            preSegmentationResult: preSegmentationResult,
            whitelistedObject: whitelistedObject,
            updatedDecision: decision,
            payload: payload
          }];
      }
    });
  });
};
exports.evaluateRule = evaluateRule;

/***/ }),

/***/ "./dist/server-unpacked/utils/SDKMetaUtil.js":
/*!***************************************************!*\
  !*** ./dist/server-unpacked/utils/SDKMetaUtil.js ***!
  \***************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.SDKMetaUtil = void 0;
var constants_1 = __webpack_require__(/*! ../constants */ "./dist/server-unpacked/constants/index.js");
/**
 * Singleton utility to manage SDK name and version.
 *
 * Usage:
 *   SDKMetaUtil.init(options); // typically during SDK init
 *   const sdkMetaUtil = SDKMetaUtil.getInstance();
 *   const name = sdkMetaUtil.getSdkName();
 *   const version = sdkMetaUtil.getVersion();
 */
var SDKMetaUtil = /** @class */function () {
  function SDKMetaUtil(options) {
    var _a, _b, _c, _d;
    var sdkMeta = options === null || options === void 0 ? void 0 : options.sdkMeta;
    this.sdkName = (_b = (_a = sdkMeta === null || sdkMeta === void 0 ? void 0 : sdkMeta._wingify_sdkName) !== null && _a !== void 0 ? _a : sdkMeta === null || sdkMeta === void 0 ? void 0 : sdkMeta._vwo_sdkName) !== null && _b !== void 0 ? _b : constants_1.Constants.SDK_NAME;
    this.version = (_d = (_c = sdkMeta === null || sdkMeta === void 0 ? void 0 : sdkMeta._wingify_sdkVersion) !== null && _c !== void 0 ? _c : sdkMeta === null || sdkMeta === void 0 ? void 0 : sdkMeta._vwo_sdkVersion) !== null && _d !== void 0 ? _d : constants_1.Constants.SDK_VERSION;
    SDKMetaUtil.instance = this;
  }
  /**
   * Returns the singleton instance. If not initialized, it initializes it with default constants for sdkName and version.
   * @returns The singleton instance.
   */
  SDKMetaUtil.getInstance = function () {
    if (!SDKMetaUtil.instance) {
      SDKMetaUtil.instance = new SDKMetaUtil(null);
    }
    return SDKMetaUtil.instance;
  };
  SDKMetaUtil.prototype.getSdkName = function () {
    return this.sdkName;
  };
  SDKMetaUtil.prototype.getVersion = function () {
    return this.version;
  };
  SDKMetaUtil.prototype.getMeta = function () {
    return {
      sdkName: this.sdkName,
      version: this.version
    };
  };
  SDKMetaUtil.instance = null;
  return SDKMetaUtil;
}();
exports.SDKMetaUtil = SDKMetaUtil;

/***/ }),

/***/ "./dist/server-unpacked/utils/SdkInitAndUsageStatsUtil.js":
/*!****************************************************************!*\
  !*** ./dist/server-unpacked/utils/SdkInitAndUsageStatsUtil.js ***!
  \****************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.sendSdkInitEvent = sendSdkInitEvent;
exports.sendSDKUsageStatsEvent = sendSDKUsageStatsEvent;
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
var NetworkUtil_1 = __webpack_require__(/*! ./NetworkUtil */ "./dist/server-unpacked/utils/NetworkUtil.js");
var EventEnum_1 = __webpack_require__(/*! ../enums/EventEnum */ "./dist/server-unpacked/enums/EventEnum.js");
/**
 * Sends an init called event to Wingify.
 * This event is triggered when the init function is called.
 * @param serviceContainer - The service container instance.
 */
function sendSdkInitEvent(serviceContainer) {
  return __awaiter(this, void 0, void 0, function () {
    var properties, payload;
    return __generator(this, function (_a) {
      switch (_a.label) {
        case 0:
          properties = (0, NetworkUtil_1.getEventsBaseProperties)(serviceContainer.getSettingsService(), EventEnum_1.EventEnum.INIT_CALLED);
          payload = (0, NetworkUtil_1.getSDKInitEventPayload)(serviceContainer.getSettingsService(), EventEnum_1.EventEnum.INIT_CALLED);
          if (serviceContainer.getBatchEventsQueue()) {
            serviceContainer.getBatchEventsQueue().enqueue(payload);
            return [2 /*return*/];
          }
          return [4 /*yield*/, (0, NetworkUtil_1.sendEvent)(serviceContainer, properties, payload, EventEnum_1.EventEnum.INIT_CALLED).catch(function () {})];
        case 1:
          _a.sent();
          return [2 /*return*/];
      }
    });
  });
}
/**
 * Sends a usage stats event to Wingify.
 * This event is triggered when the SDK is initialized.
 * @param usageStatsAccountId - The account ID used for usage-stats reporting.
 * @param serviceContainer - The service container instance.
 * @param usageStatsUtil - The usage-stats payload builder.
 */
function sendSDKUsageStatsEvent(usageStatsAccountId, serviceContainer, usageStatsUtil, settingsFetchTime, sdkInitTime) {
  return __awaiter(this, void 0, void 0, function () {
    var initOptions, properties, payload;
    return __generator(this, function (_a) {
      switch (_a.label) {
        case 0:
          initOptions = serviceContainer.getWingifyOptions();
          properties = (0, NetworkUtil_1.getEventsBaseProperties)(serviceContainer.getSettingsService(), EventEnum_1.EventEnum.USAGE_STATS, null, null, true, usageStatsAccountId);
          payload = (0, NetworkUtil_1.getSDKUsageStatsEventPayload)(serviceContainer.getSettingsService(), EventEnum_1.EventEnum.USAGE_STATS, usageStatsAccountId, usageStatsUtil, settingsFetchTime, sdkInitTime, initOptions);
          return [4 /*yield*/, (0, NetworkUtil_1.sendEvent)(serviceContainer, properties, payload, EventEnum_1.EventEnum.USAGE_STATS).catch(function () {})];
        case 1:
          _a.sent();
          return [2 /*return*/];
      }
    });
  });
}

/***/ }),

/***/ "./dist/server-unpacked/utils/SettingsUtil.js":
/*!****************************************************!*\
  !*** ./dist/server-unpacked/utils/SettingsUtil.js ***!
  \****************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.setSettingsAndAddCampaignsToRules = setSettingsAndAddCampaignsToRules;
var SettingsModel_1 = __webpack_require__(/*! ../models/settings/SettingsModel */ "./dist/server-unpacked/models/settings/SettingsModel.js");
var CampaignUtil_1 = __webpack_require__(/*! ./CampaignUtil */ "./dist/server-unpacked/utils/CampaignUtil.js");
var FunctionUtil_1 = __webpack_require__(/*! ./FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
var GatewayServiceUtil_1 = __webpack_require__(/*! ./GatewayServiceUtil */ "./dist/server-unpacked/utils/GatewayServiceUtil.js");
/**
 * Sets settings and adds campaigns to rules
 * @param settings settings
 * @param wingifyClientInstance WingifyClient instance
 * @param logManager Log manager instance
 */
function setSettingsAndAddCampaignsToRules(settings, wingifyClientInstance, logManager) {
  // create settings model and set it to wingifyClientInstance
  wingifyClientInstance.settings = new SettingsModel_1.SettingsModel(settings);
  wingifyClientInstance.originalSettings = settings;
  // Optimize loop by avoiding multiple calls to `getCampaigns()`
  var campaigns = wingifyClientInstance.settings.getCampaigns();
  campaigns.forEach(function (campaign, index) {
    (0, CampaignUtil_1.setVariationAllocation)(campaign, logManager);
    campaigns[index] = campaign;
  });
  (0, FunctionUtil_1.addLinkedCampaignsToSettings)(wingifyClientInstance.settings);
  (0, GatewayServiceUtil_1.addIsGatewayServiceRequiredFlag)(wingifyClientInstance.settings);
}

/***/ }),

/***/ "./dist/server-unpacked/utils/UsageStatsUtil.js":
/*!******************************************************!*\
  !*** ./dist/server-unpacked/utils/UsageStatsUtil.js ***!
  \******************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.UsageStatsUtil = void 0;
var TransportManager_1 = __webpack_require__(/*! ../packages/logger/core/TransportManager */ "./dist/server-unpacked/packages/logger/core/TransportManager.js");
/**
 * Manages usage statistics for the SDK.
 * Tracks various features and configurations being used by the client.
 * Implements Singleton pattern to ensure a single instance.
 */
var UsageStatsUtil = /** @class */function () {
  function UsageStatsUtil(options) {
    /** Internal storage for usage statistics data */
    this.usageStatsData = {};
    this.setUsageStats(options);
  }
  /**
   * Sets usage statistics based on provided options.
   * Maps various SDK features and configurations to boolean flags.
   *
   * @param options - Configuration options for the SDK
   * @param options.storage - Storage service configuration
   * @param options.logger - Logger configuration
   * @param options.eventBatching - Event batching configuration
   * @param options.integrations - Integrations configuration
   * @param options.pollingInterval - Polling interval configuration
   * @param options.sdkName - SDK name configuration
   */
  UsageStatsUtil.prototype.setUsageStats = function (options) {
    var _a;
    var storage = options.storage,
      logger = options.logger,
      batchEventData = options.batchEventData,
      gatewayService = options.gatewayService,
      integrations = options.integrations,
      pollInterval = options.pollInterval,
      _wingify_meta = options._wingify_meta,
      _vwo_meta = options._vwo_meta,
      shouldWaitForTrackingCalls = options.shouldWaitForTrackingCalls;
    var data = {};
    data.a = options.accountId;
    data.env = options.sdkKey;
    // Map configuration options to usage stats flags
    if (integrations) data.ig = 1; // Integration enabled
    if (batchEventData) data.eb = 1; // Event batching enabled
    // if logger has transport or transports, then it is custom logger
    if (logger && (logger.transport || logger.transports)) data.cl = 1;
    if (storage) data.ss = 1; // Storage service configured
    if (logger === null || logger === void 0 ? void 0 : logger.level) {
      data.ll = (_a = TransportManager_1.LogLevelNumberEnum[logger.level.toUpperCase()]) !== null && _a !== void 0 ? _a : -1; // Default to -1 if level is not recognized
    }
    if (gatewayService) data.gs = 1; // Gateway service configured
    if (pollInterval) data.pi = pollInterval; // Polling interval configured
    if (shouldWaitForTrackingCalls) data.swtc = 1;
    // if _wingify_meta or _vwo_meta has ea, then add data._ea to be 1
    var meta = _wingify_meta || _vwo_meta;
    if (meta && meta.ea) data._ea = 1;
    if (typeof process !== 'undefined' && process.version) {
      // For Node.js environment
      data.lv = process.version;
    }
    this.usageStatsData = data;
  };
  /**
   * Retrieves the current usage statistics.
   *
   * @returns Record containing boolean flags for various SDK features in use
   */
  UsageStatsUtil.prototype.getUsageStats = function () {
    return this.usageStatsData;
  };
  /**
   * Clears the usage statistics data.
   */
  UsageStatsUtil.prototype.clearUsageStats = function () {
    this.usageStatsData = {};
  };
  return UsageStatsUtil;
}();
exports.UsageStatsUtil = UsageStatsUtil;

/***/ }),

/***/ "./dist/server-unpacked/utils/UserIdUtil.js":
/*!**************************************************!*\
  !*** ./dist/server-unpacked/utils/UserIdUtil.js ***!
  \**************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";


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
var __awaiter = this && this.__awaiter || function (thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var __generator = this && this.__generator || function (thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: []
    },
    f,
    y,
    t,
    g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function () {
    return this;
  }), g;
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return {
            value: op[1],
            done: false
          };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return {
      value: op[0] ? op[1] : void 0,
      done: true
    };
  }
};
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.getUserId = getUserId;
var AliasingUtil_1 = __webpack_require__(/*! ./AliasingUtil */ "./dist/server-unpacked/utils/AliasingUtil.js");
var log_messages_1 = __webpack_require__(/*! ../enums/log-messages */ "./dist/server-unpacked/enums/log-messages/index.js");
var LogMessageUtil_1 = __webpack_require__(/*! ./LogMessageUtil */ "./dist/server-unpacked/utils/LogMessageUtil.js");
function getUserId(userId, isAliasingEnabled, serviceContainer) {
  return __awaiter(this, void 0, void 0, function () {
    var alias, result;
    return __generator(this, function (_a) {
      switch (_a.label) {
        case 0:
          if (!isAliasingEnabled) return [3 /*break*/, 4];
          if (!serviceContainer.getSettingsService().isGatewayServiceProvided) return [3 /*break*/, 2];
          return [4 /*yield*/, AliasingUtil_1.AliasingUtil.getAlias(userId, serviceContainer)];
        case 1:
          alias = _a.sent();
          result = alias.find(function (item) {
            return item.aliasId === userId;
          });
          serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.ALIAS_ENABLED, {
            userId: result === null || result === void 0 ? void 0 : result.userId
          }));
          return [2 /*return*/, (result === null || result === void 0 ? void 0 : result.userId) || userId];
        case 2:
          serviceContainer.getLogManager().error((0, LogMessageUtil_1.buildMessage)(log_messages_1.ErrorLogMessagesEnum.INVALID_GATEWAY_URL));
          return [2 /*return*/, userId];
        case 3:
          return [3 /*break*/, 5];
        case 4:
          return [2 /*return*/, userId];
        case 5:
          return [2 /*return*/];
      }
    });
  });
}

/***/ }),

/***/ "./dist/server-unpacked/utils/UuidUtil.js":
/*!************************************************!*\
  !*** ./dist/server-unpacked/utils/UuidUtil.js ***!
  \************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.getRandomUUID = getRandomUUID;
exports.getUUID = getUUID;
exports.generateUUID = generateUUID;
exports.isWebUuid = isWebUuid;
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
var constants_1 = __webpack_require__(/*! ../constants */ "./dist/server-unpacked/constants/index.js");
var uuid_1 = __webpack_require__(/*! uuid */ "uuid");
var uuid_2 = __webpack_require__(/*! uuid */ "uuid");
/**
 * Generates a random UUID based on an API key.
 * @param sdkKey The API key used to generate a namespace for the UUID.
 * @returns A random UUID string.
 */
function getRandomUUID(sdkKey) {
  // Generate a namespace based on the API key using DNS namespace
  var safeSdkKey = sdkKey || 'default-sdk-key';
  var namespace = (0, uuid_2.v5)(safeSdkKey, uuid_2.v5.DNS);
  // Generate a random UUID using the namespace derived from the API key
  var randomUUID = (0, uuid_2.v5)((0, uuid_1.v4)(), namespace);
  return randomUUID;
}
/**
 * Generates a UUID for a user based on their userId and accountId.
 * @param userId The user's ID.
 * @param accountId The account ID associated with the user.
 * @returns A UUID string formatted without dashes and in uppercase.
 */
function getUUID(userId, accountId) {
  var VWO_NAMESPACE = (0, uuid_2.v5)(constants_1.Constants.SEED_URL, uuid_2.v5.URL);
  // Convert userId and accountId to string to ensure proper type
  userId = String(userId);
  accountId = String(accountId);
  // Generate a namespace UUID based on the accountId
  var userIdNamespace = generateUUID(accountId, VWO_NAMESPACE);
  // Generate a UUID based on the userId and the previously generated namespace
  var uuidForUserIdAccountId = generateUUID(userId, userIdNamespace);
  // Remove all dashes from the UUID and convert it to uppercase
  var desiredUuid = uuidForUserIdAccountId === null || uuidForUserIdAccountId === void 0 ? void 0 : uuidForUserIdAccountId.replace(/-/gi, '').toUpperCase();
  return desiredUuid;
}
/**
 * Helper function to generate a UUID v5 based on a name and a namespace.
 * @param name The name from which to generate the UUID.
 * @param namespace The namespace used to generate the UUID.
 * @returns A UUID string or undefined if inputs are invalid.
 */
function generateUUID(name, namespace) {
  // Check for valid input to prevent errors
  if (!name || !namespace) {
    return;
  }
  // Generate and return the UUID v5
  return (0, uuid_2.v5)(name, namespace);
}
/**
 * Validates whether the given string is an web-generated UUID.
 * Performs a basic check that an incoming context.id looks like an web-generated ID:
 *   D or J + 32 hex chars = 33 chars total.
 *
 * @param id - The context ID string to validate (e.g. from context.id).
 * @returns True if id matches the web-generated UUID format (D or J followed by 32 hex chars); false otherwise.
 */
function isWebUuid(id) {
  if (typeof id !== 'string') {
    return false;
  }
  return /^[DJ][0-9A-Fa-f]{32}$/.test(id);
}

/***/ }),

/***/ "./dist/server-unpacked/utils/XMLUtil.js":
/*!***********************************************!*\
  !*** ./dist/server-unpacked/utils/XMLUtil.js ***!
  \***********************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.sendGetCall = sendGetCall;
exports.sendPostCall = sendPostCall;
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
var HttpMethodEnum_1 = __webpack_require__(/*! ../enums/HttpMethodEnum */ "./dist/server-unpacked/enums/HttpMethodEnum.js");
var EventEnum_1 = __webpack_require__(/*! ../enums/EventEnum */ "./dist/server-unpacked/enums/EventEnum.js");
var ResponseModel_1 = __webpack_require__(/*! ../packages/network-layer/models/ResponseModel */ "./dist/server-unpacked/packages/network-layer/models/ResponseModel.js");
var FunctionUtil_1 = __webpack_require__(/*! ./FunctionUtil */ "./dist/server-unpacked/utils/FunctionUtil.js");
var noop = function () {};
function sendGetCall(options, logManager) {
  sendRequest(HttpMethodEnum_1.HttpMethodEnum.GET, options, logManager);
}
function sendPostCall(options, logManager) {
  sendRequest(HttpMethodEnum_1.HttpMethodEnum.POST, options, logManager);
}
function sendRequest(method, options, logManager) {
  var requestModel = options.requestModel,
    _a = options.successCallback,
    successCallback = _a === void 0 ? noop : _a,
    _b = options.errorCallback,
    errorCallback = _b === void 0 ? noop : _b;
  var networkOptions = requestModel.getOptions();
  var retryCount = 0;
  var shouldRetry = networkOptions.retryConfig.shouldRetry;
  var maxRetries = networkOptions.retryConfig.maxRetries;
  function executeRequest() {
    // Extract network options from the request model.
    var responseModel = new ResponseModel_1.ResponseModel();
    var url = "".concat(networkOptions.scheme, "://").concat(networkOptions.hostname).concat(networkOptions.path);
    if (networkOptions.port) {
      url = "".concat(networkOptions.scheme, "://").concat(networkOptions.hostname, ":").concat(networkOptions.port).concat(networkOptions.path);
    }
    var body = networkOptions.body;
    var customHeaders = networkOptions.headers || {};
    var timeout = networkOptions.timeout;
    var xhr = new XMLHttpRequest();
    if (timeout) {
      xhr.timeout = timeout;
    }
    xhr.onload = function () {
      responseModel.setStatusCode(xhr.status);
      if (xhr.status >= 200 && xhr.status < 300) {
        var response = xhr.responseText;
        // send log to vwo, if request is successful and attempt is greater than 0
        if (retryCount > 0) {
          responseModel.setTotalAttempts(retryCount);
          responseModel.setError(requestModel.getLastError());
        }
        if (method === HttpMethodEnum_1.HttpMethodEnum.GET) {
          var parsedResponse = JSON.parse(response);
          responseModel.setData(parsedResponse);
          successCallback(responseModel);
        } else {
          responseModel.setData(response);
          successCallback(responseModel);
        }
      } else if (xhr.status === 400) {
        responseModel.setTotalAttempts(retryCount);
        responseModel.setError(xhr.responseText);
        errorCallback(responseModel);
      } else {
        handleError(xhr.statusText);
      }
    };
    xhr.onerror = function () {
      handleError("".concat(xhr.statusText, ", status: ").concat(xhr.status));
    };
    if (timeout) {
      xhr.ontimeout = function () {
        handleError('Request timed out');
      };
    }
    function handleError(error) {
      if (shouldRetry && retryCount < maxRetries) {
        var delay = networkOptions.retryConfig.initialDelay * Math.pow(networkOptions.retryConfig.backoffMultiplier, retryCount) * 1000; // Exponential backoff
        retryCount++;
        logManager.errorLog('ATTEMPTING_RETRY_FOR_FAILED_NETWORK_CALL', {
          endPoint: url.split('?')[0],
          err: (0, FunctionUtil_1.getFormattedErrorMessage)(error),
          delay: delay / 1000,
          attempt: retryCount,
          maxRetries: maxRetries
        }, {}, false);
        requestModel.setLastError(error);
        setTimeout(executeRequest, delay);
      } else {
        if (!String(networkOptions.path).includes(EventEnum_1.EventEnum.DEBUGGER_EVENT)) {
          logManager.errorLog('NETWORK_CALL_FAILURE_AFTER_MAX_RETRIES', {
            extraData: url.split('?')[0],
            attempts: retryCount,
            err: (0, FunctionUtil_1.getFormattedErrorMessage)(error)
          }, {}, false);
        }
        responseModel.setTotalAttempts(retryCount);
        responseModel.setError((0, FunctionUtil_1.getFormattedErrorMessage)(error));
        errorCallback(responseModel);
      }
    }
    xhr.open(method, url, true);
    for (var headerName in customHeaders) {
      if (headerName in customHeaders) {
        // Skip the Content-Type header
        // Request header field content-type is not allowed by Access-Control-Allow-Headers
        if (headerName !== 'Content-Type' && headerName !== 'Content-Length') {
          xhr.setRequestHeader(headerName, customHeaders[headerName]);
        }
      }
    }
    if (method === HttpMethodEnum_1.HttpMethodEnum.POST && typeof body !== 'string') {
      xhr.send(JSON.stringify(body));
    } else if (method === HttpMethodEnum_1.HttpMethodEnum.GET) {
      xhr.send();
    }
  }
  executeRequest();
}

/***/ }),

/***/ "./dist/server-unpacked/utils/megGroupPartitionUtil.js":
/*!*************************************************************!*\
  !*** ./dist/server-unpacked/utils/megGroupPartitionUtil.js ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.getFeatureFlagBatches = getFeatureFlagBatches;
var CampaignUtil_1 = __webpack_require__(/*! ./CampaignUtil */ "./dist/server-unpacked/utils/CampaignUtil.js");
var DataTypeUtil_1 = __webpack_require__(/*! ./DataTypeUtil */ "./dist/server-unpacked/utils/DataTypeUtil.js");
var MegUtil_1 = __webpack_require__(/*! ./MegUtil */ "./dist/server-unpacked/utils/MegUtil.js");
/**
 * Partitions requested keys into evaluation batches for getFlags().
 * MEG-linked keys share a batch; independent keys form single-key batches.
 *
 * @param requestedFeatureKeys - Distinct feature keys requested by the caller.
 * @param settings - Account settings used to resolve MEG group membership.
 * @returns Batches where MEG-linked keys share a batch and independent keys are alone.
 */
function getFeatureFlagBatches(requestedFeatureKeys, settings) {
  var _a, _b;
  if (!requestedFeatureKeys.length) {
    return [];
  }
  var evaluationBatches = [];
  // Tracks feature keys already placed into a batch.
  var assignedFeatureKeys = new Set();
  var _loop_1 = function (featureKey) {
    if (assignedFeatureKeys.has(featureKey)) {
      return "continue";
    }
    var megGroups = (0, CampaignUtil_1.findGroupsFeaturePartOf)(settings, featureKey);
    var rawMegGroupId = (_a = megGroups[0]) === null || _a === void 0 ? void 0 : _a.groupId;
    var megGroupId = rawMegGroupId != null ? Number(rawMegGroupId) : NaN;
    if (!(0, DataTypeUtil_1.isNaN)(megGroupId)) {
      var megGroupFeatureKeys_1 = (_b = (0, MegUtil_1.getFeatureKeysFromGroup)(settings, megGroupId).featureKeys) !== null && _b !== void 0 ? _b : [];
      var requestedMegFeatureKeys = requestedFeatureKeys.filter(function (requestedFeatureKey) {
        return megGroupFeatureKeys_1.includes(requestedFeatureKey) && !assignedFeatureKeys.has(requestedFeatureKey);
      });
      // Never drop a requested key when group lookup is empty or mismatched.
      var megBatchFeatureKeys = requestedMegFeatureKeys.length > 0 ? requestedMegFeatureKeys : [featureKey];
      // One batch per MEG group present in this request.
      evaluationBatches.push({
        featureKeys: megBatchFeatureKeys
      });
      megBatchFeatureKeys.forEach(function (assignedFeatureKey) {
        return assignedFeatureKeys.add(assignedFeatureKey);
      });
      return "continue";
    }
    // Independent flags become their own parallelizable batch.
    evaluationBatches.push({
      featureKeys: [featureKey]
    });
    assignedFeatureKeys.add(featureKey);
  };
  for (var _i = 0, requestedFeatureKeys_1 = requestedFeatureKeys; _i < requestedFeatureKeys_1.length; _i++) {
    var featureKey = requestedFeatureKeys_1[_i];
    _loop_1(featureKey);
  }
  return evaluationBatches;
}

/***/ }),

/***/ "http":
/*!***********************!*\
  !*** external "http" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("http");

/***/ }),

/***/ "https":
/*!************************!*\
  !*** external "https" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = require("https");

/***/ }),

/***/ "murmurhash":
/*!*****************************!*\
  !*** external "murmurhash" ***!
  \*****************************/
/***/ ((module) => {

"use strict";
module.exports = require("murmurhash");

/***/ }),

/***/ "superstruct":
/*!******************************!*\
  !*** external "superstruct" ***!
  \******************************/
/***/ ((module) => {

"use strict";
module.exports = require("superstruct");

/***/ }),

/***/ "uuid":
/*!***********************!*\
  !*** external "uuid" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("uuid");

/***/ }),

/***/ "wingify-fme-sdk-log-messages":
/*!***********************************************!*\
  !*** external "wingify-fme-sdk-log-messages" ***!
  \***********************************************/
/***/ ((module) => {

"use strict";
module.exports = require("wingify-fme-sdk-log-messages");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
var exports = __webpack_exports__;
/*!***********************************************!*\
  !*** ./dist/server-unpacked/index.wingify.js ***!
  \***********************************************/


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
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.NetworkTransportModeEnum = exports.getUUID = exports.Flag = exports.StorageConnector = exports.LogLevelEnum = exports.onInit = exports.init = void 0;
var LogLevelEnum_1 = __webpack_require__(/*! ./packages/logger/enums/LogLevelEnum */ "./dist/server-unpacked/packages/logger/enums/LogLevelEnum.js");
Object.defineProperty(exports, "LogLevelEnum", ({
  enumerable: true,
  get: function () {
    return LogLevelEnum_1.LogLevelEnum;
  }
}));
var Connector_1 = __webpack_require__(/*! ./packages/storage/Connector */ "./dist/server-unpacked/packages/storage/Connector.js");
Object.defineProperty(exports, "StorageConnector", ({
  enumerable: true,
  get: function () {
    return Connector_1.Connector;
  }
}));
var GetFlag_1 = __webpack_require__(/*! ./api/GetFlag */ "./dist/server-unpacked/api/GetFlag.js");
Object.defineProperty(exports, "Flag", ({
  enumerable: true,
  get: function () {
    return GetFlag_1.Flag;
  }
}));
var UuidUtil_1 = __webpack_require__(/*! ./utils/UuidUtil */ "./dist/server-unpacked/utils/UuidUtil.js");
Object.defineProperty(exports, "getUUID", ({
  enumerable: true,
  get: function () {
    return UuidUtil_1.getUUID;
  }
}));
var NetworkTransportModeEnum_1 = __webpack_require__(/*! ./enums/NetworkTransportModeEnum */ "./dist/server-unpacked/enums/NetworkTransportModeEnum.js");
Object.defineProperty(exports, "NetworkTransportModeEnum", ({
  enumerable: true,
  get: function () {
    return NetworkTransportModeEnum_1.NetworkTransportModeEnum;
  }
}));
var Wingify_1 = __webpack_require__(/*! ./Wingify */ "./dist/server-unpacked/Wingify.js");
Object.defineProperty(exports, "init", ({
  enumerable: true,
  get: function () {
    return Wingify_1.init;
  }
}));
Object.defineProperty(exports, "onInit", ({
  enumerable: true,
  get: function () {
    return Wingify_1.onInit;
  }
}));
})();

module.exports = __webpack_exports__;
/******/ })()
;
//# sourceMappingURL=wingify-fme-node-sdk.js.map