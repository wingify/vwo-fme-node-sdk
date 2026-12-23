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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSegmentConditionTree = buildSegmentConditionTree;
exports.buildSegmentationReasonItem = buildSegmentationReasonItem;
exports.buildHoldoutEvaluationReasons = buildHoldoutEvaluationReasons;
exports.getRulePreSegmentationDsl = getRulePreSegmentationDsl;
exports.buildSegTrafficReasons = buildSegTrafficReasons;
exports.buildMegFailureReasonItem = buildMegFailureReasonItem;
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
var SegmentOperatorValueEnum_1 = require("../packages/segmentation-evaluator/enums/SegmentOperatorValueEnum");
var SegmentUtil_1 = require("../packages/segmentation-evaluator/utils/SegmentUtil");
var CampaignTypeEnum_1 = require("../enums/CampaignTypeEnum");
var DataTypeUtil_1 = require("./DataTypeUtil");
var CampaignUtil_1 = require("./CampaignUtil");
/** Returns the value that a targeting check expected the user to have. */
function buildLeafExpected(type, operand) {
    var _a;
    if (type === SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.CUSTOM_VARIABLE && (0, DataTypeUtil_1.isObject)(operand)) {
        var kv = (0, SegmentUtil_1.getKeyValue)(operand);
        if ((kv === null || kv === void 0 ? void 0 : kv.key) != null) {
            return _a = {}, _a[String(kv.key)] = kv.value, _a;
        }
    }
    return operand;
}
/** Returns the value that the user actually had for a targeting check. */
function buildLeafActual(type, operand, context) {
    var _a;
    var _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s;
    var customVariables = ((_b = context === null || context === void 0 ? void 0 : context.getCustomVariables) === null || _b === void 0 ? void 0 : _b.call(context)) || {};
    var location = ((_e = (_d = (_c = context === null || context === void 0 ? void 0 : context.getVwo) === null || _c === void 0 ? void 0 : _c.call(context)) === null || _d === void 0 ? void 0 : _d.getLocation) === null || _e === void 0 ? void 0 : _e.call(_d)) || {};
    var uaInfo = ((_h = (_g = (_f = context === null || context === void 0 ? void 0 : context.getVwo) === null || _f === void 0 ? void 0 : _f.call(context)) === null || _g === void 0 ? void 0 : _g.getUaInfo) === null || _h === void 0 ? void 0 : _h.call(_g)) || {};
    // Return the actual value in the same format as the expected value, so the two are easy to compare.
    switch (type) {
        case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.CUSTOM_VARIABLE: {
            if (!(0, DataTypeUtil_1.isObject)(operand)) {
                return undefined;
            }
            var kv = (0, SegmentUtil_1.getKeyValue)(operand);
            if ((kv === null || kv === void 0 ? void 0 : kv.key) == null) {
                return undefined;
            }
            var key = String(kv.key);
            return _a = {},
                _a[key] = Object.prototype.hasOwnProperty.call(customVariables, key) ? customVariables[key] : undefined,
                _a;
        }
        case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.USER:
            return (_j = context === null || context === void 0 ? void 0 : context.getId) === null || _j === void 0 ? void 0 : _j.call(context);
        case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.UA:
            return (_k = context === null || context === void 0 ? void 0 : context.getUserAgent) === null || _k === void 0 ? void 0 : _k.call(context);
        case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.IP:
            return (_l = context === null || context === void 0 ? void 0 : context.getIpAddress) === null || _l === void 0 ? void 0 : _l.call(context);
        case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.BROWSER_VERSION:
            return (_m = uaInfo.browser_version) !== null && _m !== void 0 ? _m : uaInfo.browserVersion;
        case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.OS_VERSION:
            return (_o = uaInfo.os_version) !== null && _o !== void 0 ? _o : uaInfo.osVersion;
        case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.OPERATING_SYSTEM:
            return uaInfo.os;
        case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.BROWSER_AGENT:
            return (_p = uaInfo.browser_string) !== null && _p !== void 0 ? _p : uaInfo.browserString;
        case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.DEVICE_TYPE:
        case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.DEVICE:
            return (_q = uaInfo.device) !== null && _q !== void 0 ? _q : uaInfo.device_type;
        case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.COUNTRY:
            return location.country;
        case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.REGION:
            return location.region;
        case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.CITY:
            return location.city;
        case SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.WEB_CAMPAIGN_VARIATION:
            return (_s = (_r = context === null || context === void 0 ? void 0 : context.getPlatformVariables) === null || _r === void 0 ? void 0 : _r.call(context)) === null || _s === void 0 ? void 0 : _s.webTestingCampaigns;
        default:
            return undefined;
    }
}
/**
 * Checks one targeting condition again to see whether the user passed it.
 * Returns false when there is no service container, or when the check fails with an error.
 */
