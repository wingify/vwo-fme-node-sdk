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
 * Explains why getFlag turned a flag on or off.
 *
 * getFlag checks holdouts, rollouts, experiments, and personalize rules.
 * After each of those checks, it records what happened.
 * When evaluation finishes, it records the final on/off result.
 *
 * This file uses those records to:
 * 1. Write a short, readable detail in the log message.
 * 2. Always print that log message.
 * 3. Send the same details to the QA assistant panel when QA mode is on.
 *
 * The individual checks, such as segmentation, traffic, and mutually
 * exclusive groups (MEG), are prepared in FlagEvaluationReasonUtil.
 */
import { FlagEvaluationReasonCodeEnum } from '../enums/FlagEvaluationReasonCodeEnum';
import { ServiceContainer } from '../services/ServiceContainer';
/**
 * One check made during evaluation, such as segmentation, traffic, or MEG.
 *
 * `type` names the check, and `passed` says whether it succeeded.
 * Other details, such as expected and actual values, can be included too.
 * The feature, holdout, and campaign identifiers belong to the surrounding
 * evaluation record, so they are not repeated on each check.
 */
export type FlagEvaluationReasonItem = {
  type: string;
  passed: boolean;
  [key: string]: unknown;
};
export type FlagEvaluationWinningStage = 'holdout' | 'rollout' | 'experiment' | 'personalize' | 'storage';
/**
 * Which step enabled the flag, used in the final log.
 * `stage` is always included. The campaign and rule keys are included when
 * the winning rule has them. A decision loaded from storage may not have those keys.
 */
export type FlagEvaluationWinningOutcome = {
  stage: FlagEvaluationWinningStage;
  campaignKey?: string;
  ruleKey?: string;
};
/**
 * A record of one evaluation step, or of the final getFlag result.
 * It is used for both the log message and the QA panel.
 *
 * A step record uses one of these codes:
 * HOLDOUT_RESULT, ROLLOUT_RESULT, EXPERIMENT_RESULT, or PERSONALIZE_RESULT.
 *
 * The final record uses EVALUATED when the flag is on.
 * When the flag is off, it uses the code of the failure, and `failed_reason`
 * contains the last step that failed.
 */
export type FlagEvaluationReason = {
  code: FlagEvaluationReasonCodeEnum | string;
  featureKey?: string;
  success?: boolean;
  reasons?: FlagEvaluationReasonItem[];
  campaignKey?: string;
  ruleKey?: string;
  holdoutId?: string | number;
  holdoutGroupName?: string;
  winningStage?: FlagEvaluationWinningStage;
  variationKey?: string;
  failed_reason?: FlagEvaluationReason;
  [key: string]: unknown;
};
/** Creates an evaluation record from a code and any extra details. getFlag uses this to build each record. */
export declare function createFlagEvaluationReason(
  code: FlagEvaluationReasonCodeEnum | string,
  fields?: Omit<FlagEvaluationReason, 'code'>,
): FlagEvaluationReason;
/**
 * Builds the detail text for one evaluation step.
 *
 * It lists the holdout, campaign, and rule when they are known,
 * followed by a short description of each check.
 */
export declare function buildFlagSectionResultDetail(reason: FlagEvaluationReason): string;
/**
 * Builds the detail text for the final getFlag log.
 *
 * When the flag is on, it names the step that enabled it, along with the
 * campaign, rule, and variation.
 * When the flag is off, it names the last step that failed and the checks
 * that failed in that step.
 */
export declare function buildFlagEvaluationResultDetail(isEnabled: boolean, reason: FlagEvaluationReason): string;
/**
 * Logs the result of one holdout, rollout, experiment, or personalize step.
 *
 * getFlag calls this once for each holdout or rule it evaluates.
 * When QA mode is on, the same result is also sent to the QA panel.
 */
export declare function logFlagSectionResult(serviceContainer: ServiceContainer, reason: FlagEvaluationReason): void;
/**
 * Logs whether getFlag ended with the flag enabled or disabled.
 *
 * getFlag calls this once, at the end of the evaluation.
 * When QA mode is on, the same result is also sent to the QA panel.
 */
export declare function logFlagFinalEvaluationResult(
  serviceContainer: ServiceContainer,
  featureKey: string,
  isEnabled: boolean,
  userId: string | number | undefined,
  reason: FlagEvaluationReason,
): void;
