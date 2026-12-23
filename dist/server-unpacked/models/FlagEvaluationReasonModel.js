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
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createFlagEvaluationReason = createFlagEvaluationReason;
exports.buildFlagSectionResultDetail = buildFlagSectionResultDetail;
exports.buildFlagEvaluationResultDetail = buildFlagEvaluationResultDetail;
exports.logFlagSectionResult = logFlagSectionResult;
exports.logFlagFinalEvaluationResult = logFlagFinalEvaluationResult;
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
var FlagEvaluationReasonCodeEnum_1 = require("../enums/FlagEvaluationReasonCodeEnum");
var QaEventEnum_1 = require("../enums/QaEventEnum");
var log_messages_1 = require("../enums/log-messages");
var QaAssistantChannel_1 = require("../utils/QaAssistantChannel");
var LogMessageUtil_1 = require("../utils/LogMessageUtil");
/** Creates an evaluation record from a code and any extra details. getFlag uses this to build each record. */
function createFlagEvaluationReason(code, fields) {
    return __assign({ code: code }, (fields || {}));
}
/** Codes for the individual evaluation steps: holdout, rollout, experiment, and personalize. */
var SECTION_RESULT_CODES = [
    FlagEvaluationReasonCodeEnum_1.FlagEvaluationReasonCodeEnum.HOLDOUT_RESULT,
    FlagEvaluationReasonCodeEnum_1.FlagEvaluationReasonCodeEnum.ROLLOUT_RESULT,
    FlagEvaluationReasonCodeEnum_1.FlagEvaluationReasonCodeEnum.EXPERIMENT_RESULT,
    FlagEvaluationReasonCodeEnum_1.FlagEvaluationReasonCodeEnum.PERSONALIZE_RESULT,
];
/** Writes the log message and sends the same result to the QA panel when QA mode is on. */
function logAndDeliverFlagEvaluation(serviceContainer, template, qaEventType, data) {
    var message = (0, LogMessageUtil_1.buildMessage)(template, data);
    serviceContainer.getLogManager().info(message);
    try {
        if (!serviceContainer.isQaMode()) {
            return;
        }
        (0, QaAssistantChannel_1.deliverQaEventToAssistant)({
            type: qaEventType,
            timestamp: Date.now(),
            data: __assign({ level: 'info', message: message }, data),
        });
    }
    catch (_a) {
        // If the QA panel cannot receive the event, getFlag should still finish normally.
    }
}
/** Turns an expected or actual value into short text, for example `{plan:premium}`. */
function formatCompactMap(value) {
    if (value === null || value === undefined) {
        return '{}';
    }
    if (typeof value !== 'object') {
        return String(value);
    }
    var entries = Object.entries(value);
    if (entries.length === 0) {
        return '{}';
    }
    return "{".concat(entries.map(function (_a) {
        var k = _a[0], v = _a[1];
        return "".concat(k, ":").concat(v === undefined ? 'undefined' : String(v));
    }).join(','), "}");
}
/**
 * Finds the individual targeting conditions that failed.
 * Conditions can be nested inside and, or, and not groups, or listed in an array.
 * This looks through those groups and returns only the failed checks themselves.
 */