function evaluateLeafPassed(type, operand, customVariables, serviceContainer) {
    return __awaiter(this, void 0, void 0, function () {
        var _a;
        var _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    if (!serviceContainer) {
                        return [2 /*return*/, false];
                    }
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, serviceContainer
                            .getSegmentationManager()
                            .validateSegmentation((_b = {}, _b[type] = operand, _b), customVariables)];
                case 2: return [2 /*return*/, _c.sent()];
                case 3:
                    _a = _c.sent();
                    return [2 /*return*/, false];
                case 4: return [2 /*return*/];
            }
        });
    });
}
/**
 * Builds the result of one targeting check, including whether it passed.
 * The expected and actual values are added only when the check failed.
 */
function buildLeafCondition(type, operand, context, serviceContainer) {
    return __awaiter(this, void 0, void 0, function () {
        var customVariables, passed, condition;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    customVariables = ((_a = context === null || context === void 0 ? void 0 : context.getCustomVariables) === null || _a === void 0 ? void 0 : _a.call(context)) || {};
                    return [4 /*yield*/, evaluateLeafPassed(type, operand, customVariables, serviceContainer)];
                case 1:
                    passed = _b.sent();
                    condition = {
                        type: type,
                        passed: passed,
                    };
                    if (!passed) {
                        condition.expected = buildLeafExpected(type, operand);
                        condition.actual = buildLeafActual(type, operand, context);
                    }
                    return [2 /*return*/, condition];
            }
        });
    });
}
/**
 * Builds the targeting rules in a form the QA panel can show.
 * Every check and every group says whether it passed.
 * A failed check also includes the expected value and the user's actual value.
 */
function buildSegmentConditionTree(dsl, context, serviceContainer) {
    return __awaiter(this, void 0, void 0, function () {
        var keys, children, _i, keys_1, operator_1, node, operator;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!dsl || !(0, DataTypeUtil_1.isObject)(dsl)) {
                        return [2 /*return*/, null];
                    }
                    keys = Object.keys(dsl);
                    if (keys.length === 0) {
                        return [2 /*return*/, null];
                    }
                    if (!(keys.length > 1)) return [3 /*break*/, 5];
                    children = [];
                    _i = 0, keys_1 = keys;
                    _a.label = 1;
                case 1:
                    if (!(_i < keys_1.length)) return [3 /*break*/, 4];
                    operator_1 = keys_1[_i];
                    return [4 /*yield*/, buildSegmentConditionNode(operator_1, dsl[operator_1], context, serviceContainer)];
                case 2:
                    node = _a.sent();
                    if (node) {
                        children.push(node);
                    }
                    _a.label = 3;
                case 3:
                    _i++;
                    return [3 /*break*/, 1];
                case 4:
                    if (children.length === 0) {
                        return [2 /*return*/, null];
                    }
                    if (children.length === 1) {
                        return [2 /*return*/, children[0]];
                    }
                    return [2 /*return*/, {
                            and: children,
                            passed: children.every(function (child) { return child.passed; }),
                        }];
                case 5:
                    operator = keys[0];
                    return [2 /*return*/, buildSegmentConditionNode(operator, dsl[operator], context, serviceContainer)];
            }
        });
    });
}
/** Builds the result for one part of the targeting rules: an and, or, or not group, or a single check. */
function buildSegmentConditionNode(operator, operand, context, serviceContainer) {
    return __awaiter(this, void 0, void 0, function () {
        var children, _i, operand_1, node, child, children, _a, operand_2, node, child, child;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (!(operator === SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.AND)) return [3 /*break*/, 5];
                    children = [];
                    if (!Array.isArray(operand)) return [3 /*break*/, 4];
                    _i = 0, operand_1 = operand;
                    _b.label = 1;
                case 1:
                    if (!(_i < operand_1.length)) return [3 /*break*/, 4];
                    node = operand_1[_i];
                    if (!(0, DataTypeUtil_1.isObject)(node)) {
                        return [3 /*break*/, 3];
                    }
                    return [4 /*yield*/, buildSegmentConditionTree(node, context, serviceContainer)];
                case 2:
                    child = _b.sent();
                    if (child) {
                        children.push(child);
                    }
                    _b.label = 3;
                case 3:
                    _i++;
                    return [3 /*break*/, 1];
                case 4: return [2 /*return*/, {
                        and: children,
                        passed: children.length > 0 && children.every(function (child) { return child.passed; }),
                    }];
                case 5:
                    if (!(operator === SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.OR)) return [3 /*break*/, 10];
                    children = [];
                    if (!Array.isArray(operand)) return [3 /*break*/, 9];
                    _a = 0, operand_2 = operand;
                    _b.label = 6;
                case 6:
                    if (!(_a < operand_2.length)) return [3 /*break*/, 9];
                    node = operand_2[_a];
                    if (!(0, DataTypeUtil_1.isObject)(node)) {
                        return [3 /*break*/, 8];
                    }
                    return [4 /*yield*/, buildSegmentConditionTree(node, context, serviceContainer)];
                case 7:
                    child = _b.sent();
                    if (child) {
                        children.push(child);
                    }
                    _b.label = 8;
                case 8:
                    _a++;
                    return [3 /*break*/, 6];
                case 9: return [2 /*return*/, {
                        or: children,
                        passed: children.some(function (child) { return child.passed; }),
                    }];
                case 10:
                    if (!(operator === SegmentOperatorValueEnum_1.SegmentOperatorValueEnum.NOT)) return [3 /*break*/, 12];
                    if (!(0, DataTypeUtil_1.isObject)(operand)) {
                        return [2 /*return*/, {
                                not: { type: 'unknown', passed: false },
                                passed: true,
                            }];
                    }
                    return [4 /*yield*/, buildSegmentConditionTree(operand, context, serviceContainer)];
                case 11:
                    child = (_b.sent()) || {
                        type: 'unknown',
                        passed: false,
                    };
                    return [2 /*return*/, {
                            not: child,
                            passed: !child.passed,
                        }];
                case 12: return [2 /*return*/, buildLeafCondition(operator, operand, context, serviceContainer)];
            }
        });
    });
}
/**
 * Builds the segmentation result: whether the user matched the targeting rules.
 * If the user did not match, it also includes the targeting checks so the QA panel
 * can show which check failed.
 */
