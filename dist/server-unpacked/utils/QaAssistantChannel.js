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
Object.defineProperty(exports, "__esModule", { value: true });
exports.getQaAssistantMessage = getQaAssistantMessage;
exports.getQaAssistantOrigin = getQaAssistantOrigin;
exports.deliverQaEventToAssistant = deliverQaEventToAssistant;
exports.clearQaEventBuffer = clearQaEventBuffer;
exports.notifyQaUserContext = notifyQaUserContext;
exports.postQaAssistantMessage = postQaAssistantMessage;
exports.notifyQaDacdnEvent = notifyQaDacdnEvent;
exports.startQaAssistantBroadcast = startQaAssistantBroadcast;
/**
 * Sends messages between the SDK and the QA panel.
 *
 * This file does not open the QA panel. It:
 * 1. Remembers the QA panel window after the panel loads (`startQaAssistantBroadcast`).
 * 2. Sends SDK logs, user details, and network events to the QA panel.
 * 3. Saves those messages until the QA panel is ready, up to 1000 messages of each kind.
 * 4. Reads messages sent from the QA panel (`getQaAssistantMessage`).
 *
 * It is used when the QA panel is ready, when getFlag or getFlags runs,
 * when network events are created, and when flag evaluation logs are written.
 * Errors while sending to the QA panel are ignored, so QA cannot break getFlag or a network call.
 */
var constants_1 = require("../constants");
var QaEventEnum_1 = require("../enums/QaEventEnum");
var DataTypeUtil_1 = require("./DataTypeUtil");
var FunctionUtil_1 = require("./FunctionUtil");
// Each saved list holds at most 1000 messages, so a long QA session cannot keep using more memory.
var QA_EVENT_BUFFER_LIMIT = 1000;
/**
 * Reads a message sent by the QA panel and returns it with its `type`,
 * so the SDK can decide what the message asks for.
 *
 * The message can contain `type` directly, such as `{ type: "close" }`,
 * or inside `payload`, such as `{ payload: { type: "close" } }`.
 * Returns null if `type` is missing.
 * Before calling this, QaPanelUtil checks that the message came from the QA panel.
 */
function getQaAssistantMessage(data) {
    if (!(0, DataTypeUtil_1.isObject)(data)) {
        return null;
    }
    if (typeof data.type === 'string') {
        return data;
    }
    if ((0, DataTypeUtil_1.isObject)(data.payload) && typeof data.payload.type === 'string') {
        return data.payload;
    }
    return null;
}
/** Returns the origin of the QA panel address. Messages are sent only to this origin. */
function getQaAssistantOrigin() {
    return new URL(constants_1.Constants.QA_ASSISTANT_URL).origin;
}
// Messages saved until the QA panel is ready and calls startQaAssistantBroadcast.
/** SDK evaluation and log messages waiting for the QA panel. */
var qaEventBuffer = [];
/** Network events waiting for the QA panel. */
var qaDacdnBuffer = [];
/** User details from each getFlag or getFlags call, waiting for the QA panel. Each call stays as its own entry, so the panel can show every call. */
var qaUserContextBuffer = [];
/** The QA panel window used to send messages. This is empty until the QA panel loads. */
var qaAssistantTarget = null;
var qaAssistantOrigin = '';
/** Adds an item to the saved list. If the list is over its limit, the oldest item is removed. */
function enqueueWithLimit(buffer, item) {
    buffer.push(item);
    if (buffer.length > QA_EVENT_BUFFER_LIMIT) {
        buffer.shift();
    }
}
/** Sends each saved item to the QA panel, then clears the saved list. */
function flushBuffer(buffer) {
    var pending = buffer.splice(0, buffer.length);
    for (var _i = 0, pending_1 = pending; _i < pending_1.length; _i++) {
        var item = pending_1[_i];
        postQaAssistantMessage(item);
    }
}
/**
 * Sends one SDK evaluation or log message to the QA panel as `sdk_events`.
 *
 * If the QA panel is not ready, the message is saved in `qaEventBuffer`.
 * The saved messages are sent together later.
 * Errors are ignored so getFlag can continue.
 */
