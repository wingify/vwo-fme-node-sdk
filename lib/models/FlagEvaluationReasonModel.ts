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
import { QaEventEnum } from '../enums/QaEventEnum';
import { InfoLogMessagesEnum } from '../enums/log-messages';
import { ServiceContainer } from '../services/ServiceContainer';
import { deliverQaEventToAssistant } from '../utils/QaAssistantChannel';
import { buildMessage } from '../utils/LogMessageUtil';

/**
 * One check made during evaluation, such as segmentation, traffic, or MEG.
 *
 * `type` names the check, and `passed` says whether it succeeded.
 * Other details, such as expected and actual values, can be included too.
 * The feature, holdout, and campaign identifiers belong to the surrounding
 * evaluation record, so they are not repeated on each check.
 */
export type FlagEvaluationReasonItem = {
  type: string; // Name of the check, such as `segmentation`, `traffic`, `meg`, or `featureExists`.
  passed: boolean; // Whether this check succeeded.
  [key: string]: unknown; // Extra details for this check, such as `expected`, `actual`, `conditions`, `megGroupName`, `winner`, or `note`.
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
  failed_reason?: FlagEvaluationReason; // The last step that failed, used in the final log.
  [key: string]: unknown;
};

/** Creates an evaluation record from a code and any extra details. getFlag uses this to build each record. */
export function createFlagEvaluationReason(
  code: FlagEvaluationReasonCodeEnum | string,
  fields?: Omit<FlagEvaluationReason, 'code'>,
): FlagEvaluationReason {
  return {
    code,
    ...(fields || {}),
  };
}

/** Codes for the individual evaluation steps: holdout, rollout, experiment, and personalize. */
const SECTION_RESULT_CODES: string[] = [
  FlagEvaluationReasonCodeEnum.HOLDOUT_RESULT,
  FlagEvaluationReasonCodeEnum.ROLLOUT_RESULT,
  FlagEvaluationReasonCodeEnum.EXPERIMENT_RESULT,
  FlagEvaluationReasonCodeEnum.PERSONALIZE_RESULT,
];

/** Writes the log message and sends the same result to the QA panel when QA mode is on. */
function logAndDeliverFlagEvaluation(
  serviceContainer: ServiceContainer,
  template: string,
  qaEventType: string,
  data: Record<string, any>,
): void {
  const message = buildMessage(template, data);
  serviceContainer.getLogManager().info(message);

  try {
    if (!serviceContainer.isQaMode()) {
      return;
    }
    deliverQaEventToAssistant({
      type: qaEventType,
      timestamp: Date.now(),
      data: {
        level: 'info',
        message,
        ...data,
      },
    });
  } catch {
    // If the QA panel cannot receive the event, getFlag should still finish normally.
  }
}

/** Turns an expected or actual value into short text, for example `{plan:premium}`. */
function formatCompactMap(value: unknown): string {
  if (value === null || value === undefined) {
    return '{}';
  }
  if (typeof value !== 'object') {
    return String(value);
  }
  const entries = Object.entries(value as Record<string, unknown>);
  if (entries.length === 0) {
    return '{}';
  }
  return `{${entries.map(([k, v]) => `${k}:${v === undefined ? 'undefined' : String(v)}`).join(',')}}`;
}

/** One part of a targeting condition. It can be a single check or a group joined by and, or, or not. */
type ConditionNode = {
  type?: string;
  passed?: boolean;
  expected?: unknown;
  actual?: unknown;
  and?: ConditionNode[];
  or?: ConditionNode[];
  not?: ConditionNode;
};

/**
 * Finds the individual targeting conditions that failed.
 * Conditions can be nested inside and, or, and not groups, or listed in an array.
 * This looks through those groups and returns only the failed checks themselves.
 */
function collectFailingLeafConditions(node: unknown, out: ConditionNode[] = []): ConditionNode[] {
  if (!node || typeof node !== 'object') {
    return out;
  }

  const condition = node as ConditionNode;
  const children = Array.isArray(node)
    ? node
    : Array.isArray(condition.and)
      ? condition.and
      : Array.isArray(condition.or)
        ? condition.or
        : undefined;

  if (children) {
    for (const child of children) {
      collectFailingLeafConditions(child, out);
    }
    return out;
  }

  if (condition.not && typeof condition.not === 'object') {
    collectFailingLeafConditions(condition.not, out);
    return out;
  }

  if (condition.passed === false && condition.type) {
    out.push(condition);
  }

  return out;
}

/** Adds the expected and actual values to the log text when either one is available. */
function formatExpectedActual(value: Record<string, unknown>): string {
  if (value.expected === undefined && value.actual === undefined) {
    return '';
  }
  return `expected=${formatCompactMap(value.expected)} actual=${formatCompactMap(value.actual)}`;
}

/**
 * Describes one check in a short phrase for the log.
 *
 * Example: "segmentation failed | custom_variable failed expected={plan:premium} actual={plan:free}".
 * For a failed MEG check, it also adds the group and the campaign that won.
 */