function buildSegmentationReasonItem(passed, dsl, context, serviceContainer) {
    return __awaiter(this, void 0, void 0, function () {
        var item, conditions;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    item = {
                        type: 'segmentation',
                        passed: passed,
                    };
                    if (!!passed) return [3 /*break*/, 2];
                    return [4 /*yield*/, buildSegmentConditionTree(dsl, context, serviceContainer)];
                case 1:
                    conditions = _a.sent();
                    if (conditions) {
                        item.conditions = conditions;
                    }
                    _a.label = 2;
                case 2: return [2 /*return*/, item];
            }
        });
    });
}
/**
 * Builds the checks for one holdout.
 *
 * The segmentation check is always included. The traffic check is included only
 * when segmentation passed, because traffic is not checked if the user did not
 * match the holdout's targeting rules.
 */
function buildHoldoutEvaluationReasons(evaluation, context, serviceContainer) {
    return __awaiter(this, void 0, void 0, function () {
        var segments, reasons;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    segments = ((_b = (_a = evaluation.holdout).getSegments) === null || _b === void 0 ? void 0 : _b.call(_a)) || {};
                    return [4 /*yield*/, buildSegmentationReasonItem(evaluation.segmentPass, segments, context, serviceContainer)];
                case 1:
                    reasons = [
                        _c.sent()
                    ];
                    if (evaluation.segmentPass) {
                        reasons.push({
                            type: 'traffic',
                            passed: evaluation.isInHoldout,
                        });
                    }
                    return [2 /*return*/, reasons];
            }
        });
    });
}
/**
 * Returns the targeting rules that getFlag uses for this rule.
 *
 * For a rollout or personalize rule, these are the targeting rules of its first variation.
 * For an experiment, these are the targeting rules of the campaign.
 * These must be the same rules used during evaluation, so the QA result describes the check that actually ran.
 */
function getRulePreSegmentationDsl(rule) {
    var _a, _b, _c, _d, _e, _f;
    if (!rule) {
        return {};
    }
    var type = (_a = rule.getType) === null || _a === void 0 ? void 0 : _a.call(rule);
    if (type === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT || type === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE) {
        return ((_e = (_d = (_c = (_b = rule.getVariations) === null || _b === void 0 ? void 0 : _b.call(rule)) === null || _c === void 0 ? void 0 : _c[0]) === null || _d === void 0 ? void 0 : _d.getSegments) === null || _e === void 0 ? void 0 : _e.call(_d)) || {};
    }
    return ((_f = rule.getSegments) === null || _f === void 0 ? void 0 : _f.call(rule)) || {};
}
/**
 * Builds the checks for a rollout, experiment, or personalize rule.
 *
 * The segmentation check is always included. The traffic check is added only
 * when segmentation passed and traffic was checked.
 * If a user was forced into a rule through a whitelist, getFlag records that separately.
 */
