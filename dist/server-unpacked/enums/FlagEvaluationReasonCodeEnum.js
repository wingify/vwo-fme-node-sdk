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
exports.FlagEvaluationReasonCodeEnum = void 0;
/**
 * Codes on each getFlag reason object. The QA panel uses `code` to pick a section.
 *
 * Section codes: one per holdout / rollout / experiment / personalize step.
 * FEATURE_NOT_FOUND: the key is not in settings.
 * NO_WINNER: evaluation finished with no enabling rule.
 * EVALUATED: final result when the flag is on.
 */
var FlagEvaluationReasonCodeEnum;
(function (FlagEvaluationReasonCodeEnum) {
    FlagEvaluationReasonCodeEnum["HOLDOUT_RESULT"] = "HOLDOUT_RESULT";
    FlagEvaluationReasonCodeEnum["ROLLOUT_RESULT"] = "ROLLOUT_RESULT";
    FlagEvaluationReasonCodeEnum["EXPERIMENT_RESULT"] = "EXPERIMENT_RESULT";
    FlagEvaluationReasonCodeEnum["PERSONALIZE_RESULT"] = "PERSONALIZE_RESULT";
    FlagEvaluationReasonCodeEnum["FEATURE_NOT_FOUND"] = "FEATURE_NOT_FOUND";
    FlagEvaluationReasonCodeEnum["NO_WINNER"] = "NO_WINNER";
    /** Final FLAG_EVALUATION_RESULT when the flag is enabled */
    FlagEvaluationReasonCodeEnum["EVALUATED"] = "EVALUATED";
})(FlagEvaluationReasonCodeEnum || (exports.FlagEvaluationReasonCodeEnum = FlagEvaluationReasonCodeEnum = {}));
//# sourceMappingURL=FlagEvaluationReasonCodeEnum.js.map