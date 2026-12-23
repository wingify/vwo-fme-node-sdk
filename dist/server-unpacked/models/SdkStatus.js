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
exports.SdkStatus = void 0;
exports.notifySdkStatus = notifySdkStatus;
var SdkStatusCodeEnum_1 = require("../enums/SdkStatusCodeEnum");
/** Status name, for example SDK_INITIALIZED. getStatus() returns this. */
var SdkStatus = /** @class */ (function () {
    function SdkStatus(status) {
        this.status = status;
    }
    SdkStatus.prototype.getStatus = function () {
        return this.status;
    };
    return SdkStatus;
}());
exports.SdkStatus = SdkStatus;
/**
 * Call onStatus with this status.
 * Do nothing if there is no callback, or if this status is unknown.
 * If the callback throws, init and shutdown still continue.
 */
function notifySdkStatus(onStatus, statusCode) {
    if (typeof onStatus !== 'function') {
        return;
    }
    if (!Object.values(SdkStatusCodeEnum_1.SdkStatusCodeEnum).includes(statusCode)) {
        return;
    }
    try {
        onStatus(new SdkStatus(statusCode));
    }
    catch (_a) {
        // If the callback throws, init and shutdown still continue.
    }
}
//# sourceMappingURL=SdkStatus.js.map