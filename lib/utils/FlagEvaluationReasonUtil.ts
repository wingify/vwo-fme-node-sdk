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
 * Builds the list of checks that explain the result of each getFlag step.
 *
 * When a user does not match the targeting rules, this file looks at those
 * rules, including groups joined by and, or, and not. For each failed check,
 * it records the value that was expected and the value the user actually had,
 * so the QA panel can show why the user did not match.
 *
 * It also records the checks for holdouts, the traffic checks for rollouts
 * and experiments, and the details of a mutually exclusive group (MEG) failure,
 * such as the group name and the flag or rule that won.
 */
import { SegmentOperatorValueEnum } from '../packages/segmentation-evaluator/enums/SegmentOperatorValueEnum';
import { getKeyValue } from '../packages/segmentation-evaluator/utils/SegmentUtil';
import { CampaignTypeEnum } from '../enums/CampaignTypeEnum';
import { ContextModel } from '../models/user/ContextModel';
import { SettingsModel } from '../models/settings/SettingsModel';
import { ServiceContainer } from '../services/ServiceContainer';
import { isObject } from './DataTypeUtil';
import { FlagEvaluationReasonItem } from '../models/FlagEvaluationReasonModel';
import { getCampaignKeyFromCampaignId, getGroupDetailsIfCampaignPartOfIt } from './CampaignUtil';

/** The campaign or rule details needed to find its targeting rules. */
type RuleForReasons = {
  getType?: () => string;
  getSegments?: () => Record<string, unknown>;
  getVariations?: () => Array<{ getSegments?: () => Record<string, unknown> }>;
};

