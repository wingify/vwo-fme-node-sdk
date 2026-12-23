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
exports.QaEventEnum = void 0;
/**
 * `type` values the QA iframe listens for. Keep aligned with the QA debugger ingest.
 *
 * - accountFlags: catalog of flags/rules/holdouts/MEG
 * - user_context: who called getFlag / getFlags
 * - sdk_events: evaluation logs
 * - network_events: DaCDN events mirrored while qaMode is on (HTTP is skipped)
 * - info.*: one evaluation step or the final getFlag result
 */
var QaEventEnum;
(function (QaEventEnum) {
    QaEventEnum["ACCOUNT_FLAGS"] = "accountFlags";
    QaEventEnum["USER_CONTEXT"] = "user_context";
    QaEventEnum["SDK_EVENTS"] = "sdk_events";
    QaEventEnum["NETWORK_EVENTS"] = "network_events";
    QaEventEnum["INFO_FLAG_EVALUATION_RESULT"] = "info.FLAG_EVALUATION_RESULT";
    QaEventEnum["INFO_HOLDOUT_RESULT"] = "info.HOLDOUT_RESULT";
    QaEventEnum["INFO_ROLLOUT_RESULT"] = "info.ROLLOUT_RESULT";
    QaEventEnum["INFO_EXPERIMENT_RESULT"] = "info.EXPERIMENT_RESULT";
    QaEventEnum["INFO_PERSONALIZE_RESULT"] = "info.PERSONALIZE_RESULT";
})(QaEventEnum || (exports.QaEventEnum = QaEventEnum = {}));
//# sourceMappingURL=QaEventEnum.js.map