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
exports.SdkStatusCodeEnum = void 0;
/**
 * Status names for SDK init, panic mode, and shutdown.
 */
var SdkStatusCodeEnum;
(function (SdkStatusCodeEnum) {
    SdkStatusCodeEnum["SDK_INITIALIZING"] = "SDK_INITIALIZING";
    SdkStatusCodeEnum["SDK_INITIALIZED"] = "SDK_INITIALIZED";
    SdkStatusCodeEnum["SDK_INIT_FAILED"] = "SDK_INIT_FAILED";
    SdkStatusCodeEnum["SDK_TURNED_OFF"] = "SDK_TURNED_OFF";
    SdkStatusCodeEnum["SDK_SHUTTING_DOWN"] = "SDK_SHUTTING_DOWN";
    SdkStatusCodeEnum["SDK_SHUTDOWN"] = "SDK_SHUTDOWN";
    SdkStatusCodeEnum["SDK_SHUTDOWN_FAILED"] = "SDK_SHUTDOWN_FAILED";
})(SdkStatusCodeEnum || (exports.SdkStatusCodeEnum = SdkStatusCodeEnum = {}));
//# sourceMappingURL=SdkStatusCodeEnum.js.map