function formatReasonItemSummary(item: FlagEvaluationReasonItem): string {
  const status = item.passed ? 'passed' : 'failed';
  let summary = `${item.type} ${status}`;
  const expectedActual = formatExpectedActual(item);
  if (expectedActual) {
    summary += ` | ${expectedActual}`;
  }
  if (item.conditions !== undefined) {
    const failing = collectFailingLeafConditions(item.conditions).map((c) => {
      const conditionExpectedActual = formatExpectedActual(c);
      return `${c.type} failed${conditionExpectedActual ? ` ${conditionExpectedActual}` : ''}`;
    });
    if (failing.length > 0) {
      summary += ` | ${failing.join(', ')}`;
    }
  }
  if (item.type === 'meg') {
    if (typeof item.megGroupName === 'string' && item.megGroupName) {
      summary += ` | group=${item.megGroupName}`;
    } else if (item.megGroupId !== undefined && item.megGroupId !== null) {
      summary += ` | groupId=${item.megGroupId}`;
    }
    const winner = item.winner as
      | { featureKey?: string; ruleKey?: string; campaignKey?: string; campaignId?: number }
      | undefined;
    if (winner && typeof winner === 'object') {
      if (winner.featureKey && winner.ruleKey) {
        summary += ` | winner=${winner.featureKey}/${winner.ruleKey}`;
      } else if (winner.campaignKey) {
        summary += ` | winner=${winner.campaignKey}`;
      } else if (winner.campaignId !== undefined && winner.campaignId !== null) {
        summary += ` | winnerCampaignId=${winner.campaignId}`;
      }
    }
  }
  if (typeof item.note === 'string' && item.note && !item.passed) {
    summary += ` (${item.note})`;
  }
  return summary;
}

/** Adds the holdout, campaign, and rule identifiers to the detail text when they are known. */
function appendReasonIdentifiers(parts: string[], reason?: FlagEvaluationReason): void {
  if (!reason) {
    return;
  }
  if (reason.holdoutId !== undefined && reason.holdoutId !== null) {
    const name = reason.holdoutGroupName ? ` (${reason.holdoutGroupName})` : '';
    parts.push(`holdoutId=${reason.holdoutId}${name}`);
  }
  if (reason.campaignKey) {
    parts.push(`campaignKey=${reason.campaignKey}`);
  }
  if (reason.ruleKey) {
    parts.push(`ruleKey=${reason.ruleKey}`);
  }
}

/**
 * Builds the detail text for one evaluation step.
 *
 * It lists the holdout, campaign, and rule when they are known,
 * followed by a short description of each check.
 */
export function buildFlagSectionResultDetail(reason: FlagEvaluationReason): string {
  const parts: string[] = [];

  appendReasonIdentifiers(parts, reason);

  const reasonSummaries = (reason.reasons || []).map(formatReasonItemSummary);
  if (reasonSummaries.length > 0) {
    parts.push(reasonSummaries.join(', '));
  }

  return parts.join(' | ');
}

/**
 * Builds the detail text for the final getFlag log.
 *
 * When the flag is on, it names the step that enabled it, along with the
 * campaign, rule, and variation.
 * When the flag is off, it names the last step that failed and the checks
 * that failed in that step.
 */
export function buildFlagEvaluationResultDetail(isEnabled: boolean, reason: FlagEvaluationReason): string {
  const parts: string[] = [];

  if (isEnabled) {
    if (reason.winningStage) {
      parts.push(`winningStage=${reason.winningStage}`);
    }
    if (reason.campaignKey) {
      parts.push(`campaignKey=${reason.campaignKey}`);
    }
    if (reason.ruleKey) {
      parts.push(`ruleKey=${reason.ruleKey}`);
    }
    if (reason.variationKey) {
      parts.push(`variationKey=${reason.variationKey}`);
    }
  } else {
    const failed = reason.failed_reason;
    parts.push(`failed_reason=${String(failed?.code || reason.code)}`);
    appendReasonIdentifiers(parts, failed);
    const failingItems = (failed?.reasons || []).filter((item) => !item.passed);
    if (failingItems.length > 0) {
      parts.push(failingItems.map(formatReasonItemSummary).join(', '));
    }
  }

  return parts.length > 0 ? ` | ${parts.join(' | ')}` : '';
}

/**
 * Logs the result of one holdout, rollout, experiment, or personalize step.
 *
 * getFlag calls this once for each holdout or rule it evaluates.
 * When QA mode is on, the same result is also sent to the QA panel.
 */
export function logFlagSectionResult(serviceContainer: ServiceContainer, reason: FlagEvaluationReason): void {
  const code = String(reason.code);
  const isSectionResult = SECTION_RESULT_CODES.includes(code);
  // Each step code has a log message with the same name, and a QA event named `info.<code>`.
  const template = isSectionResult
    ? (InfoLogMessagesEnum as Record<string, string>)[code]
    : InfoLogMessagesEnum.FLAG_EVALUATION_RESULT;
  const qaEventType = isSectionResult ? `info.${code}` : QaEventEnum.INFO_FLAG_EVALUATION_RESULT;
  const outcome = reason.success !== false ? 'passed' : 'failed';
  const data = {
    ...reason,
    outcome,
    detail: buildFlagSectionResultDetail(reason),
    status: String(reason.success !== false),
  };

  logAndDeliverFlagEvaluation(serviceContainer, template, qaEventType, data);
}

/**
 * Logs whether getFlag ended with the flag enabled or disabled.
 *
 * getFlag calls this once, at the end of the evaluation.
 * When QA mode is on, the same result is also sent to the QA panel.
 */
export function logFlagFinalEvaluationResult(
  serviceContainer: ServiceContainer,
  featureKey: string,
  isEnabled: boolean,
  userId: string | number | undefined,
  reason: FlagEvaluationReason,
): void {
  const data = {
    ...reason,
    featureKey,
    status: String(isEnabled),
    userId,
    detail: buildFlagEvaluationResultDetail(isEnabled, reason),
  };
  logAndDeliverFlagEvaluation(
    serviceContainer,
    InfoLogMessagesEnum.FLAG_EVALUATION_RESULT,
    QaEventEnum.INFO_FLAG_EVALUATION_RESULT,
    data,
  );
}
