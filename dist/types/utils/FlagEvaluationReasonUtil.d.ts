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
import { ContextModel } from '../models/user/ContextModel';
import { SettingsModel } from '../models/settings/SettingsModel';
import { ServiceContainer } from '../services/ServiceContainer';
import { FlagEvaluationReasonItem } from '../models/FlagEvaluationReasonModel';
/** The campaign or rule details needed to find its targeting rules. */
type RuleForReasons = {
  getType?: () => string;
  getSegments?: () => Record<string, unknown>;
  getVariations?: () => Array<{
    getSegments?: () => Record<string, unknown>;
  }>;
};
/** The campaign details needed to describe why a campaign lost in a mutually exclusive group. */
type MegCampaignForReasons = {
  getId: () => number;
  getType?: () => string;
  getVariations?: () => Array<{
    getId?: () => number;
  }>;
};
/** The campaign that won in a mutually exclusive group, with the names the QA panel can show. */
export type MegWinnerReason = {
  featureKey?: string;
  ruleKey?: string;
  campaignKey?: string;
  campaignId: number;
};
/** One targeting check, such as a custom variable, user, or country check, and whether it passed. */
export type SegmentLeafCondition = {
  type: string;
  passed: boolean;
  expected?: Record<string, unknown> | unknown;
  actual?: Record<string, unknown> | unknown;
};
/**
 * The targeting rules arranged in the same groups as the original rules: and, or, and not.
 * Each individual check and each group says whether it passed.
 *
 * Example:
 * {
 *   and: [
 *     { type: 'custom_variable', passed: false, expected: { plan: 'premium' }, actual: { plan: 'free' } },
 *     { or: [ { type: 'custom_variable', passed: true }, { type: 'user', passed: false, ... } ], passed: true }
 *   ],
 *   passed: false
 * }
 */
export type SegmentConditionTree =
  | ({
      and: SegmentConditionTree[];
      passed: boolean;
    } & Record<string, unknown>)
  | ({
      or: SegmentConditionTree[];
      passed: boolean;
    } & Record<string, unknown>)
  | ({
      not: SegmentConditionTree;
      passed: boolean;
    } & Record<string, unknown>)
  | SegmentLeafCondition;
/**
 * Builds the targeting rules in a form the QA panel can show.
 * Every check and every group says whether it passed.
 * A failed check also includes the expected value and the user's actual value.
 */
export declare function buildSegmentConditionTree(
  dsl: Record<string, unknown> | null | undefined,
  context: ContextModel | null | undefined,
  serviceContainer?: ServiceContainer,
): Promise<SegmentConditionTree | null>;
/**
 * Builds the segmentation result: whether the user matched the targeting rules.
 * If the user did not match, it also includes the targeting checks so the QA panel
 * can show which check failed.
 */
export declare function buildSegmentationReasonItem(
  passed: boolean,
  dsl: Record<string, unknown> | null | undefined,
  context: ContextModel | null | undefined,
  serviceContainer?: ServiceContainer,
): Promise<FlagEvaluationReasonItem>;
/**
 * Builds the checks for one holdout.
 *
 * The segmentation check is always included. The traffic check is included only
 * when segmentation passed, because traffic is not checked if the user did not
 * match the holdout's targeting rules.
 */
export declare function buildHoldoutEvaluationReasons(
  evaluation: {
    isInHoldout: boolean;
    segmentPass: boolean;
    holdout: {
      getSegments: () => Record<string, unknown>;
    };
  },
  context: ContextModel | null | undefined,
  serviceContainer?: ServiceContainer,
): Promise<FlagEvaluationReasonItem[]>;
/**
 * Returns the targeting rules that getFlag uses for this rule.
 *
 * For a rollout or personalize rule, these are the targeting rules of its first variation.
 * For an experiment, these are the targeting rules of the campaign.
 * These must be the same rules used during evaluation, so the QA result describes the check that actually ran.
 */
export declare function getRulePreSegmentationDsl(rule: RuleForReasons | null | undefined): Record<string, unknown>;
/**
 * Builds the checks for a rollout, experiment, or personalize rule.
 *
 * The segmentation check is always included. The traffic check is added only
 * when segmentation passed and traffic was checked.
 * If a user was forced into a rule through a whitelist, getFlag records that separately.
 */
export declare function buildSegTrafficReasons(
  options: {
    segmentPass: boolean;
    /** Whether the traffic check passed. This is included only when traffic was checked after segmentation passed. */
    trafficPassed?: boolean;
    segments?: Record<string, unknown>;
    rule?: RuleForReasons;
  },
  context: ContextModel | null | undefined,
  serviceContainer?: ServiceContainer,
): Promise<FlagEvaluationReasonItem[]>;
/**
 * Builds the result for a rule that failed because of a mutually exclusive group (MEG).
 *
 * It includes the group id and name. If the campaign that won in that group is known,
 * it also includes that winning flag or rule.
 */
export declare function buildMegFailureReasonItem(
  settings: SettingsModel | null | undefined,
  campaign: MegCampaignForReasons | null | undefined,
  megGroupWinnerCampaigns?: Map<number | string, any> | null,
): FlagEvaluationReasonItem;
export {};