function collectFailingLeafConditions(node, out) {
    if (out === void 0) { out = []; }
    if (!node || typeof node !== 'object') {
        return out;
    }
    var condition = node;
    var children = Array.isArray(node)
        ? node
        : Array.isArray(condition.and)
            ? condition.and
            : Array.isArray(condition.or)
                ? condition.or
                : undefined;
    if (children) {
        for (var _i = 0, children_1 = children; _i < children_1.length; _i++) {
            var child = children_1[_i];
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
function formatExpectedActual(value) {
    if (value.expected === undefined && value.actual === undefined) {
        return '';
    }
    return "expected=".concat(formatCompactMap(value.expected), " actual=").concat(formatCompactMap(value.actual));
}
/**
 * Describes one check in a short phrase for the log.
 *
 * Example: "segmentation failed | custom_variable failed expected={plan:premium} actual={plan:free}".
 * For a failed MEG check, it also adds the group and the campaign that won.
 */
function formatReasonItemSummary(item) {
    var status = item.passed ? 'passed' : 'failed';
    var summary = "".concat(item.type, " ").concat(status);
    var expectedActual = formatExpectedActual(item);
    if (expectedActual) {
        summary += " | ".concat(expectedActual);
    }
    if (item.conditions !== undefined) {
        var failing = collectFailingLeafConditions(item.conditions).map(function (c) {
            var conditionExpectedActual = formatExpectedActual(c);
            return "".concat(c.type, " failed").concat(conditionExpectedActual ? " ".concat(conditionExpectedActual) : '');
        });
        if (failing.length > 0) {
            summary += " | ".concat(failing.join(', '));
        }
    }
    if (item.type === 'meg') {
        if (typeof item.megGroupName === 'string' && item.megGroupName) {
            summary += " | group=".concat(item.megGroupName);
        }
        else if (item.megGroupId !== undefined && item.megGroupId !== null) {
            summary += " | groupId=".concat(item.megGroupId);
        }
        var winner = item.winner;
        if (winner && typeof winner === 'object') {
            if (winner.featureKey && winner.ruleKey) {
                summary += " | winner=".concat(winner.featureKey, "/").concat(winner.ruleKey);
            }
            else if (winner.campaignKey) {
                summary += " | winner=".concat(winner.campaignKey);
            }
            else if (winner.campaignId !== undefined && winner.campaignId !== null) {
                summary += " | winnerCampaignId=".concat(winner.campaignId);
            }
        }
    }
    if (typeof item.note === 'string' && item.note && !item.passed) {
        summary += " (".concat(item.note, ")");
    }
    return summary;
}
/** Adds the holdout, campaign, and rule identifiers to the detail text when they are known. */
function appendReasonIdentifiers(parts, reason) {
    if (!reason) {
        return;
    }
    if (reason.holdoutId !== undefined && reason.holdoutId !== null) {
        var name_1 = reason.holdoutGroupName ? " (".concat(reason.holdoutGroupName, ")") : '';
        parts.push("holdoutId=".concat(reason.holdoutId).concat(name_1));
    }
    if (reason.campaignKey) {
        parts.push("campaignKey=".concat(reason.campaignKey));
    }
    if (reason.ruleKey) {
        parts.push("ruleKey=".concat(reason.ruleKey));
    }
}
/**
 * Builds the detail text for one evaluation step.
 *
 * It lists the holdout, campaign, and rule when they are known,
 * followed by a short description of each check.
 */
function buildFlagSectionResultDetail(reason) {
    var parts = [];
    appendReasonIdentifiers(parts, reason);
    var reasonSummaries = (reason.reasons || []).map(formatReasonItemSummary);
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
function buildFlagEvaluationResultDetail(isEnabled, reason) {
    var parts = [];
    if (isEnabled) {
        if (reason.winningStage) {
            parts.push("winningStage=".concat(reason.winningStage));
        }
        if (reason.campaignKey) {
            parts.push("campaignKey=".concat(reason.campaignKey));
        }
        if (reason.ruleKey) {
            parts.push("ruleKey=".concat(reason.ruleKey));
        }
        if (reason.variationKey) {
            parts.push("variationKey=".concat(reason.variationKey));
        }
    }
    else {
        var failed = reason.failed_reason;
        parts.push("failed_reason=".concat(String((failed === null || failed === void 0 ? void 0 : failed.code) || reason.code)));
        appendReasonIdentifiers(parts, failed);
        var failingItems = ((failed === null || failed === void 0 ? void 0 : failed.reasons) || []).filter(function (item) { return !item.passed; });
        if (failingItems.length > 0) {
            parts.push(failingItems.map(formatReasonItemSummary).join(', '));
        }
    }
    return parts.length > 0 ? " | ".concat(parts.join(' | ')) : '';
}
/**
 * Logs the result of one holdout, rollout, experiment, or personalize step.
 *
 * getFlag calls this once for each holdout or rule it evaluates.
 * When QA mode is on, the same result is also sent to the QA panel.
 */
function logFlagSectionResult(serviceContainer, reason) {
    var code = String(reason.code);
    var isSectionResult = SECTION_RESULT_CODES.includes(code);
    // Each step code has a log message with the same name, and a QA event named `info.<code>`.
    var template = isSectionResult
        ? log_messages_1.InfoLogMessagesEnum[code]
        : log_messages_1.InfoLogMessagesEnum.FLAG_EVALUATION_RESULT;
    var qaEventType = isSectionResult ? "info.".concat(code) : QaEventEnum_1.QaEventEnum.INFO_FLAG_EVALUATION_RESULT;
    var outcome = reason.success !== false ? 'passed' : 'failed';
    var data = __assign(__assign({}, reason), { outcome: outcome, detail: buildFlagSectionResultDetail(reason), status: String(reason.success !== false) });
    logAndDeliverFlagEvaluation(serviceContainer, template, qaEventType, data);
}
/**
 * Logs whether getFlag ended with the flag enabled or disabled.
 *
 * getFlag calls this once, at the end of the evaluation.
 * When QA mode is on, the same result is also sent to the QA panel.
 */
function logFlagFinalEvaluationResult(serviceContainer, featureKey, isEnabled, userId, reason) {
    var data = __assign(__assign({}, reason), { featureKey: featureKey, status: String(isEnabled), userId: userId, detail: buildFlagEvaluationResultDetail(isEnabled, reason) });
    logAndDeliverFlagEvaluation(serviceContainer, log_messages_1.InfoLogMessagesEnum.FLAG_EVALUATION_RESULT, QaEventEnum_1.QaEventEnum.INFO_FLAG_EVALUATION_RESULT, data);
}
//# sourceMappingURL=FlagEvaluationReasonModel.js.map