function deliverQaEventToAssistant(payload) {
    try {
        var message = {
            type: QaEventEnum_1.QaEventEnum.SDK_EVENTS,
            timestamp: Date.now(),
            data: [payload],
        };
        if (postQaAssistantMessage(message)) {
            return;
        }
        enqueueWithLimit(qaEventBuffer, payload);
    }
    catch (_a) {
        // If the QA message cannot be sent, the SDK call that created it should still continue.
    }
}
/**
 * Clears the saved messages and forgets the QA panel window.
 *
 * This runs when QA mode turns off, and in tests,
 * so the next QA session does not show old events.
 */
function clearQaEventBuffer() {
    qaEventBuffer.length = 0;
    qaDacdnBuffer.length = 0;
    qaUserContextBuffer.length = 0;
    qaAssistantTarget = null;
    qaAssistantOrigin = '';
}
/**
 * Sends details of the user from a getFlag or getFlags call to the QA panel.
 *
 * Nothing is sent when QA mode is off. If the QA panel is not ready,
 * each call is saved separately, so the panel can show every evaluation.
 */
function notifyQaUserContext(serviceContainer, context, meta) {
    var _a;
    try {
        if (!((_a = serviceContainer === null || serviceContainer === void 0 ? void 0 : serviceContainer.isQaMode) === null || _a === void 0 ? void 0 : _a.call(serviceContainer)) || !context || !(meta === null || meta === void 0 ? void 0 : meta.api)) {
            return;
        }
        var message = {
            type: QaEventEnum_1.QaEventEnum.USER_CONTEXT,
            timestamp: Date.now(),
            data: buildQaUserContextData(context, meta),
        };
        if (postQaAssistantMessage(message)) {
            return;
        }
        enqueueWithLimit(qaUserContextBuffer, message);
    }
    catch (_b) {
        // If the user details cannot be sent, the getFlag or getFlags call should still continue.
    }
}
/**
 * Copies the user details that the QA panel needs, such as id, uuid, and custom variables.
 * Optional fields that are empty are left out, so the message stays small.
 */
function buildQaUserContextData(context, meta) {
    var _a, _b, _c;
    var wingify = context.getVwo();
    var data = {
        api: meta.api,
        featureKey: meta.featureKey,
        featureKeys: (_a = meta.featureKeys) === null || _a === void 0 ? void 0 : _a.slice(),
        id: context.getId(),
        uuid: context.getUuid(),
        sessionId: context.getSessionId(),
        userAgent: context.getUserAgent(),
        ipAddress: context.getIpAddress(),
        customVariables: context.getCustomVariables(),
        variationTargetingVariables: context.getVariationTargetingVariables(),
        postSegmentationVariables: context.getPostSegmentationVariables(),
        bucketingSeed: context.getBucketingSeed(),
        platformVariables: context.getPlatformVariables(),
        isDevMode: context.getIsDevMode(),
        _wingify: {
            location: (_b = wingify === null || wingify === void 0 ? void 0 : wingify.getLocation) === null || _b === void 0 ? void 0 : _b.call(wingify),
            userAgent: (_c = wingify === null || wingify === void 0 ? void 0 : wingify.getUaInfo) === null || _c === void 0 ? void 0 : _c.call(wingify),
        },
    };
    // Fields that hold objects or lists are left out when they have no entries.
    var collectionFields = [
        'featureKeys',
        'customVariables',
        'variationTargetingVariables',
        'postSegmentationVariables',
        'platformVariables',
    ];
    for (var _i = 0, _d = Object.keys(data); _i < _d.length; _i++) {
        var key = _d[_i];
        if (key === 'api' || key === '_wingify') {
            continue;
        }
        var value = data[key];
        if (key === 'id') {
            // An id of 0 is still a valid user id, so it is kept.
            if (value === undefined || value === null || value === '') {
                delete data[key];
            }
        }
        else if (collectionFields.includes(key)) {
            if (!value || Object.keys(value).length === 0) {
                delete data[key];
            }
        }
        else if (!value) {
            delete data[key];
        }
    }
    for (var _e = 0, _f = ['location', 'userAgent']; _e < _f.length; _e++) {
        var key = _f[_e];
        var value = data._wingify[key];
        if (!value || Object.keys(value).length === 0) {
            delete data._wingify[key];
        }
    }
    if (Object.keys(data._wingify).length === 0) {
        delete data._wingify;
    }
    try {
        return (0, FunctionUtil_1.cloneObject)(data);
    }
    catch (_g) {
        return data;
    }
}
/**
 * Sends one message to the QA panel.
 *
 * Returns false when the QA panel is not ready yet, so the caller can save the message.
 * Returns false if sending fails.
 */