/** The campaign details needed to describe why a campaign lost in a mutually exclusive group. */
type MegCampaignForReasons = {
  getId: () => number;
  getType?: () => string;
  getVariations?: () => Array<{ getId?: () => number }>;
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
  | ({ and: SegmentConditionTree[]; passed: boolean } & Record<string, unknown>)
  | ({ or: SegmentConditionTree[]; passed: boolean } & Record<string, unknown>)
  | ({ not: SegmentConditionTree; passed: boolean } & Record<string, unknown>)
  | SegmentLeafCondition;

/** Returns the value that a targeting check expected the user to have. */
function buildLeafExpected(type: string, operand: unknown): unknown {
  if (type === SegmentOperatorValueEnum.CUSTOM_VARIABLE && isObject(operand)) {
    const kv = getKeyValue(operand as Record<string, unknown>);
    if (kv?.key != null) {
      return { [String(kv.key)]: kv.value };
    }
  }
  return operand;
}

/** Returns the value that the user actually had for a targeting check. */
function buildLeafActual(type: string, operand: unknown, context: ContextModel | null | undefined): unknown {
  const customVariables = context?.getCustomVariables?.() || {};
  const location = context?.getVwo?.()?.getLocation?.() || {};
  const uaInfo = context?.getVwo?.()?.getUaInfo?.() || {};

  // Return the actual value in the same format as the expected value, so the two are easy to compare.
  switch (type) {
    case SegmentOperatorValueEnum.CUSTOM_VARIABLE: {
      if (!isObject(operand)) {
        return undefined;
      }
      const kv = getKeyValue(operand as Record<string, unknown>);
      if (kv?.key == null) {
        return undefined;
      }
      const key = String(kv.key);
      return {
        [key]: Object.prototype.hasOwnProperty.call(customVariables, key) ? customVariables[key] : undefined,
      };
    }
    case SegmentOperatorValueEnum.USER:
      return context?.getId?.();
    case SegmentOperatorValueEnum.UA:
      return context?.getUserAgent?.();
    case SegmentOperatorValueEnum.IP:
      return context?.getIpAddress?.();
    case SegmentOperatorValueEnum.BROWSER_VERSION:
      return uaInfo.browser_version ?? uaInfo.browserVersion;
    case SegmentOperatorValueEnum.OS_VERSION:
      return uaInfo.os_version ?? uaInfo.osVersion;
    case SegmentOperatorValueEnum.OPERATING_SYSTEM:
      return uaInfo.os;
    case SegmentOperatorValueEnum.BROWSER_AGENT:
      return uaInfo.browser_string ?? uaInfo.browserString;
    case SegmentOperatorValueEnum.DEVICE_TYPE:
    case SegmentOperatorValueEnum.DEVICE:
      return uaInfo.device ?? uaInfo.device_type;
    case SegmentOperatorValueEnum.COUNTRY:
      return location.country;
    case SegmentOperatorValueEnum.REGION:
      return location.region;
    case SegmentOperatorValueEnum.CITY:
      return location.city;
    case SegmentOperatorValueEnum.WEB_CAMPAIGN_VARIATION:
      return context?.getPlatformVariables?.()?.webTestingCampaigns;
    default:
      return undefined;
  }
}

/**
 * Checks one targeting condition again to see whether the user passed it.
 * Returns false when there is no service container, or when the check fails with an error.
 */
async function evaluateLeafPassed(
  type: string,
  operand: unknown,
  customVariables: Record<string, unknown>,
  serviceContainer?: ServiceContainer,
): Promise<boolean> {
  if (!serviceContainer) {
    return false;
  }
  try {
    return await serviceContainer
      .getSegmentationManager()
      .validateSegmentation({ [type]: operand } as Record<string, any>, customVariables);
  } catch {
    return false;
  }
}

/**
 * Builds the result of one targeting check, including whether it passed.
 * The expected and actual values are added only when the check failed.
 */
async function buildLeafCondition(
  type: string,
  operand: unknown,
  context: ContextModel | null | undefined,
  serviceContainer?: ServiceContainer,
): Promise<SegmentLeafCondition> {
  const customVariables = context?.getCustomVariables?.() || {};
  const passed = await evaluateLeafPassed(type, operand, customVariables, serviceContainer);
  const condition: SegmentLeafCondition = {
    type,
    passed,
  };

  if (!passed) {
    condition.expected = buildLeafExpected(type, operand);
    condition.actual = buildLeafActual(type, operand, context);
  }

  return condition;
}

/**
 * Builds the targeting rules in a form the QA panel can show.
 * Every check and every group says whether it passed.
 * A failed check also includes the expected value and the user's actual value.
 */
export async function buildSegmentConditionTree(
  dsl: Record<string, unknown> | null | undefined,
  context: ContextModel | null | undefined,
  serviceContainer?: ServiceContainer,
): Promise<SegmentConditionTree | null> {
  if (!dsl || !isObject(dsl)) {
    return null;
  }

  const keys = Object.keys(dsl);
  if (keys.length === 0) {
    return null;
  }

  // If the rules have more than one top-level part, check each part and require all of them to pass.
  if (keys.length > 1) {
    const children: SegmentConditionTree[] = [];
    for (const operator of keys) {
      const node = await buildSegmentConditionNode(operator, dsl[operator], context, serviceContainer);
      if (node) {
        children.push(node);
      }
    }
    if (children.length === 0) {
      return null;
    }
    if (children.length === 1) {
      return children[0];
    }
    return {
      and: children,
      passed: children.every((child) => child.passed),
    };
  }

  const operator = keys[0];
  return buildSegmentConditionNode(operator, dsl[operator], context, serviceContainer);
}

/** Builds the result for one part of the targeting rules: an and, or, or not group, or a single check. */
async function buildSegmentConditionNode(
  operator: string,
  operand: unknown,
  context: ContextModel | null | undefined,
  serviceContainer?: ServiceContainer,
): Promise<SegmentConditionTree | null> {
  if (operator === SegmentOperatorValueEnum.AND) {
    const children: SegmentConditionTree[] = [];
    if (Array.isArray(operand)) {
      for (const node of operand) {
        if (!isObject(node)) {
          continue;
        }
        const child = await buildSegmentConditionTree(node as Record<string, unknown>, context, serviceContainer);
        if (child) {
          children.push(child);
        }
      }
    }
    return {
      and: children,
      passed: children.length > 0 && children.every((child) => child.passed),
    };
  }

  if (operator === SegmentOperatorValueEnum.OR) {
    const children: SegmentConditionTree[] = [];
    if (Array.isArray(operand)) {
      for (const node of operand) {
        if (!isObject(node)) {
          continue;
        }
        const child = await buildSegmentConditionTree(node as Record<string, unknown>, context, serviceContainer);
        if (child) {
          children.push(child);
        }
      }
    }
    return {
      or: children,
      passed: children.some((child) => child.passed),
    };
  }

  if (operator === SegmentOperatorValueEnum.NOT) {
    if (!isObject(operand)) {
      return {
        not: { type: 'unknown', passed: false },
        passed: true,
      };
    }
    const child = (await buildSegmentConditionTree(operand as Record<string, unknown>, context, serviceContainer)) || {
      type: 'unknown',
      passed: false,
    };
    return {
      not: child,
      passed: !child.passed,
    };
  }

  return buildLeafCondition(operator, operand, context, serviceContainer);
}

/**
 * Builds the segmentation result: whether the user matched the targeting rules.
 * If the user did not match, it also includes the targeting checks so the QA panel
 * can show which check failed.
 */
export async function buildSegmentationReasonItem(
  passed: boolean,
  dsl: Record<string, unknown> | null | undefined,
  context: ContextModel | null | undefined,
  serviceContainer?: ServiceContainer,
): Promise<FlagEvaluationReasonItem> {
  const item: FlagEvaluationReasonItem = {
    type: 'segmentation',
    passed,
  };

  if (!passed) {
    const conditions = await buildSegmentConditionTree(dsl, context, serviceContainer);
    if (conditions) {
      item.conditions = conditions;
    }
  }

  return item;
}

/**
 * Builds the checks for one holdout.
 *
 * The segmentation check is always included. The traffic check is included only
 * when segmentation passed, because traffic is not checked if the user did not
 * match the holdout's targeting rules.
 */
export async function buildHoldoutEvaluationReasons(
  evaluation: {
    isInHoldout: boolean;
    segmentPass: boolean;
    holdout: { getSegments: () => Record<string, unknown> };
  },
  context: ContextModel | null | undefined,
  serviceContainer?: ServiceContainer,
): Promise<FlagEvaluationReasonItem[]> {
  const segments = evaluation.holdout.getSegments?.() || {};
  const reasons: FlagEvaluationReasonItem[] = [
    await buildSegmentationReasonItem(evaluation.segmentPass, segments, context, serviceContainer),
  ];

  if (evaluation.segmentPass) {
    reasons.push({
      type: 'traffic',
      passed: evaluation.isInHoldout,
    });
  }

  return reasons;
}

/**
 * Returns the targeting rules that getFlag uses for this rule.
 *
 * For a rollout or personalize rule, these are the targeting rules of its first variation.
 * For an experiment, these are the targeting rules of the campaign.
 * These must be the same rules used during evaluation, so the QA result describes the check that actually ran.
 */
export function getRulePreSegmentationDsl(rule: RuleForReasons | null | undefined): Record<string, unknown> {
  if (!rule) {
    return {};
  }
  const type = rule.getType?.();
  if (type === CampaignTypeEnum.ROLLOUT || type === CampaignTypeEnum.PERSONALIZE) {
    return rule.getVariations?.()?.[0]?.getSegments?.() || {};
  }
  return rule.getSegments?.() || {};
}

/**
 * Builds the checks for a rollout, experiment, or personalize rule.
 *
 * The segmentation check is always included. The traffic check is added only
 * when segmentation passed and traffic was checked.
 * If a user was forced into a rule through a whitelist, getFlag records that separately.
 */
export async function buildSegTrafficReasons(
  options: {
    segmentPass: boolean;
    /** Whether the traffic check passed. This is included only when traffic was checked after segmentation passed. */
    trafficPassed?: boolean;
    segments?: Record<string, unknown>;
    rule?: RuleForReasons;
  },
  context: ContextModel | null | undefined,
  serviceContainer?: ServiceContainer,
): Promise<FlagEvaluationReasonItem[]> {
  const segments = options.segments ?? getRulePreSegmentationDsl(options.rule);
  const reasons: FlagEvaluationReasonItem[] = [
    await buildSegmentationReasonItem(options.segmentPass, segments, context, serviceContainer),
  ];

  if (options.segmentPass && options.trafficPassed !== undefined) {
    reasons.push({
      type: 'traffic',
      passed: options.trafficPassed,
    });
  }

  return reasons;
}

/**
 * Builds the result for a rule that failed because of a mutually exclusive group (MEG).
 *
 * It includes the group id and name. If the campaign that won in that group is known,
 * it also includes that winning flag or rule.
 */
export function buildMegFailureReasonItem(
  settings: SettingsModel | null | undefined,
  campaign: MegCampaignForReasons | null | undefined,
  megGroupWinnerCampaigns?: Map<number | string, any> | null,
): FlagEvaluationReasonItem {
  const item: FlagEvaluationReasonItem = {
    type: 'meg',
    passed: false,
  };

  if (!settings || !campaign) {
    return item;
  }

  const variationId =
    campaign.getType?.() === CampaignTypeEnum.PERSONALIZE ? (campaign.getVariations?.()?.[0]?.getId?.() ?? null) : null;
  const group = getGroupDetailsIfCampaignPartOfIt(settings, campaign.getId(), variationId);
  if (group.groupId == null) {
    return item;
  }

  const megGroupId = Number(group.groupId);
  if (!isNaN(megGroupId)) {
    item.megGroupId = megGroupId;
  }
  if (group.groupName) {
    item.megGroupName = group.groupName;
  }

  const winnerRaw = getMegWinnerFromMap(megGroupWinnerCampaigns, group.groupId);
  if (winnerRaw === undefined || winnerRaw === null || winnerRaw === -1 || winnerRaw === '-1') {
    return item;
  }

  const winner = resolveMegWinner(settings, winnerRaw);
  if (winner) {
    item.winner = winner;
  }

  return item;
}

/** Finds the winner of a mutually exclusive group, whether the group id was stored as a number or as text. */
function getMegWinnerFromMap(
  megGroupWinnerCampaigns: Map<number | string, any> | null | undefined,
  groupId: number | string,
): any {
  if (!megGroupWinnerCampaigns) {
    return undefined;
  }
  if (megGroupWinnerCampaigns.has(groupId)) {
    return megGroupWinnerCampaigns.get(groupId);
  }
  const asNumber = Number(groupId);
  if (!isNaN(asNumber) && megGroupWinnerCampaigns.has(asNumber)) {
    return megGroupWinnerCampaigns.get(asNumber);
  }
  const asString = String(groupId);
  if (megGroupWinnerCampaigns.has(asString)) {
    return megGroupWinnerCampaigns.get(asString);
  }
  return undefined;
}

/**
 * Finds the feature and rule that belong to the campaign that won in a mutually exclusive group.
 *
 * The winner is stored as a campaign id. For a personalize rule, it is stored as
 * `campaignId_variationId`. This looks up the matching feature key and rule key
 * so the QA panel can show them.
 */
function resolveMegWinner(settings: SettingsModel, winnerRaw: string | number): MegWinnerReason | null {
  const parts = String(winnerRaw).split('_');
  const campaignId = Number(parts[0]);
  if (isNaN(campaignId)) {
    return null;
  }
  const variationId = parts.length > 1 ? Number(parts[1]) : null;
  const hasVariationId = variationId !== null && !isNaN(variationId);

  for (const feature of settings.getFeatures() || []) {
    for (const rule of feature.getRules() || []) {
      if (rule.getCampaignId() !== campaignId) {
        continue;
      }
      if (hasVariationId && rule.getType() === CampaignTypeEnum.PERSONALIZE) {
        if (rule.getVariationId() !== variationId) {
          continue;
        }
      }

      const winner: MegWinnerReason = {
        campaignId,
        featureKey: feature.getKey(),
        ruleKey: rule.getRuleKey(),
      };
      const campaignKey = getCampaignKeyFromCampaignId(settings, campaignId);
      if (campaignKey) {
        winner.campaignKey = campaignKey;
      }
      return winner;
    }
  }

  const campaignKey = getCampaignKeyFromCampaignId(settings, campaignId);
  if (campaignKey) {
    return { campaignId, campaignKey };
  }
  return { campaignId };
}
