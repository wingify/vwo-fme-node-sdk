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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BatchEventsQueue = void 0;
var constants_1 = require("../constants");
var DataTypeUtil_1 = require("../utils/DataTypeUtil");
var LogMessageUtil_1 = require("../utils/LogMessageUtil");
var log_messages_1 = require("../enums/log-messages");
var BatchEventsDispatcher_1 = __importDefault(require("../utils/BatchEventsDispatcher"));
var SDKMetaUtil_1 = require("../utils/SDKMetaUtil");
var QaAssistantChannel_1 = require("../utils/QaAssistantChannel");
var BatchEventsQueue = /** @class */ (function () {
    /**
     * Constructor for the BatchEventsQueue
     * @param config - The configuration for the batch events queue
     */
    function BatchEventsQueue(config, logManager) {
        if (config === void 0) { config = {}; }
        this.queue = [];
        this.timer = null;
        this.isEdgeEnvironment = false;
        this.logManager = logManager;
        if ((0, DataTypeUtil_1.isBoolean)(config.isEdgeEnvironment)) {
            this.isEdgeEnvironment = config.isEdgeEnvironment;
        }
        if ((0, DataTypeUtil_1.isNumber)(config.requestTimeInterval) && config.requestTimeInterval >= 1) {
            this.requestTimeInterval = config.requestTimeInterval;
        }
        else {
            this.requestTimeInterval = constants_1.Constants.DEFAULT_REQUEST_TIME_INTERVAL;
            if (!this.isEdgeEnvironment) {
                this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.EVENT_BATCH_DEFAULTS, {
                    parameter: 'requestTimeInterval',
                    minLimit: 0,
                    defaultValue: this.requestTimeInterval.toString(),
                }));
            }
        }
        if ((0, DataTypeUtil_1.isNumber)(config.eventsPerRequest) &&
            config.eventsPerRequest > 0 &&
            config.eventsPerRequest <= constants_1.Constants.MAX_EVENTS_PER_REQUEST) {
            this.eventsPerRequest = config.eventsPerRequest;
        }
        else if (config.eventsPerRequest > constants_1.Constants.MAX_EVENTS_PER_REQUEST) {
            this.eventsPerRequest = constants_1.Constants.MAX_EVENTS_PER_REQUEST;
            this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.EVENT_BATCH_MAX_LIMIT, {
                parameter: 'eventsPerRequest',
                maxLimit: constants_1.Constants.MAX_EVENTS_PER_REQUEST.toString(),
            }));
        }
        else {
            this.eventsPerRequest = constants_1.Constants.DEFAULT_EVENTS_PER_REQUEST;
            this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.EVENT_BATCH_DEFAULTS, {
                parameter: 'eventsPerRequest',
                minLimit: 0,
                defaultValue: this.eventsPerRequest.toString(),
            }));
        }
        this.flushCallback = (0, DataTypeUtil_1.isFunction)(config.flushCallback) ? config.flushCallback : function () { };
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
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
        // Block enqueue while panic mode is active — the event must not be queued or dispatched.
        if ((_b = (_a = this.serviceContainer) === null || _a === void 0 ? void 0 : _a.getPanicModeForcedRefreshControlService()) === null || _b === void 0 ? void 0 : _b.isPanicModeActivated()) {
            var eventName = (_f = (_e = (_d = (_c = payload === null || payload === void 0 ? void 0 : payload.d) === null || _c === void 0 ? void 0 : _c.event) === null || _d === void 0 ? void 0 : _d.props) === null || _e === void 0 ? void 0 : _e.name) !== null && _f !== void 0 ? _f : 'event';
            this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.API_BLOCKED_BY_PANIC_MODE, { apiName: eventName }));
            return;
        }
        // In QA mode, show the event in the QA panel.
        // Do not add it to the queue, so it is not sent to DaCDN later.
        if ((_h = (_g = this.serviceContainer) === null || _g === void 0 ? void 0 : _g.isQaMode) === null || _h === void 0 ? void 0 : _h.call(_g)) {
            (0, QaAssistantChannel_1.notifyQaDacdnEvent)(this.serviceContainer, (_k = (_j = payload === null || payload === void 0 ? void 0 : payload.d) === null || _j === void 0 ? void 0 : _j.event) === null || _k === void 0 ? void 0 : _k.name, payload);
            return;
        }
        // Enqueue the event in the queue
        this.queue.push(payload);
        this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.EVENT_QUEUE, {
            queueType: 'batch',
            event: JSON.stringify(payload),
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
            if (manual === void 0) { manual = false; }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) {
                            this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.API_BLOCKED_BY_PANIC_MODE, { apiName: 'flushEvents' }));
                            discardedCount = this.discardQueuedEvents();
                            if (discardedCount > 0) {
                                this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.EVENTS_DISCARDED_DUE_TO_PANIC_MODE, { count: discardedCount }));
                            }
                            return [2 /*return*/, new Promise(function (resolve) {
                                    resolve({ status: 'success', events: [] });
                                })];
                        }
                        if (!this.queue.length) return [3 /*break*/, 2];
                        this.logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.EVENT_BATCH_BEFORE_FLUSHING, {
                            manually: manual ? 'manually' : '',
                            length: this.queue.length,
                            accountId: this.accountId,
                            timer: manual ? 'Timer will be cleared and registered again' : '',
                        }));
                        tempQueue_1 = manual
                            ? this.queue.splice(0, this.queue.length) // drain everything if manual flush
                            : this.queue.splice(0, this.eventsPerRequest);
                        // Panic can latch after flush started (TTS-3132). Do not send events already drained.
                        if (this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) {
                            this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.API_BLOCKED_BY_PANIC_MODE, { apiName: 'flushEvents' }));
                            discardedCount = this.discardQueuedEvents();
                            if (discardedCount > 0) {
                                this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.EVENTS_DISCARDED_DUE_TO_PANIC_MODE, { count: discardedCount }));
                            }
                            return [2 /*return*/, { status: 'success', events: [] }];
                        }
                        return [4 /*yield*/, BatchEventsDispatcher_1.default.dispatch(this.serviceContainer, {
                                ev: tempQueue_1,
                            }, this.flushCallback, Object.assign({}, {
                                a: this.accountId,
                                env: this.serviceContainer.getSettingsService().sdkKey,
                                sn: SDKMetaUtil_1.SDKMetaUtil.getInstance().getSdkName(),
                                sv: SDKMetaUtil_1.SDKMetaUtil.getInstance().getVersion(),
                            }))
                                .then(function (result) {
                                if (result.status === 'success') {
                                    _this.logManager.info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.EVENT_BATCH_After_FLUSHING, {
                                        manually: manual ? 'manually' : '',
                                        length: tempQueue_1.length,
                                    }));
                                    return result;
                                }
                                else {
                                    // Preserve ordering: failed events should be retried before newer enqueued events
                                    _this.queue = tempQueue_1.concat(_this.queue);
                                    return result;
                                }
                            })
                                .catch(function () {
                                // Preserve ordering: failed events should be retried before newer enqueued events
                                _this.queue = tempQueue_1.concat(_this.queue);
                                return { status: 'error', events: tempQueue_1 };
                            })];
                    case 1: return [2 /*return*/, _a.sent()];
                    case 2:
                        this.logManager.debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.BATCH_QUEUE_EMPTY));
                        return [2 /*return*/, new Promise(function (resolve) {
                                resolve({ status: 'success', events: [] });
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
        this.timer = setTimeout(function () { return __awaiter(_this, void 0, void 0, function () {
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
        }); }, this.requestTimeInterval * 1000);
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
}());
exports.BatchEventsQueue = BatchEventsQueue;
exports.default = BatchEventsQueue;
//# sourceMappingURL=BatchEventsQueue.js.map