function postQaAssistantMessage(data) {
    try {
        if (!qaAssistantTarget || typeof qaAssistantTarget.postMessage !== 'function' || !qaAssistantOrigin) {
            return false;
        }
        qaAssistantTarget.postMessage(data, qaAssistantOrigin);
        return true;
    }
    catch (_a) {
        return false;
    }
}
/**
 * Shows an outgoing network event in the QA panel as `network_events`.
 *
 * During QA mode, the network request itself is not sent to DaCDN.
 * This function only shows the event in the QA panel.
 * Nothing is sent when QA mode is off.
 */
function notifyQaDacdnEvent(serviceContainer, name, payload) {
    var _a;
    try {
        // Send the event only while QA mode is on.
        if (!((_a = serviceContainer === null || serviceContainer === void 0 ? void 0 : serviceContainer.isQaMode) === null || _a === void 0 ? void 0 : _a.call(serviceContainer))) {
            return;
        }
        var item = buildQaDacdnEvent(name, payload);
        if (!item) {
            return;
        }
        if (postQaAssistantMessage(item)) {
            return;
        }
        enqueueWithLimit(qaDacdnBuffer, item);
    }
    catch (_b) {
        // If the network event cannot be shown in the QA panel, the network call should still continue.
    }
}
/**
 * Runs when the QA panel reports that it is ready.
 *
 * Saves the QA panel window, then sends the SDK logs, network events,
 * and user details that were saved while the QA panel was loading.
 */
function startQaAssistantBroadcast(frame) {
    try {
        var origin_1 = getQaAssistantOrigin();
        var source = frame === null || frame === void 0 ? void 0 : frame.contentWindow;
        if (!source || typeof source.postMessage !== 'function') {
            return;
        }
        qaAssistantTarget = source;
        qaAssistantOrigin = origin_1;
        flushQaSdkEventBuffer();
        flushBuffer(qaDacdnBuffer);
        flushBuffer(qaUserContextBuffer);
    }
    catch (_a) {
        // If sending to the QA panel cannot start, the QA panel should still open.
    }
}
/**
 * Builds one network event for the QA panel, with its name, time, and a copy of its data.
 * Returns null if the event has no name, because the QA panel cannot show an event without a name.
 */
function buildQaDacdnEvent(name, payload) {
    var _a, _b, _c, _d;
    var cloned = cloneQaDacdnPayload(payload);
    var eventName = typeof ((_b = (_a = cloned.d) === null || _a === void 0 ? void 0 : _a.event) === null || _b === void 0 ? void 0 : _b.name) === 'string' && cloned.d.event.name ? cloned.d.event.name : name;
    if (typeof eventName !== 'string' || !eventName) {
        return null;
    }
    var time = typeof ((_d = (_c = cloned.d) === null || _c === void 0 ? void 0 : _c.event) === null || _d === void 0 ? void 0 : _d.time) === 'number' ? cloned.d.event.time : Date.now();
    return {
        type: QaEventEnum_1.QaEventEnum.NETWORK_EVENTS,
        name: eventName,
        time: time,
        payload: cloned,
    };
}
/** Makes a copy of the event data, so later changes to the original data do not change what was sent. */
function cloneQaDacdnPayload(payload) {
    try {
        if (!(0, DataTypeUtil_1.isObject)(payload)) {
            return {};
        }
        return (0, FunctionUtil_1.cloneObject)(payload) || {};
    }
    catch (_a) {
        return {};
    }
}
/**
 * Sends all saved SDK logs to the QA panel together in one `sdk_events` message,
 * then clears the saved list. The message's `data` is a list of those logs.
 * Saved network events and user details are sent one at a time.
 */
function flushQaSdkEventBuffer() {
    if (!qaEventBuffer.length) {
        return;
    }
    postQaAssistantMessage({
        type: QaEventEnum_1.QaEventEnum.SDK_EVENTS,
        timestamp: Date.now(),
        data: qaEventBuffer.slice(),
    });
    qaEventBuffer.length = 0;
}
//# sourceMappingURL=QaAssistantChannel.js.map