function buildSegTrafficReasons(options, context, serviceContainer) {
    return __awaiter(this, void 0, void 0, function () {
        var segments, reasons;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    segments = (_a = options.segments) !== null && _a !== void 0 ? _a : getRulePreSegmentationDsl(options.rule);
                    return [4 /*yield*/, buildSegmentationReasonItem(options.segmentPass, segments, context, serviceContainer)];
                case 1:
                    reasons = [
                        _b.sent()
                    ];
                    if (options.segmentPass && options.trafficPassed !== undefined) {
                        reasons.push({
                            type: 'traffic',
                            passed: options.trafficPassed,
                        });
                    }
                    return [2 /*return*/, reasons];
            }
        });
    });
}
/**
 * Builds the result for a rule that failed because of a mutually exclusive group (MEG).
 *
 * It includes the group id and name. If the campaign that won in that group is known,
 * it also includes that winning flag or rule.
 */
function buildMegFailureReasonItem(settings, campaign, megGroupWinnerCampaigns) {
    var _a, _b, _c, _d, _e, _f;
    var item = {
        type: 'meg',
        passed: false,
    };
    if (!settings || !campaign) {
        return item;
    }
    var variationId = ((_a = campaign.getType) === null || _a === void 0 ? void 0 : _a.call(campaign)) === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE ? ((_f = (_e = (_d = (_c = (_b = campaign.getVariations) === null || _b === void 0 ? void 0 : _b.call(campaign)) === null || _c === void 0 ? void 0 : _c[0]) === null || _d === void 0 ? void 0 : _d.getId) === null || _e === void 0 ? void 0 : _e.call(_d)) !== null && _f !== void 0 ? _f : null) : null;
    var group = (0, CampaignUtil_1.getGroupDetailsIfCampaignPartOfIt)(settings, campaign.getId(), variationId);
    if (group.groupId == null) {
        return item;
    }
    var megGroupId = Number(group.groupId);
    if (!isNaN(megGroupId)) {
        item.megGroupId = megGroupId;
    }
    if (group.groupName) {
        item.megGroupName = group.groupName;
    }
    var winnerRaw = getMegWinnerFromMap(megGroupWinnerCampaigns, group.groupId);
    if (winnerRaw === undefined || winnerRaw === null || winnerRaw === -1 || winnerRaw === '-1') {
        return item;
    }
    var winner = resolveMegWinner(settings, winnerRaw);
    if (winner) {
        item.winner = winner;
    }
    return item;
}
/** Finds the winner of a mutually exclusive group, whether the group id was stored as a number or as text. */
function getMegWinnerFromMap(megGroupWinnerCampaigns, groupId) {
    if (!megGroupWinnerCampaigns) {
        return undefined;
    }
    if (megGroupWinnerCampaigns.has(groupId)) {
        return megGroupWinnerCampaigns.get(groupId);
    }
    var asNumber = Number(groupId);
    if (!isNaN(asNumber) && megGroupWinnerCampaigns.has(asNumber)) {
        return megGroupWinnerCampaigns.get(asNumber);
    }
    var asString = String(groupId);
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
function resolveMegWinner(settings, winnerRaw) {
    var parts = String(winnerRaw).split('_');
    var campaignId = Number(parts[0]);
    if (isNaN(campaignId)) {
        return null;
    }
    var variationId = parts.length > 1 ? Number(parts[1]) : null;
    var hasVariationId = variationId !== null && !isNaN(variationId);
    for (var _i = 0, _a = settings.getFeatures() || []; _i < _a.length; _i++) {
        var feature = _a[_i];
        for (var _b = 0, _c = feature.getRules() || []; _b < _c.length; _b++) {
            var rule = _c[_b];
            if (rule.getCampaignId() !== campaignId) {
                continue;
            }
            if (hasVariationId && rule.getType() === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE) {
                if (rule.getVariationId() !== variationId) {
                    continue;
                }
            }
            var winner = {
                campaignId: campaignId,
                featureKey: feature.getKey(),
                ruleKey: rule.getRuleKey(),
            };
            var campaignKey_1 = (0, CampaignUtil_1.getCampaignKeyFromCampaignId)(settings, campaignId);
            if (campaignKey_1) {
                winner.campaignKey = campaignKey_1;
            }
            return winner;
        }
    }
    var campaignKey = (0, CampaignUtil_1.getCampaignKeyFromCampaignId)(settings, campaignId);
    if (campaignKey) {
        return { campaignId: campaignId, campaignKey: campaignKey };
    }
    return { campaignId: campaignId };
}
//# sourceMappingURL=FlagEvaluationReasonUtil.js.map