"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
    ApiEnum["GET_STATUS"] = "getStatus";
})(ApiEnum || (exports.ApiEnum = ApiEnum = {}));
//# sourceMappingURL=ApiEnum.js.map