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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FlagApi = exports.Flag = void 0;
var StorageDecorator_1 = require("../decorators/StorageDecorator");
var ApiEnum_1 = require("../enums/ApiEnum");
var CampaignTypeEnum_1 = require("../enums/CampaignTypeEnum");
var log_messages_1 = require("../enums/log-messages");
var CampaignModel_1 = require("../models/campaign/CampaignModel");
var VariableModel_1 = require("../models/campaign/VariableModel");
var VariationModel_1 = require("../models/campaign/VariationModel");
var ContextModel_1 = require("../models/user/ContextModel");
var logger_1 = require("../packages/logger");
var StorageService_1 = require("../services/StorageService");
var CampaignUtil_1 = require("../utils/CampaignUtil");
var DataTypeUtil_1 = require("../utils/DataTypeUtil");
var DecisionUtil_1 = require("../utils/DecisionUtil");
var FunctionUtil_1 = require("../utils/FunctionUtil");
var LogMessageUtil_1 = require("../utils/LogMessageUtil");
var FlagEvaluationReasonCodeEnum_1 = require("../enums/FlagEvaluationReasonCodeEnum");
var FlagEvaluationReasonModel_1 = require("../models/FlagEvaluationReasonModel");
var PromiseUtil_1 = require("../utils/PromiseUtil");
var RuleEvaluationUtil_1 = require("../utils/RuleEvaluationUtil");
var RetiredFlagUtil_1 = require("../utils/RetiredFlagUtil");
var DebuggerServiceUtil_1 = require("../utils/DebuggerServiceUtil");
var DebuggerCategoryEnum_1 = require("../enums/DebuggerCategoryEnum");
var constants_1 = require("../constants");
var EventDispatchPolicyUtil_1 = require("../utils/EventDispatchPolicyUtil");
var GetFlagsBatchContext_1 = require("../services/GetFlagsBatchContext");
var HoldoutUtil_1 = require("../utils/HoldoutUtil");
var FlagEvaluationReasonUtil_1 = require("../utils/FlagEvaluationReasonUtil");
// QA helpers: skip stored decisions while qaMode is on, or after a force/reset.
var QaSettingsOverrideUtil_1 = require("../utils/QaSettingsOverrideUtil");
var ImpressionUtil_1 = require("../utils/ImpressionUtil");
var DeferredImpressionCollector_1 = require("../utils/DeferredImpressionCollector");
var ImpressionExposureUtil_1 = require("../utils/ImpressionExposureUtil");
var EventEnum_1 = require("../enums/EventEnum");
var NetworkUtil_1 = require("../utils/NetworkUtil");
var Flag = /** @class */ (function () {
    function Flag(isEnabled, sessionId, uuid, variation) {
        this.deferredImpressionPayloads = [];
        this.hasImpressionBeenSent = false;
        this.enabled = isEnabled;
        this.variation = variation;
        this.sessionId = sessionId;
        this.uuid = uuid;
    }
    Flag.prototype.isEnabled = function () {
        return this.enabled;
    };
    Flag.prototype.getSessionId = function () {
        return this.sessionId;
    };
    Flag.prototype.getUUID = function () {
        return this.uuid;
    };
    Flag.prototype.getVariables = function () {
        var _a;
        return ((_a = this.variation) === null || _a === void 0 ? void 0 : _a.getVariables()) || [];
    };
    Flag.prototype.getVariable = function (key, defaultValue) {
        var _a, _b;
        var value = (_b = (_a = this.variation) === null || _a === void 0 ? void 0 : _a.getVariables().find(function (variable) { return VariableModel_1.VariableModel.modelFromDictionary(variable).getKey() === key; })) === null || _b === void 0 ? void 0 : _b.getValue();
        return value !== undefined ? value : defaultValue;
    };
    /**
     * Sends deferred variationShown impressions stashed during fetchFlags.
     * Idempotent: subsequent calls are no-ops after the stash is cleared.
     *
     * @returns {boolean} True when an impression was enqueued or sent, false otherwise.
     */
    Flag.prototype.exposeResult = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                // Transport and the second-call guard live in the util so Flag stays free of the network stack.
                return [2 /*return*/, (0, ImpressionExposureUtil_1.exposeFlagResult)(this)];
            });
        });
    };
    /**
     * Stores the dependencies needed to send deferred impressions from exposeResult().
     *
     * @internal
     * @param exposeDependencies - Service container, context, and feature key used when exposing.
     * @returns {void}
     */
    Flag.prototype.attachExposeDependencies = function (exposeDependencies) {
        // Keep this flag's enabled state, not whatever the caller passed in.
        this.exposeDependencies = __assign(__assign({}, exposeDependencies), { isEnabled: this.enabled });
    };
    /**
     * Returns the dependencies attached for exposeResult().
     *
     * @internal
     * @returns {ExposeDependencies | undefined} Expose dependencies, or undefined when none were attached (e.g. error flags).
     */
    Flag.prototype.getExposeDependencies = function () {
        return this.exposeDependencies;
    };
    /**
     * Appends deferred variationShown payloads collected during evaluation.
     *
     * @internal
     * @param deferredPayloads - Deferred impression payloads to hold until exposeResult().
     * @returns {void}
     */
    Flag.prototype.addDeferredImpressions = function (deferredPayloads) {
        var _a;
        // An empty list means this rule path produced nothing to expose later.
        if (!(deferredPayloads === null || deferredPayloads === void 0 ? void 0 : deferredPayloads.length)) {
            return;
        }
        (_a = this.deferredImpressionPayloads).push.apply(_a, deferredPayloads);
    };
    /**
     * Returns all held impression payloads and clears the stash.
     *
     * @internal
     * @returns {any[]} Copy of the held impression payloads.
     */
    Flag.prototype.consumeDeferredImpressions = function () {
        // Copy before clearing so the caller still has the payloads after the stash is emptied.
        var consumedPayloads = this.deferredImpressionPayloads.slice();
        // Empty now so a second exposeResult cannot send the same payloads.
        this.deferredImpressionPayloads = [];
        return consumedPayloads;
    };
    /**
     * Marks impressions as sent and clears any held payloads, making exposeResult() a no-op.
     *
     * @internal
     * @returns {void}
     */
    Flag.prototype.markImpressionSent = function () {
        // Later exposeResult calls should no-op even if another payload is added.
        this.hasImpressionBeenSent = true;
        this.deferredImpressionPayloads = [];
    };
    /**
     * Returns whether impressions for this flag were already sent.
     *
     * @internal
     * @returns {boolean} True when impressions were sent during evaluation or by exposeResult().
     */
    Flag.prototype.isImpressionAlreadySent = function () {
        return this.hasImpressionBeenSent;
    };
    /**
     * Returns whether this flag still holds deferred impression payloads.
     *
     * @internal
     * @returns {boolean} True when at least one impression payload is waiting for exposeResult().
     */
    Flag.prototype.hasPendingImpressions = function () {
        return this.deferredImpressionPayloads.length > 0;
    };
    return Flag;
}());
exports.Flag = Flag;
var FlagApi = /** @class */ (function () {
    function FlagApi() {
    }
    /**
     * Attaches deferred impression stash + expose deps for Flag.exposeResult().
     *
     * @param flag - Evaluated flag to finalize.
     * @param serviceContainer - Shared SDK service container.
     * @param context - User context used for the evaluation.
     * @param featureKey - Feature key of the evaluated flag.
     * @param isImpressionDispatchEnabled - Whether impressions were dispatched during evaluation.
     * @returns {Flag} The same flag with expose deps and any deferred impressions attached.
     */
    FlagApi.prepareFlagForExposeResult = function (flag, serviceContainer, context, featureKey, isImpressionDispatchEnabled) {
        // exposeResult needs the same client, user, and feature that produced this decision.
        flag.attachExposeDependencies({
            serviceContainer: serviceContainer,
            context: context,
            featureKey: featureKey,
            isEnabled: flag.isEnabled(),
        });
        var deferredPayloads = (0, DeferredImpressionCollector_1.takeDeferredImpressions)();
        if (deferredPayloads.length > 0) {
            // fetchFlags held these back so exposeResult can send them later.
            flag.addDeferredImpressions(deferredPayloads);
        }
        else if (isImpressionDispatchEnabled) {
            // Nothing left to expose: impressions already went out, or this decision had none.
            flag.markImpressionSent();
        }
        return flag;
    };
    /**
     * Evaluates a feature flag for a user inside a deferred-impression collection scope.
     *
     * @param featureKey - Feature key to evaluate.
     * @param context - User context for the evaluation.
     * @param serviceContainer - Shared SDK service container.
     * @returns {Promise<Flag>} The evaluated flag.
     */
    FlagApi.get = function (featureKey, context, serviceContainer) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                // Keep this feature's deferred payloads separate from any parallel evaluation.
                return [2 /*return*/, (0, DeferredImpressionCollector_1.runWithDeferredImpressionScope)(featureKey, function () { return __awaiter(_this, void 0, void 0, function () {
                        var skipStoredDecision;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0:
                                    skipStoredDecision = serviceContainer.isQaMode() || (0, QaSettingsOverrideUtil_1.shouldSkipQaStoredDecision)(featureKey);
                                    _a.label = 1;
                                case 1:
                                    _a.trys.push([1, , 3, 4]);
                                    return [4 /*yield*/, FlagApi.evaluateFlag(featureKey, context, serviceContainer, skipStoredDecision)];
                                case 2: return [2 /*return*/, _a.sent()];
                                case 3:
                                    // One-shot flag from QA reset/close is consumed here; qaMode keeps skipping storage every call.
                                    if ((0, QaSettingsOverrideUtil_1.shouldSkipQaStoredDecision)(featureKey)) {
                                        (0, QaSettingsOverrideUtil_1.consumeQaStoredDecisionSkip)(featureKey);
                                    }
                                    return [7 /*endfinally*/];
                                case 4: return [2 /*return*/];
                            }
                        });
                    }); })];
            });
        });
    };
    /**
     * Runs the full flag evaluation: stored decisions, holdouts, rollout and experiment rules,
     * impressions, MAU usage tracking, and storage writes.
     *
     * @param featureKey - Feature key to evaluate.
     * @param context - User context for the evaluation.
     * @param serviceContainer - Shared SDK service container.
     * @param skipStoredDecision - When true, ignore stored decisions for this evaluation.
     * @returns {Promise<Flag>} The evaluated flag, finalized for exposeResult().
     */
    FlagApi.evaluateFlag = function (featureKey, context, serviceContainer, skipStoredDecision) {
        return __awaiter(this, void 0, void 0, function () {
            var isEnabled, rolloutVariationToReturn, experimentVariationToReturn, shouldCheckForExperimentsRules, lastSectionFailure, winningOutcome, passedRulesInformation, deferredObject, evaluatedFeatureMap, notInHoldoutIds, batchPayload, isSettingsDevModeEnabled, isUserDevModeEnabled, isDevModeForUser, eventDispatchPolicy, isTrackingSuppressed, isImpressionDispatchEnabled, shouldFireImpressionEvents, isTrackingUsageEnabled, isVariationShownFired, feature, decision, debugEventProps, storageService, storedData, _a, storedIsInHoldoutId, storedNotInHoldoutId, applicableHoldouts, _i, applicableHoldouts_1, holdout, _b, matchedHoldouts, notMatchedHoldouts, holdoutPayloads, updatedHoldoutIds, updatedNotInHoldoutIds, _c, holdoutPayloads_1, payload, variation, storedCampaign, variation, updatedNotInHoldoutIds, featureInfo, isRetiredFlag, shouldSendToDacdn, _d, matchedHoldouts, notMatchedHoldouts, holdoutPayloads, holdoutEvaluations, qualifiedHoldoutNames, holdoutResult, _e, holdoutEvaluations_1, evaluation, holdout, result, _f, _g, _h, holdoutPayloads_2, payload, _j, holdoutEvaluations_2, evaluation, holdout, _k, _l, _m, _o, _p, holdoutPayloads_3, payload, rollOutRules, rolloutRulesToEvaluate, _q, rollOutRules_1, rule, evaluateRuleResult, isForceUserApplicable, whitelistedObject, updatedDecision, payload, rolloutSegmentPass, rolloutSegments, rolloutFailReasons, rolloutRuleFailed, passedRolloutCampaign, variation, rolloutSegments, payload, _r, _s, _t, _u, rolloutTrafficFailed, _v, _w, experimentRulesToEvaluate, experimentRules, megGroupWinnerCampaigns, sectionCodeForRule, winningStageForRule, _x, experimentRules_1, rule, sectionCode, _y, preSegmentationResult, whitelistedObject, updatedDecision, payload, experimentSegmentPass, experimentSegments, experimentFailReasons, experimentRuleFailed, campaign, variation, experimentSegments, matchedSectionCode, _z, _0, _1, _2, payload, experimentTrafficFailed, _3, _4, payload, variationToReturn, variationModel;
            var _5, _6, _7, _8, _9, _10;
            var _11, _12, _13, _14, _15, _16, _17, _18, _19, _20, _21, _22, _23, _24, _25;
            return __generator(this, function (_26) {
                switch (_26.label) {
                    case 0:
                        isEnabled = false;
                        rolloutVariationToReturn = null;
                        experimentVariationToReturn = null;
                        shouldCheckForExperimentsRules = false;
                        passedRulesInformation = {};
                        deferredObject = new PromiseUtil_1.Deferred();
                        evaluatedFeatureMap = new Map();
                        notInHoldoutIds = [];
                        batchPayload = [];
                        isSettingsDevModeEnabled = ((_12 = (_11 = serviceContainer.getSettings()) === null || _11 === void 0 ? void 0 : _11.getDevMode) === null || _12 === void 0 ? void 0 : _12.call(_11)) === true;
                        isUserDevModeEnabled = ((_13 = context === null || context === void 0 ? void 0 : context.getIsDevMode) === null || _13 === void 0 ? void 0 : _13.call(context)) === true;
                        isDevModeForUser = isSettingsDevModeEnabled && isUserDevModeEnabled;
                        eventDispatchPolicy = (0, EventDispatchPolicyUtil_1.getActiveEventDispatchPolicy)(serviceContainer);
                        isTrackingSuppressed = !!(serviceContainer.getSuppressTrackingCalls() || ((_14 = (0, GetFlagsBatchContext_1.getCurrentGetFlagsBatchContext)()) === null || _14 === void 0 ? void 0 : _14.suppressTrackingCalls));
                        isImpressionDispatchEnabled = !isDevModeForUser && eventDispatchPolicy.shouldDispatchImpressions && !isTrackingSuppressed;
                        shouldFireImpressionEvents = !isDevModeForUser && !isTrackingSuppressed;
                        isTrackingUsageEnabled = ((_16 = (_15 = serviceContainer.getSettings()) === null || _15 === void 0 ? void 0 : _15.getIsTrackingUsageEnabled) === null || _16 === void 0 ? void 0 : _16.call(_15)) === true;
                        isVariationShownFired = false;
                        feature = (0, FunctionUtil_1.getFeatureFromKey)(serviceContainer.getSettings(), featureKey);
                        decision = {
                            featureName: feature === null || feature === void 0 ? void 0 : feature.getName(),
                            featureId: feature === null || feature === void 0 ? void 0 : feature.getId(),
                            featureKey: feature === null || feature === void 0 ? void 0 : feature.getKey(),
                            userId: context === null || context === void 0 ? void 0 : context.getId(),
                            api: ApiEnum_1.ApiEnum.GET_FLAG,
                            holdoutIDs: [],
                            isPartOfHoldout: false,
                            isHoldoutPresent: false,
                            isUserPartOfCampaign: false,
                        };
                        debugEventProps = {
                            an: ApiEnum_1.ApiEnum.GET_FLAG,
                            uuid: context.getUuid(),
                            fk: feature === null || feature === void 0 ? void 0 : feature.getKey(),
                            sId: context.getSessionId(),
                        };
                        storageService = new StorageService_1.StorageService(serviceContainer);
                        if (!skipStoredDecision) return [3 /*break*/, 1];
                        _a = {};
                        return [3 /*break*/, 3];
                    case 1: return [4 /*yield*/, new StorageDecorator_1.StorageDecorator().getFeatureFromStorage(featureKey, context, storageService, serviceContainer)];
                    case 2:
                        _a = _26.sent();
                        _26.label = 3;
                    case 3:
                        storedData = _a;
                        storedIsInHoldoutId = (_17 = storedData === null || storedData === void 0 ? void 0 : storedData.isInHoldoutId) !== null && _17 !== void 0 ? _17 : storedData === null || storedData === void 0 ? void 0 : storedData.holdoutGroupId;
                        storedNotInHoldoutId = (_18 = storedData === null || storedData === void 0 ? void 0 : storedData.notInHoldoutId) !== null && _18 !== void 0 ? _18 : [];
                        if (!(storedIsInHoldoutId && ((0, DataTypeUtil_1.isArray)(storedIsInHoldoutId) ? storedIsInHoldoutId.length > 0 : true))) return [3 /*break*/, 11];
                        applicableHoldouts = (0, HoldoutUtil_1.getApplicableHoldouts)(serviceContainer.getSettings(), feature.getId());
                        if (!(applicableHoldouts.length > 0)) return [3 /*break*/, 11];
                        _i = 0, applicableHoldouts_1 = applicableHoldouts;
                        _26.label = 4;
                    case 4:
                        if (!(_i < applicableHoldouts_1.length)) return [3 /*break*/, 11];
                        holdout = applicableHoldouts_1[_i];
                        if (!storedIsInHoldoutId.includes(holdout.getId())) return [3 /*break*/, 10];
                        serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.STORED_HOLDOUT_DECISION_FOUND, {
                            featureKey: featureKey,
                            userId: context.getId(),
                            holdoutId: storedIsInHoldoutId,
                        }));
                        return [4 /*yield*/, (0, HoldoutUtil_1.getMatchedHoldouts)(serviceContainer, feature, context, storedData)];
                    case 5:
                        _b = _26.sent(), matchedHoldouts = _b.matchedHoldouts, notMatchedHoldouts = _b.notMatchedHoldouts, holdoutPayloads = _b.holdoutPayloads;
                        updatedHoldoutIds = __spreadArray(__spreadArray([], storedIsInHoldoutId, true), matchedHoldouts.map(function (holdout) { return holdout.getId(); }), true);
                        updatedNotInHoldoutIds = __spreadArray(__spreadArray([], storedNotInHoldoutId, true), notMatchedHoldouts.map(function (holdout) { return holdout.getId(); }), true);
                        // store the updated holdout ids in storage and push the updated not in holdout ids to the notInHoldoutIds array
                        persistGetFlagDecision(featureKey, {
                            featureKey: featureKey,
                            context: context,
                            isInHoldoutId: updatedHoldoutIds,
                            notInHoldoutId: updatedNotInHoldoutIds,
                        }, storageService, serviceContainer);
                        if (!shouldFireImpressionEvents) return [3 /*break*/, 9];
                        if (!serviceContainer.getSettingsService().isGatewayServiceProvided) return [3 /*break*/, 6];
                        for (_c = 0, holdoutPayloads_1 = holdoutPayloads; _c < holdoutPayloads_1.length; _c++) {
                            payload = holdoutPayloads_1[_c];
                            (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, payload.d.event.props.id, payload.d.event.props.variation, context, featureKey, payload);
                        }
                        return [3 /*break*/, 9];
                    case 6:
                        if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 8];
                        return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShownInBatch)(serviceContainer, holdoutPayloads)];
                    case 7:
                        _26.sent();
                        return [3 /*break*/, 9];
                    case 8:
                        (0, ImpressionUtil_1.sendImpressionForVariationShownInBatch)(serviceContainer, holdoutPayloads);
                        _26.label = 9;
                    case 9:
                        // Decision served from holdout storage cache.
                        // The cached holdout variationShown is NOT re-fired, so server has no usage tracking signal.
                        // Send usage tracking call before returning.
                        sendTrackingUsage(serviceContainer, context, isTrackingUsageEnabled, shouldFireImpressionEvents, featureKey); // fire-and-forget
                        // fetchFlags only: rebuild held impressions from the stored holdout so exposeResult()
                        // still has payloads after a reload. No-op for getFlag / getFlags.
                        if (shouldFireImpressionEvents) {
                            collectStoredDecisionImpressions(serviceContainer, feature, context, storedData, {
                                shouldIncludeExperiment: false,
                                shouldIncludeImpactCampaign: false,
                                isEnabled: false,
                            });
                        }
                        deferredObject.resolve(FlagApi.prepareFlagForExposeResult(new Flag(false, context.getSessionId(), context.getUuid(), new VariationModel_1.VariationModel()), serviceContainer, context, featureKey, isImpressionDispatchEnabled));
                        return [2 /*return*/, deferredObject.promise];
                    case 10:
                        _i++;
                        return [3 /*break*/, 4];
                    case 11:
                        if (!((storedData === null || storedData === void 0 ? void 0 : storedData.featureId) && (0, CampaignUtil_1.isFeatureIdPresentInSettings)(serviceContainer.getSettings(), storedData.featureId))) return [3 /*break*/, 16];
                        if (!(storedData === null || storedData === void 0 ? void 0 : storedData.experimentVariationId)) return [3 /*break*/, 14];
                        if (!storedData.experimentKey) return [3 /*break*/, 13];
                        variation = (0, CampaignUtil_1.getVariationFromCampaignKey)(serviceContainer.getSettings(), storedData.experimentKey, storedData.experimentVariationId);
                        if (!variation) return [3 /*break*/, 13];
                        storedCampaign = serviceContainer
                            .getSettings()
                            .getCampaigns()
                            .find(function (campaign) { return campaign.getKey() === storedData.experimentKey; });
                        serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.STORED_VARIATION_FOUND, {
                            variationKey: variation.getKey(),
                            userId: context.getId(),
                            ruleType: storedCampaign ? (0, CampaignUtil_1.getRuleTypeLabel)(storedCampaign) : 'experiment',
                            experimentType: 'experiment',
                            experimentKey: storedData.experimentKey,
                        }));
                        decision.isUserPartOfCampaign = true;
                        // network calls for holdouts that are newly added in settings and are not present in storage
                        return [4 /*yield*/, (0, HoldoutUtil_1.sendNetworkCallsForNotInHoldouts)(serviceContainer, feature, context, decision, storedData, storageService)];
                    case 12:
                        // network calls for holdouts that are newly added in settings and are not present in storage
                        _26.sent();
                        // Experiment decision served from storage cache.
                        // variationShown is NOT re-fired for cached decisions, so server has no usage tracking signal.
                        // Send usage tracking call before returning.
                        sendTrackingUsage(serviceContainer, context, isTrackingUsageEnabled, shouldFireImpressionEvents, featureKey); // fire-and-forget
                        // fetchFlags only: rebuild held impressions from the stored experiment (plus rollout
                        // and impact, if present) so exposeResult() still has payloads after a reload.
                        // No-op for getFlag / getFlags.
                        if (shouldFireImpressionEvents) {
                            collectStoredDecisionImpressions(serviceContainer, feature, context, storedData, {
                                shouldIncludeExperiment: true,
                                shouldIncludeImpactCampaign: true,
                                isEnabled: true,
                            });
                        }
                        // Cached experiment decision served from storage cache.
                        logFlagEvaluationResult(serviceContainer, featureKey, true, context, variation, undefined, {
                            stage: 'storage',
                        });
                        deferredObject.resolve(FlagApi.prepareFlagForExposeResult(new Flag(true, context.getSessionId(), context.getUuid(), variation), serviceContainer, context, featureKey, isImpressionDispatchEnabled));
                        return [2 /*return*/, deferredObject.promise];
                    case 13: return [3 /*break*/, 16];
                    case 14:
                        if (!((storedData === null || storedData === void 0 ? void 0 : storedData.rolloutKey) && (storedData === null || storedData === void 0 ? void 0 : storedData.rolloutId))) return [3 /*break*/, 16];
                        variation = (0, CampaignUtil_1.getVariationFromCampaignKey)(serviceContainer.getSettings(), storedData.rolloutKey, storedData.rolloutVariationId);
                        if (!variation) return [3 /*break*/, 16];
                        serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.STORED_VARIATION_FOUND, {
                            variationKey: variation.getKey(),
                            userId: context.getId(),
                            ruleType: 'rollout',
                            experimentType: 'rollout',
                            experimentKey: storedData.rolloutKey,
                        }));
                        decision.isUserPartOfCampaign = true;
                        serviceContainer.getLogManager().debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.EXPERIMENTS_EVALUATION_WHEN_ROLLOUT_PASSED, {
                            userId: context.getId(),
                        }));
                        return [4 /*yield*/, (0, HoldoutUtil_1.sendNetworkCallsForNotInHoldouts)(serviceContainer, feature, context, decision, storedData, storageService)];
                    case 15:
                        updatedNotInHoldoutIds = _26.sent();
                        // push the updated not in holdout ids to the notInHoldoutIds array
                        notInHoldoutIds.push.apply(notInHoldoutIds, updatedNotInHoldoutIds);
                        // Rollout decision served from storage cache.
                        // variationShown is NOT re-fired for cached rollout decisions.
                        // Usage tracking call will be dispatched at the end if no other experiment rule matches.
                        isEnabled = true;
                        lastSectionFailure = undefined;
                        shouldCheckForExperimentsRules = true;
                        rolloutVariationToReturn = variation;
                        // Cached rollout decision served from storage cache.
                        winningOutcome = { stage: 'storage' };
                        // fetchFlags only: rebuild the stored rollout (and previously stored holdouts).
                        // Experiment rules and the impact campaign are evaluated fresh below, so they are
                        // omitted here. No-op for getFlag / getFlags.
                        if (shouldFireImpressionEvents) {
                            collectStoredDecisionImpressions(serviceContainer, feature, context, storedData, {
                                shouldIncludeExperiment: false,
                                shouldIncludeImpactCampaign: false,
                                isEnabled: true,
                            });
                        }
                        featureInfo = {
                            rolloutId: storedData.rolloutId,
                            rolloutKey: storedData.rolloutKey,
                            rolloutVariationId: storedData.rolloutVariationId,
                        };
                        evaluatedFeatureMap.set(featureKey, featureInfo);
                        Object.assign(passedRulesInformation, featureInfo);
                        _26.label = 16;
                    case 16:
                        if (!(0, DataTypeUtil_1.isObject)(feature) || feature === undefined) {
                            isRetiredFlag = (0, RetiredFlagUtil_1.isFeatureFlagRetired)(featureKey, serviceContainer.getSettings());
                            shouldSendToDacdn = !isRetiredFlag;
                            serviceContainer.getLogManager().errorLog('FEATURE_NOT_FOUND', {
                                featureKey: featureKey,
                            }, debugEventProps, shouldSendToDacdn);
                            // Feature key not found in settings (flag is OFF or not yet created).
                            // No variationShown possible. Send usage tracking call before rejecting.
                            sendTrackingUsage(serviceContainer, context, isTrackingUsageEnabled, shouldFireImpressionEvents, featureKey); // fire-and-forget
                            // log the evaluation result (Feature not found in settings)
                            logFlagEvaluationResult(serviceContainer, featureKey, false, context, undefined, (0, FlagEvaluationReasonModel_1.createFlagEvaluationReason)(FlagEvaluationReasonCodeEnum_1.FlagEvaluationReasonCodeEnum.FEATURE_NOT_FOUND, {
                                featureKey: featureKey,
                                success: false,
                                reasons: [{ type: 'featureExists', passed: false }],
                            }));
                            deferredObject.reject({});
                            return [2 /*return*/, deferredObject.promise];
                        }
                        return [4 /*yield*/, serviceContainer.getSegmentationManager().setContextualData(serviceContainer, feature, context)];
                    case 17:
                        _26.sent();
                        if (!!isEnabled) return [3 /*break*/, 32];
                        return [4 /*yield*/, (0, HoldoutUtil_1.getMatchedHoldouts)(serviceContainer, feature, context, storedData)];
                    case 18:
                        _d = _26.sent(), matchedHoldouts = _d.matchedHoldouts, notMatchedHoldouts = _d.notMatchedHoldouts, holdoutPayloads = _d.holdoutPayloads, holdoutEvaluations = _d.holdoutEvaluations;
                        decision.isPartOfHoldout = matchedHoldouts !== null && matchedHoldouts.length > 0;
                        if ((matchedHoldouts !== null && matchedHoldouts.length > 0) ||
                            (notMatchedHoldouts !== null && notMatchedHoldouts.length > 0)) {
                            decision.isHoldoutPresent = true;
                        }
                        if (!(matchedHoldouts !== null && matchedHoldouts.length > 0)) return [3 /*break*/, 27];
                        qualifiedHoldoutNames = matchedHoldouts.map(function (holdout) { return holdout.getName(); }).join(',');
                        decision.holdoutIDs = matchedHoldouts.map(function (holdout) { return holdout.getId(); });
                        serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.USER_IN_HOLDOUT_GROUP, {
                            userId: context.getId(),
                            holdoutGroupName: qualifiedHoldoutNames,
                            featureKey: featureKey,
                        }));
                        holdoutResult = void 0;
                        _e = 0, holdoutEvaluations_1 = holdoutEvaluations;
                        _26.label = 19;
                    case 19:
                        if (!(_e < holdoutEvaluations_1.length)) return [3 /*break*/, 22];
                        evaluation = holdoutEvaluations_1[_e];
                        holdout = evaluation.holdout;
                        _f = FlagEvaluationReasonModel_1.createFlagEvaluationReason;
                        _g = [FlagEvaluationReasonCodeEnum_1.FlagEvaluationReasonCodeEnum.HOLDOUT_RESULT];
                        _5 = {
                            featureKey: featureKey,
                            success: !evaluation.isInHoldout,
                            holdoutId: holdout.getId(),
                            holdoutGroupName: holdout.getName()
                        };
                        return [4 /*yield*/, (0, FlagEvaluationReasonUtil_1.buildHoldoutEvaluationReasons)(evaluation, context, serviceContainer)];
                    case 20:
                        result = _f.apply(void 0, _g.concat([(_5.reasons = _26.sent(),
                                _5)]));
                        (0, FlagEvaluationReasonModel_1.logFlagSectionResult)(serviceContainer, result);
                        if (evaluation.isInHoldout) {
                            holdoutResult = result;
                        }
                        _26.label = 21;
                    case 21:
                        _e++;
                        return [3 /*break*/, 19];
                    case 22:
                        lastSectionFailure = holdoutResult;
                        persistGetFlagDecision(featureKey, {
                            featureKey: featureKey,
                            context: context,
                            isInHoldoutId: matchedHoldouts.map(function (holdout) { return holdout.getId(); }),
                            notInHoldoutId: notMatchedHoldouts.map(function (holdout) { return holdout.getId(); }),
                        }, storageService, serviceContainer);
                        decision['isEnabled'] = false;
                        _sanitizeDecisionForIntegrations(decision, context);
                        serviceContainer.getHooksService().set(decision);
                        serviceContainer.getHooksService().execute(serviceContainer.getHooksService().get());
                        if (!shouldFireImpressionEvents) return [3 /*break*/, 26];
                        if (!serviceContainer.getSettingsService().isGatewayServiceProvided) return [3 /*break*/, 23];
                        for (_h = 0, holdoutPayloads_2 = holdoutPayloads; _h < holdoutPayloads_2.length; _h++) {
                            payload = holdoutPayloads_2[_h];
                            (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, payload.d.event.props.id, payload.d.event.props.variation, context, featureKey, payload);
                        }
                        return [3 /*break*/, 26];
                    case 23:
                        if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 25];
                        return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShownInBatch)(serviceContainer, holdoutPayloads)];
                    case 24:
                        _26.sent();
                        return [3 /*break*/, 26];
                    case 25:
                        (0, ImpressionUtil_1.sendImpressionForVariationShownInBatch)(serviceContainer, holdoutPayloads);
                        _26.label = 26;
                    case 26:
                        // Holdout variationShown(variation=1) was fired above — server handles usage tracking.
                        // No explicit usage tracking call needed here.
                        // log the evaluation result (User excluded due to holdout)
                        logFlagEvaluationResult(serviceContainer, featureKey, false, context, undefined, holdoutResult);
                        deferredObject.resolve(FlagApi.prepareFlagForExposeResult(new Flag(false, context.getSessionId(), context.getUuid(), new VariationModel_1.VariationModel()), serviceContainer, context, featureKey, isImpressionDispatchEnabled));
                        return [2 /*return*/, deferredObject.promise];
                    case 27:
                        serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.USER_NOT_EXCLUDED_DUE_TO_HOLDOUT, {
                            featureKey: featureKey,
                            userId: context.getId(),
                        }));
                        _j = 0, holdoutEvaluations_2 = holdoutEvaluations;
                        _26.label = 28;
                    case 28:
                        if (!(_j < holdoutEvaluations_2.length)) return [3 /*break*/, 31];
                        evaluation = holdoutEvaluations_2[_j];
                        holdout = evaluation.holdout;
                        _k = FlagEvaluationReasonModel_1.logFlagSectionResult;
                        _l = [serviceContainer];
                        _m = FlagEvaluationReasonModel_1.createFlagEvaluationReason;
                        _o = [FlagEvaluationReasonCodeEnum_1.FlagEvaluationReasonCodeEnum.HOLDOUT_RESULT];
                        _6 = {
                            featureKey: featureKey,
                            success: !evaluation.isInHoldout,
                            holdoutId: holdout.getId(),
                            holdoutGroupName: holdout.getName()
                        };
                        return [4 /*yield*/, (0, FlagEvaluationReasonUtil_1.buildHoldoutEvaluationReasons)(evaluation, context, serviceContainer)];
                    case 29:
                        _k.apply(void 0, _l.concat([_m.apply(void 0, _o.concat([(_6.reasons = _26.sent(),
                                    _6)]))]));
                        _26.label = 30;
                    case 30:
                        _j++;
                        return [3 /*break*/, 28];
                    case 31:
                        notInHoldoutIds.push.apply(notInHoldoutIds, notMatchedHoldouts.map(function (holdout) { return holdout.getId(); }));
                        if (shouldFireImpressionEvents) {
                            if (serviceContainer.getSettingsService().isGatewayServiceProvided) {
                                for (_p = 0, holdoutPayloads_3 = holdoutPayloads; _p < holdoutPayloads_3.length; _p++) {
                                    payload = holdoutPayloads_3[_p];
                                    (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, payload.d.event.props.id, payload.d.event.props.variation, context, featureKey, payload);
                                }
                            }
                            else {
                                batchPayload.push.apply(batchPayload, holdoutPayloads);
                            }
                            // Usage tracking optimization: holdout variationShown(variation=2) was dispatched above.
                            // server will handle usage tracking from that event. Mark flag so Point 4 skips our usage tracking call
                            // to avoid an unnecessary duplicate network round trip.
                            if (holdoutPayloads.length > 0 && isImpressionDispatchEnabled) {
                                isVariationShownFired = true;
                            }
                        }
                        _26.label = 32;
                    case 32:
                        rollOutRules = (0, FunctionUtil_1.getSpecificRulesBasedOnType)(feature, CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT);
                        if (!(rollOutRules.length > 0 && !isEnabled)) return [3 /*break*/, 59];
                        rolloutRulesToEvaluate = [];
                        _q = 0, rollOutRules_1 = rollOutRules;
                        _26.label = 33;
                    case 33:
                        if (!(_q < rollOutRules_1.length)) return [3 /*break*/, 49];
                        rule = rollOutRules_1[_q];
                        return [4 /*yield*/, (0, RuleEvaluationUtil_1.evaluateRule)(serviceContainer, feature, rule, context, evaluatedFeatureMap, null, storageService, decision)];
                    case 34:
                        evaluateRuleResult = _26.sent();
                        isForceUserApplicable = evaluateRuleResult[constants_1.Constants.KEY_FORCED_USER_CHECK];
                        whitelistedObject = evaluateRuleResult.whitelistedObject, updatedDecision = evaluateRuleResult.updatedDecision, payload = evaluateRuleResult.payload, rolloutSegmentPass = evaluateRuleResult.segmentPass;
                        Object.assign(decision, updatedDecision);
                        if (payload && isImpressionDispatchEnabled) {
                            isVariationShownFired = true;
                        }
                        if (!isForceUserApplicable) return [3 /*break*/, 46];
                        if (!((0, DataTypeUtil_1.isObject)(whitelistedObject) && Object.keys(whitelistedObject).length > 0)) return [3 /*break*/, 40];
                        // set the flag to true if the whitelisted object is not null and has some variations
                        isEnabled = true;
                        lastSectionFailure = undefined;
                        shouldCheckForExperimentsRules = true;
                        rolloutVariationToReturn = whitelistedObject.variation;
                        winningOutcome = winningFromCampaign('rollout', rule);
                        decision['isUserPartOfCampaign'] = true;
                        // Log the rollout result (Forced user matched this rollout)
                        (0, FlagEvaluationReasonModel_1.logFlagSectionResult)(serviceContainer, (0, FlagEvaluationReasonModel_1.createFlagEvaluationReason)(FlagEvaluationReasonCodeEnum_1.FlagEvaluationReasonCodeEnum.ROLLOUT_RESULT, {
                            featureKey: featureKey,
                            success: true,
                            campaignKey: rule.getKey(),
                            ruleKey: rule.getRuleKey(),
                            reasons: [{ type: 'whitelisting', passed: true }],
                        }));
                        // set the evaluated feature map with the rollout id, rollout key, and rollout variation id
                        evaluatedFeatureMap.set(featureKey, {
                            rolloutId: rule.getId(),
                            rolloutKey: rule.getKey(),
                            rolloutVariationId: whitelistedObject.variationId,
                        });
                        _updateIntegrationsDecisionObject(rule, whitelistedObject.variation, passedRulesInformation, decision);
                        if (!!isDevModeForUser) return [3 /*break*/, 39];
                        if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 38];
                        if (!(serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null)) return [3 /*break*/, 36];
                        return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, rule.getId(), whitelistedObject.variationId, context, featureKey, payload)];
                    case 35:
                        _26.sent();
                        return [3 /*break*/, 37];
                    case 36:
                        if (payload != null) {
                            // push payload to batch payload if gateway service is not provided
                            batchPayload.push(payload);
                        }
                        _26.label = 37;
                    case 37: return [3 /*break*/, 39];
                    case 38:
                        // send impression for variation shown
                        if (serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null) {
                            (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, rule.getId(), whitelistedObject.variationId, context, featureKey, payload);
                        }
                        else {
                            if (payload != null) {
                                // push payload to batch payload if gateway service is not provided
                                batchPayload.push(payload);
                            }
                        }
                        _26.label = 39;
                    case 39: return [3 /*break*/, 49];
                    case 40:
                        // if pre segment passed, then break the loop and check the traffic allocation
                        rolloutRulesToEvaluate.push(rule);
                        if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 44];
                        if (!(serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null)) return [3 /*break*/, 42];
                        return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, rule.getId(), (_19 = rule.getVariations()[0]) === null || _19 === void 0 ? void 0 : _19.getId(), context, featureKey, payload)];
                    case 41:
                        _26.sent();
                        return [3 /*break*/, 43];
                    case 42:
                        if (payload != null) {
                            batchPayload.push(payload);
                        }
                        _26.label = 43;
                    case 43: return [3 /*break*/, 45];
                    case 44:
                        if (serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null) {
                            (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, rule.getId(), (_20 = rule.getVariations()[0]) === null || _20 === void 0 ? void 0 : _20.getId(), context, featureKey, payload);
                        }
                        else {
                            if (payload != null) {
                                batchPayload.push(payload);
                            }
                        }
                        _26.label = 45;
                    case 45:
                        evaluatedFeatureMap.set(featureKey, {
                            rolloutId: rule.getId(),
                            rolloutKey: rule.getKey(),
                            rolloutVariationId: (_21 = rule.getVariations()[0]) === null || _21 === void 0 ? void 0 : _21.getId(),
                        });
                        return [3 /*break*/, 49];
                    case 46:
                        rolloutSegments = (0, FlagEvaluationReasonUtil_1.getRulePreSegmentationDsl)(rule);
                        return [4 /*yield*/, (0, FlagEvaluationReasonUtil_1.buildSegTrafficReasons)({ segmentPass: !!rolloutSegmentPass, segments: rolloutSegments }, context, serviceContainer)];
                    case 47:
                        rolloutFailReasons = _26.sent();
                        // evaluateRule failed with empty/pass segments → forced-off or MEG (not traffic).
                        if (rolloutSegmentPass) {
                            rolloutFailReasons.push({
                                type: 'whitelisting',
                                passed: false,
                                note: 'forced-off or MEG',
                            });
                        }
                        rolloutRuleFailed = (0, FlagEvaluationReasonModel_1.createFlagEvaluationReason)(FlagEvaluationReasonCodeEnum_1.FlagEvaluationReasonCodeEnum.ROLLOUT_RESULT, {
                            featureKey: featureKey,
                            success: false,
                            campaignKey: rule.getKey(),
                            ruleKey: rule.getRuleKey(),
                            reasons: rolloutFailReasons,
                        });
                        (0, FlagEvaluationReasonModel_1.logFlagSectionResult)(serviceContainer, rolloutRuleFailed);
                        if (!isEnabled) {
                            lastSectionFailure = rolloutRuleFailed;
                        }
                        return [3 /*break*/, 48]; // if rule does not satisfy, then check for other ROLLOUT rules
                    case 48:
                        _q++;
                        return [3 /*break*/, 33];
                    case 49:
                        if (!(rolloutRulesToEvaluate.length > 0)) return [3 /*break*/, 58];
                        passedRolloutCampaign = new CampaignModel_1.CampaignModel().modelFromDictionary(rolloutRulesToEvaluate[0]);
                        variation = (0, DecisionUtil_1.evaluateTrafficAndGetVariation)(serviceContainer, passedRolloutCampaign, context);
                        rolloutSegments = (0, FlagEvaluationReasonUtil_1.getRulePreSegmentationDsl)(passedRolloutCampaign);
                        if (!((0, DataTypeUtil_1.isObject)(variation) && Object.keys(variation).length > 0)) return [3 /*break*/, 56];
                        isEnabled = true;
                        shouldCheckForExperimentsRules = true;
                        rolloutVariationToReturn = variation;
                        decision['isUserPartOfCampaign'] = true;
                        lastSectionFailure = undefined;
                        winningOutcome = winningFromCampaign('rollout', passedRolloutCampaign);
                        _updateIntegrationsDecisionObject(passedRolloutCampaign, variation, passedRulesInformation, decision);
                        if (!shouldFireImpressionEvents) return [3 /*break*/, 54];
                        payload = (0, NetworkUtil_1.getTrackUserPayloadData)(serviceContainer, EventEnum_1.EventEnum.VARIATION_SHOWN, passedRolloutCampaign.getId(), variation.getId(), context);
                        if (payload && isImpressionDispatchEnabled) {
                            isVariationShownFired = true;
                        }
                        if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 53];
                        if (!(serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null)) return [3 /*break*/, 51];
                        return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, passedRolloutCampaign.getId(), variation.getId(), context, featureKey, payload)];
                    case 50:
                        _26.sent();
                        return [3 /*break*/, 52];
                    case 51:
                        if (payload != null) {
                            batchPayload.push(payload);
                        }
                        _26.label = 52;
                    case 52: return [3 /*break*/, 54];
                    case 53:
                        if (serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null) {
                            (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, passedRolloutCampaign.getId(), variation.getId(), context, featureKey, payload);
                        }
                        else {
                            if (payload != null) {
                                batchPayload.push(payload);
                            }
                        }
                        _26.label = 54;
                    case 54:
                        _r = FlagEvaluationReasonModel_1.logFlagSectionResult;
                        _s = [serviceContainer];
                        _t = FlagEvaluationReasonModel_1.createFlagEvaluationReason;
                        _u = [FlagEvaluationReasonCodeEnum_1.FlagEvaluationReasonCodeEnum.ROLLOUT_RESULT];
                        _7 = {
                            featureKey: featureKey,
                            success: true,
                            campaignKey: passedRolloutCampaign.getKey()
                        };
                        return [4 /*yield*/, (0, FlagEvaluationReasonUtil_1.buildSegTrafficReasons)({ segmentPass: true, trafficPassed: true, segments: rolloutSegments }, context, serviceContainer)];
                    case 55:
                        _r.apply(void 0, _s.concat([_t.apply(void 0, _u.concat([(_7.reasons = _26.sent(),
                                    _7)]))]));
                        return [3 /*break*/, 58];
                    case 56:
                        _v = FlagEvaluationReasonModel_1.createFlagEvaluationReason;
                        _w = [FlagEvaluationReasonCodeEnum_1.FlagEvaluationReasonCodeEnum.ROLLOUT_RESULT];
                        _8 = {
                            featureKey: featureKey,
                            success: false,
                            campaignKey: passedRolloutCampaign.getKey(),
                            ruleKey: passedRolloutCampaign.getRuleKey()
                        };
                        return [4 /*yield*/, (0, FlagEvaluationReasonUtil_1.buildSegTrafficReasons)({ segmentPass: true, trafficPassed: false, segments: rolloutSegments }, context, serviceContainer)];
                    case 57:
                        rolloutTrafficFailed = _v.apply(void 0, _w.concat([(_8.reasons = _26.sent(),
                                _8)]));
                        lastSectionFailure = rolloutTrafficFailed;
                        (0, FlagEvaluationReasonModel_1.logFlagSectionResult)(serviceContainer, rolloutTrafficFailed);
                        _26.label = 58;
                    case 58: return [3 /*break*/, 60];
                    case 59:
                        if (rollOutRules.length === 0) {
                            serviceContainer
                                .getLogManager()
                                .debug((0, LogMessageUtil_1.buildMessage)(log_messages_1.DebugLogMessagesEnum.EXPERIMENTS_EVALUATION_WHEN_NO_ROLLOUT_PRESENT));
                            shouldCheckForExperimentsRules = true;
                        }
                        _26.label = 60;
                    case 60:
                        // No rollout rules in settings — one info line for QA, then experiments.
                        if (shouldCheckForExperimentsRules && rollOutRules.length === 0) {
                            (0, FlagEvaluationReasonModel_1.logFlagSectionResult)(serviceContainer, (0, FlagEvaluationReasonModel_1.createFlagEvaluationReason)(FlagEvaluationReasonCodeEnum_1.FlagEvaluationReasonCodeEnum.ROLLOUT_RESULT, {
                                featureKey: featureKey,
                                success: true,
                                reasons: [{ type: 'rolloutRules', passed: true, note: 'none configured' }],
                            }));
                        }
                        if (!shouldCheckForExperimentsRules) return [3 /*break*/, 83];
                        experimentRulesToEvaluate = [];
                        experimentRules = (0, FunctionUtil_1.getAllExperimentRules)(feature);
                        megGroupWinnerCampaigns = new Map();
                        sectionCodeForRule = function (rule) {
                            return rule.getType() === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE
                                ? FlagEvaluationReasonCodeEnum_1.FlagEvaluationReasonCodeEnum.PERSONALIZE_RESULT
                                : FlagEvaluationReasonCodeEnum_1.FlagEvaluationReasonCodeEnum.EXPERIMENT_RESULT;
                        };
                        winningStageForRule = function (rule) {
                            return rule.getType() === CampaignTypeEnum_1.CampaignTypeEnum.PERSONALIZE ? 'personalize' : 'experiment';
                        };
                        _x = 0, experimentRules_1 = experimentRules;
                        _26.label = 61;
                    case 61:
                        if (!(_x < experimentRules_1.length)) return [3 /*break*/, 72];
                        rule = experimentRules_1[_x];
                        sectionCode = sectionCodeForRule(rule);
                        return [4 /*yield*/, (0, RuleEvaluationUtil_1.evaluateRule)(serviceContainer, feature, rule, context, evaluatedFeatureMap, megGroupWinnerCampaigns, storageService, decision)];
                    case 62:
                        _y = _26.sent(), preSegmentationResult = _y.preSegmentationResult, whitelistedObject = _y.whitelistedObject, updatedDecision = _y.updatedDecision, payload = _y.payload, experimentSegmentPass = _y.segmentPass;
                        Object.assign(decision, updatedDecision);
                        if (payload && isImpressionDispatchEnabled) {
                            isVariationShownFired = true;
                        }
                        if (!preSegmentationResult) return [3 /*break*/, 69];
                        if (!(whitelistedObject === null)) return [3 /*break*/, 63];
                        // whitelistedObject will be null if pre segment passed but whitelisting failed
                        experimentRulesToEvaluate.push(rule);
                        return [3 /*break*/, 68];
                    case 63:
                        isEnabled = true;
                        lastSectionFailure = undefined;
                        decision['isUserPartOfCampaign'] = true;
                        experimentVariationToReturn = whitelistedObject.variation;
                        winningOutcome = winningFromCampaign(winningStageForRule(rule), rule);
                        // QA section: forced user matched this experiment / personalize rule.
                        (0, FlagEvaluationReasonModel_1.logFlagSectionResult)(serviceContainer, (0, FlagEvaluationReasonModel_1.createFlagEvaluationReason)(sectionCode, {
                            featureKey: featureKey,
                            success: true,
                            campaignKey: rule.getKey(),
                            ruleKey: rule.getRuleKey(),
                            reasons: [{ type: 'whitelisting', passed: true }],
                        }));
                        Object.assign(passedRulesInformation, {
                            experimentId: rule.getId(),
                            experimentKey: rule.getKey(),
                            experimentVariationId: whitelistedObject.variationId,
                        });
                        if (!shouldFireImpressionEvents) return [3 /*break*/, 68];
                        if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 67];
                        if (!(serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null)) return [3 /*break*/, 65];
                        return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, rule.getId(), whitelistedObject.variationId, context, featureKey, payload)];
                    case 64:
                        _26.sent();
                        return [3 /*break*/, 66];
                    case 65:
                        if (payload != null) {
                            batchPayload.push(payload);
                        }
                        _26.label = 66;
                    case 66: return [3 /*break*/, 68];
                    case 67:
                        if (serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null) {
                            (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, rule.getId(), whitelistedObject.variationId, context, featureKey, payload);
                        }
                        else {
                            if (payload != null) {
                                batchPayload.push(payload);
                            }
                        }
                        _26.label = 68;
                    case 68: return [3 /*break*/, 72];
                    case 69:
                        experimentSegments = (0, FlagEvaluationReasonUtil_1.getRulePreSegmentationDsl)(rule);
                        return [4 /*yield*/, (0, FlagEvaluationReasonUtil_1.buildSegTrafficReasons)({ segmentPass: !!experimentSegmentPass, segments: experimentSegments }, context, serviceContainer)];
                    case 70:
                        experimentFailReasons = _26.sent();
                        // Segments passed but rule failed → often MEG (mutual exclusion group).
                        if (experimentSegmentPass) {
                            experimentFailReasons.push((0, FlagEvaluationReasonUtil_1.buildMegFailureReasonItem)(serviceContainer.getSettings(), rule, megGroupWinnerCampaigns));
                        }
                        experimentRuleFailed = (0, FlagEvaluationReasonModel_1.createFlagEvaluationReason)(sectionCode, {
                            featureKey: featureKey,
                            success: false,
                            campaignKey: rule.getKey(),
                            ruleKey: rule.getRuleKey(),
                            reasons: experimentFailReasons,
                        });
                        (0, FlagEvaluationReasonModel_1.logFlagSectionResult)(serviceContainer, experimentRuleFailed);
                        if (!isEnabled) {
                            lastSectionFailure = experimentRuleFailed;
                        }
                        return [3 /*break*/, 71];
                    case 71:
                        _x++;
                        return [3 /*break*/, 61];
                    case 72:
                        if (!(experimentRulesToEvaluate.length > 0)) return [3 /*break*/, 82];
                        campaign = new CampaignModel_1.CampaignModel().modelFromDictionary(experimentRulesToEvaluate[0]);
                        variation = (0, DecisionUtil_1.evaluateTrafficAndGetVariation)(serviceContainer, campaign, context);
                        experimentSegments = (0, FlagEvaluationReasonUtil_1.getRulePreSegmentationDsl)(campaign);
                        matchedSectionCode = sectionCodeForRule(campaign);
                        if (!((0, DataTypeUtil_1.isObject)(variation) && Object.keys(variation).length > 0)) return [3 /*break*/, 79];
                        isEnabled = true;
                        lastSectionFailure = undefined;
                        decision['isUserPartOfCampaign'] = true;
                        experimentVariationToReturn = variation;
                        winningOutcome = winningFromCampaign(winningStageForRule(campaign), campaign);
                        _updateIntegrationsDecisionObject(campaign, variation, passedRulesInformation, decision);
                        _z = FlagEvaluationReasonModel_1.logFlagSectionResult;
                        _0 = [serviceContainer];
                        _1 = FlagEvaluationReasonModel_1.createFlagEvaluationReason;
                        _2 = [matchedSectionCode];
                        _9 = {
                            featureKey: featureKey,
                            success: true,
                            campaignKey: campaign.getKey(),
                            ruleKey: campaign.getRuleKey()
                        };
                        return [4 /*yield*/, (0, FlagEvaluationReasonUtil_1.buildSegTrafficReasons)({ segmentPass: true, trafficPassed: true, segments: experimentSegments }, context, serviceContainer)];
                    case 73:
                        _z.apply(void 0, _0.concat([_1.apply(void 0, _2.concat([(_9.reasons = _26.sent(),
                                    _9)]))]));
                        if (!shouldFireImpressionEvents) return [3 /*break*/, 78];
                        payload = (0, NetworkUtil_1.getTrackUserPayloadData)(serviceContainer, EventEnum_1.EventEnum.VARIATION_SHOWN, campaign.getId(), variation.getId(), context);
                        if (payload && isImpressionDispatchEnabled) {
                            isVariationShownFired = true;
                        }
                        if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 77];
                        if (!(serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null)) return [3 /*break*/, 75];
                        return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, campaign.getId(), variation.getId(), context, featureKey, payload)];
                    case 74:
                        _26.sent();
                        return [3 /*break*/, 76];
                    case 75:
                        if (payload != null) {
                            batchPayload.push(payload);
                        }
                        _26.label = 76;
                    case 76: return [3 /*break*/, 78];
                    case 77:
                        if (serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null) {
                            (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, campaign.getId(), variation.getId(), context, featureKey, payload);
                        }
                        else {
                            if (payload != null) {
                                batchPayload.push(payload);
                            }
                        }
                        _26.label = 78;
                    case 78: return [3 /*break*/, 81];
                    case 79:
                        if (!!isEnabled) return [3 /*break*/, 81];
                        _3 = FlagEvaluationReasonModel_1.createFlagEvaluationReason;
                        _4 = [matchedSectionCode];
                        _10 = {
                            featureKey: featureKey,
                            success: false,
                            campaignKey: campaign.getKey(),
                            ruleKey: campaign.getRuleKey()
                        };
                        return [4 /*yield*/, (0, FlagEvaluationReasonUtil_1.buildSegTrafficReasons)({ segmentPass: true, trafficPassed: false, segments: experimentSegments }, context, serviceContainer)];
                    case 80:
                        experimentTrafficFailed = _3.apply(void 0, _4.concat([(_10.reasons = _26.sent(),
                                _10)]));
                        lastSectionFailure = experimentTrafficFailed;
                        (0, FlagEvaluationReasonModel_1.logFlagSectionResult)(serviceContainer, experimentTrafficFailed);
                        _26.label = 81;
                    case 81: return [3 /*break*/, 83];
                    case 82:
                        if (experimentRules.length === 0) {
                            (0, FlagEvaluationReasonModel_1.logFlagSectionResult)(serviceContainer, (0, FlagEvaluationReasonModel_1.createFlagEvaluationReason)(FlagEvaluationReasonCodeEnum_1.FlagEvaluationReasonCodeEnum.EXPERIMENT_RESULT, {
                                featureKey: featureKey,
                                success: true,
                                reasons: [{ type: 'experimentRules', passed: true, note: 'none configured' }],
                            }));
                        }
                        _26.label = 83;
                    case 83:
                        // Persist decision (skipped in QA — persistGetFlagDecision).
                        if (isEnabled) {
                            persistGetFlagDecision(featureKey, __assign(__assign({ featureKey: featureKey, featureId: feature.getId(), context: context }, passedRulesInformation), { notInHoldoutId: notInHoldoutIds }), storageService, serviceContainer);
                        }
                        else {
                            persistGetFlagDecision(featureKey, {
                                featureKey: featureKey,
                                context: context,
                                notInHoldoutId: notInHoldoutIds,
                            }, storageService, serviceContainer);
                        }
                        // call integration callback, if defined
                        _sanitizeDecisionForIntegrations(decision, context);
                        serviceContainer.getHooksService().set(decision);
                        serviceContainer.getHooksService().execute(serviceContainer.getHooksService().get());
                        // send debug event, if debugger is enabled
                        if (feature.getIsDebuggerEnabled()) {
                            debugEventProps.cg = DebuggerCategoryEnum_1.DebuggerCategoryEnum.DECISION;
                            debugEventProps.lt = logger_1.LogLevelEnum.INFO.toString();
                            debugEventProps.msg_t = constants_1.Constants.FLAG_DECISION_GIVEN;
                            // update debug event props with decision keys
                            _updateDebugEventProps(debugEventProps, decision);
                            // send debug event
                            (0, DebuggerServiceUtil_1.sendDebugEventToWingify)(serviceContainer, debugEventProps);
                        }
                        if (!((_22 = feature.getImpactCampaign()) === null || _22 === void 0 ? void 0 : _22.getCampaignId())) return [3 /*break*/, 88];
                        if (isImpressionDispatchEnabled) {
                            serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.IMPACT_ANALYSIS, {
                                userId: context.getId(),
                                featureKey: featureKey,
                                status: isEnabled ? 'enabled' : 'disabled',
                            }));
                        }
                        if (!shouldFireImpressionEvents) return [3 /*break*/, 88];
                        (0, ContextModel_1.attachCustomAttributesForPostSegmentation)(context);
                        payload = (0, NetworkUtil_1.getTrackUserPayloadData)(serviceContainer, EventEnum_1.EventEnum.VARIATION_SHOWN, (_23 = feature.getImpactCampaign()) === null || _23 === void 0 ? void 0 : _23.getCampaignId(), isEnabled ? 2 : 1, context);
                        if (payload && isImpressionDispatchEnabled) {
                            isVariationShownFired = true;
                        }
                        if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 87];
                        if (!(serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null)) return [3 /*break*/, 85];
                        return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, (_24 = feature.getImpactCampaign()) === null || _24 === void 0 ? void 0 : _24.getCampaignId(), isEnabled ? 2 : 1, context, featureKey, payload)];
                    case 84:
                        _26.sent();
                        return [3 /*break*/, 86];
                    case 85:
                        if (payload != null) {
                            batchPayload.push(payload);
                        }
                        _26.label = 86;
                    case 86: return [3 /*break*/, 88];
                    case 87:
                        if (serviceContainer.getSettingsService().isGatewayServiceProvided && payload != null) {
                            (0, ImpressionUtil_1.sendImpressionForVariationShown)(serviceContainer, (_25 = feature.getImpactCampaign()) === null || _25 === void 0 ? void 0 : _25.getCampaignId(), isEnabled ? 2 : 1, context, featureKey, payload);
                        }
                        else {
                            if (payload != null) {
                                batchPayload.push(payload);
                            }
                        }
                        _26.label = 88;
                    case 88:
                        if (!!isVariationShownFired) return [3 /*break*/, 91];
                        if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 90];
                        return [4 /*yield*/, sendTrackingUsage(serviceContainer, context, isTrackingUsageEnabled, shouldFireImpressionEvents, featureKey, true)];
                    case 89:
                        _26.sent();
                        return [3 /*break*/, 91];
                    case 90:
                        sendTrackingUsage(serviceContainer, context, isTrackingUsageEnabled, shouldFireImpressionEvents, featureKey); // fire-and-forget
                        _26.label = 91;
                    case 91:
                        variationToReturn = experimentVariationToReturn !== null && experimentVariationToReturn !== void 0 ? experimentVariationToReturn : rolloutVariationToReturn;
                        variationModel = variationToReturn
                            ? new VariationModel_1.VariationModel().modelFromDictionary(variationToReturn)
                            : new VariationModel_1.VariationModel();
                        // Summary for logs + QA panel (sections above are the step-by-step detail).
                        logFlagEvaluationResult(serviceContainer, featureKey, isEnabled, context, variationModel, isEnabled ? undefined : lastSectionFailure, isEnabled ? winningOutcome : undefined);
                        if (!(!serviceContainer.getSettingsService().isGatewayServiceProvided && batchPayload.length > 0)) return [3 /*break*/, 94];
                        if (!shouldFireImpressionEvents) return [3 /*break*/, 94];
                        if (!serviceContainer.getShouldWaitForTrackingCalls()) return [3 /*break*/, 93];
                        return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShownInBatch)(serviceContainer, batchPayload)];
                    case 92:
                        _26.sent();
                        return [3 /*break*/, 94];
                    case 93:
                        (0, ImpressionUtil_1.sendImpressionForVariationShownInBatch)(serviceContainer, batchPayload);
                        _26.label = 94;
                    case 94:
                        deferredObject.resolve(FlagApi.prepareFlagForExposeResult(new Flag(isEnabled, context.getSessionId(), context.getUuid(), variationModel), serviceContainer, context, featureKey, isImpressionDispatchEnabled));
                        return [2 /*return*/, deferredObject.promise];
                }
            });
        });
    };
    return FlagApi;
}());
exports.FlagApi = FlagApi;
// Not PRIVATE methods but helper methods. If need be, move them to some util file to be reused by other API(s)
/**
 * Shape the integrations callback payload only:
 * root-level uuidID (hashed), plain _vwoUserId in variationTargetingVariables,
 * and drop internal _wingifyUserId. Force-list matching on context is left unchanged.
 *
 * @param {Record<string, any>} decision - Integrations decision object to sanitize.
 * @param {ContextModel} context - User context containing user ID and hashed UUID.
 * @returns {void}
 */
function _sanitizeDecisionForIntegrations(decision, context) {
    decision.uuidID = context.getUuid();
    var targeting = decision === null || decision === void 0 ? void 0 : decision.variationTargetingVariables;
    if (!(0, DataTypeUtil_1.isObject)(targeting)) {
        return;
    }
    var rest = __assign({}, targeting);
    delete rest._wingifyUserId;
    decision.variationTargetingVariables = __assign(__assign({}, rest), { _vwoUserId: context.getId() });
}
/** Save getFlag outcome to client storage. No-op in QA mode or for QA-forced flags. */
function persistGetFlagDecision(featureKey, data, storageService, serviceContainer) {
    if (serviceContainer.isQaMode()) {
        return;
    }
    if ((0, QaSettingsOverrideUtil_1.isQaOverriddenFeature)(featureKey)) {
        return;
    }
    new StorageDecorator_1.StorageDecorator().setDataInStorage(data, storageService, serviceContainer);
}
/** Which rule stage won (rollout / experiment / personalize) for the final QA summary. */
function winningFromCampaign(stage, campaign) {
    return {
        stage: stage,
        campaignKey: campaign.getKey(),
        ruleKey: campaign.getRuleKey(),
    };
}
/** One-line final result (enabled + variation, or disabled + last failure). Sent to QA panel in qaMode. */
function logFlagEvaluationResult(serviceContainer, featureKey, isEnabled, context, variation, failureReason, winningOutcome) {
    var variationKey = variation && typeof variation.getKey === 'function'
        ? variation.getKey()
        : undefined;
    var reason = isEnabled
        ? (0, FlagEvaluationReasonModel_1.createFlagEvaluationReason)(FlagEvaluationReasonCodeEnum_1.FlagEvaluationReasonCodeEnum.EVALUATED, __assign(__assign(__assign(__assign({ featureKey: featureKey, success: true }, ((winningOutcome === null || winningOutcome === void 0 ? void 0 : winningOutcome.stage) ? { winningStage: winningOutcome.stage } : {})), ((winningOutcome === null || winningOutcome === void 0 ? void 0 : winningOutcome.campaignKey) ? { campaignKey: winningOutcome.campaignKey } : {})), ((winningOutcome === null || winningOutcome === void 0 ? void 0 : winningOutcome.ruleKey) ? { ruleKey: winningOutcome.ruleKey } : {})), (variationKey !== undefined && variationKey !== null ? { variationKey: variationKey } : {})))
        : (0, FlagEvaluationReasonModel_1.createFlagEvaluationReason)((failureReason && failureReason.code) || FlagEvaluationReasonCodeEnum_1.FlagEvaluationReasonCodeEnum.NO_WINNER, {
            featureKey: featureKey,
            success: false,
            failed_reason: failureReason ||
                (0, FlagEvaluationReasonModel_1.createFlagEvaluationReason)(FlagEvaluationReasonCodeEnum_1.FlagEvaluationReasonCodeEnum.NO_WINNER, {
                    featureKey: featureKey,
                    success: false,
                    reasons: [],
                }),
        });
    (0, FlagEvaluationReasonModel_1.logFlagFinalEvaluationResult)(serviceContainer, featureKey, isEnabled, context.getId(), reason);
}
function _updateIntegrationsDecisionObject(campaign, variation, passedRulesInformation, decision) {
    if (campaign.getType() === CampaignTypeEnum_1.CampaignTypeEnum.ROLLOUT) {
        Object.assign(passedRulesInformation, {
            rolloutId: campaign.getId(),
            rolloutKey: campaign.getKey(),
            rolloutVariationId: variation.getId(),
        });
    }
    else {
        Object.assign(passedRulesInformation, {
            experimentId: campaign.getId(),
            experimentKey: campaign.getKey(),
            experimentVariationId: variation.getId(),
        });
    }
    Object.assign(decision, passedRulesInformation);
}
/**
 * Update debug event props with decision keys
 * @param debugEventProps - Debug event props
 * @param decision - Decision
 */
function _updateDebugEventProps(debugEventProps, decision) {
    var decisionKeys = (0, DebuggerServiceUtil_1.extractDecisionKeys)(decision);
    var message = "Flag decision given for feature:".concat(decision.featureKey, ".");
    if (decision.rolloutKey && decision.rolloutVariationId) {
        message += " Got rollout:".concat(decision.rolloutKey.substring((decision.featureKey + '_').length), " with variation:").concat(decision.rolloutVariationId);
    }
    if (decision.experimentKey && decision.experimentVariationId) {
        message += " and experiment:".concat(decision.experimentKey.substring((decision.featureKey + '_').length), " with variation:").concat(decision.experimentVariationId);
    }
    debugEventProps.msg = message;
    Object.assign(debugEventProps, decisionKeys);
}
/**
 * Rebuilds variationShown payloads for a decision served from storage and collects them
 * for Flag.exposeResult().
 *
 * Only fetchFlags uses this. Impressions are deferred there, so a stored decision would
 * otherwise leave exposeResult() with nothing to send after a reload. getFlag / getFlags
 * dispatch impressions immediately, so this returns without collecting anything on those paths.
 *
 * Campaigns, variations, or holdouts that are no longer in settings are skipped.
 *
 * @param serviceContainer - Shared SDK service container.
 * @param feature - Feature being evaluated; used for holdouts and the impact campaign.
 * @param context - User context for the evaluation.
 * @param storedData - Decision previously written to storage for this user and feature.
 * @param options - Which stored campaigns to rebuild. Experiment and impact are omitted
 *   on the stored-rollout path because those are evaluated fresh afterwards.
 * @returns {void}
 */
function collectStoredDecisionImpressions(serviceContainer, feature, context, storedData, options) {
    var _a, _b, _c, _d, _e;
    // Immediate-dispatch APIs (getFlag / getFlags) must keep skipping stored-path impressions.
    if ((0, EventDispatchPolicyUtil_1.getActiveEventDispatchPolicy)(serviceContainer).shouldDispatchImpressions) {
        return;
    }
    // Without an active collector there is nowhere to hold the payloads until exposeResult().
    if (!(0, DeferredImpressionCollector_1.hasDeferredImpressionScope)() || !storedData || !feature) {
        return;
    }
    var settings = serviceContainer.getSettings();
    (0, ContextModel_1.attachCustomAttributesForPostSegmentation)(context);
    // Rebuild only holdouts already decided for this user. Holdouts added after the decision
    // was stored are collected by the existing holdout evaluation above.
    var storedInHoldoutIds = (_b = (_a = storedData.isInHoldoutId) !== null && _a !== void 0 ? _a : storedData.holdoutGroupId) !== null && _b !== void 0 ? _b : [];
    var storedNotInHoldoutIds = (_c = storedData.notInHoldoutId) !== null && _c !== void 0 ? _c : [];
    for (var _i = 0, _f = (0, HoldoutUtil_1.getApplicableHoldouts)(settings, feature.getId()); _i < _f.length; _i++) {
        var holdout = _f[_i];
        var holdoutId = holdout.getId();
        if (storedInHoldoutIds.includes(holdoutId)) {
            // This user was already decided into the holdout, so rebuild that impression for exposeResult.
            (0, DeferredImpressionCollector_1.collectDeferredImpression)((0, NetworkUtil_1.createHoldoutPayload)(serviceContainer, EventEnum_1.EventEnum.VARIATION_SHOWN, holdoutId, constants_1.Constants.VARIATION_IS_PART_OF_HOLDOUT, context, feature.getId()));
            // If the user is not in the holdout, collect the payload for the holdout not part of holdout event.
        }
        else if (storedNotInHoldoutIds.includes(holdoutId)) {
            (0, DeferredImpressionCollector_1.collectDeferredImpression)((0, NetworkUtil_1.createHoldoutPayload)(serviceContainer, EventEnum_1.EventEnum.VARIATION_SHOWN, holdoutId, constants_1.Constants.VARIATION_NOT_PART_OF_HOLDOUT, context, feature.getId()));
        }
    }
    // If the user is in the rollout, collect the payload for the rollout variation shown event.
    if (storedData.rolloutId && storedData.rolloutVariationId) {
        // Skip a stored rollout that was removed from settings.
        if ((0, CampaignUtil_1.getCampaignKeyFromCampaignId)(settings, storedData.rolloutId)) {
            (0, DeferredImpressionCollector_1.collectDeferredImpression)((0, NetworkUtil_1.getTrackUserPayloadData)(serviceContainer, EventEnum_1.EventEnum.VARIATION_SHOWN, storedData.rolloutId, storedData.rolloutVariationId, context));
        }
    }
    // If the user is in the experiment, collect the payload for the experiment variation shown event.
    if (options.shouldIncludeExperiment && storedData.experimentId && storedData.experimentVariationId) {
        // Skip a stored experiment that was removed from settings.
        if ((0, CampaignUtil_1.getCampaignKeyFromCampaignId)(settings, storedData.experimentId)) {
            (0, DeferredImpressionCollector_1.collectDeferredImpression)((0, NetworkUtil_1.getTrackUserPayloadData)(serviceContainer, EventEnum_1.EventEnum.VARIATION_SHOWN, storedData.experimentId, storedData.experimentVariationId, context));
        }
    }
    // If the user is in the impact campaign, collect the payload for the impact campaign variation shown event.
    var impactCampaignId = (_e = (_d = feature.getImpactCampaign()) === null || _d === void 0 ? void 0 : _d.getCampaignId) === null || _e === void 0 ? void 0 : _e.call(_d);
    if (options.shouldIncludeImpactCampaign && impactCampaignId) {
        (0, DeferredImpressionCollector_1.collectDeferredImpression)((0, NetworkUtil_1.getTrackUserPayloadData)(serviceContainer, EventEnum_1.EventEnum.VARIATION_SHOWN, impactCampaignId, options.isEnabled ? 2 : 1, context));
    }
}
/**
 * Sends the usage tracking payload to server.
 * Called whenever a user is evaluated via getFlag() but no variationShown event is
 * dispatched by the SDK for that evaluation (decision from storage cache, flag=false, etc.).
 *
 * Routes through BatchEventsQueue when configured, otherwise fire-and-forget
 * (or awaited when shouldAwait is true).
 *
 * @param serviceContainer - The service container instance.
 * @param context - The user context model.
 * @param isTrackingUsageEnabled - Whether usage tracking is active for this account.
 * @param shouldFireImpressionEvents - Whether tracking/impression network calls should be dispatched.
 * @param featureKey - Feature key being evaluated, used for logging.
 * @param shouldAwait - When true, awaits the network call (for shouldWaitForTrackingCalls flows).
 * @returns {Promise<void>} Resolves once the usage tracking call is enqueued or sent.
 */
function sendTrackingUsage(serviceContainer_1, context_1, isTrackingUsageEnabled_1, shouldFireImpressionEvents_1, featureKey_1) {
    return __awaiter(this, arguments, void 0, function (serviceContainer, context, isTrackingUsageEnabled, shouldFireImpressionEvents, featureKey, shouldAwait) {
        var eventDispatchPolicy, isTrackingSuppressed, isMAUSuppressed, trackingPayload, properties;
        var _a, _b;
        if (shouldAwait === void 0) { shouldAwait = false; }
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    eventDispatchPolicy = (0, EventDispatchPolicyUtil_1.getActiveEventDispatchPolicy)(serviceContainer);
                    isTrackingSuppressed = !!(serviceContainer.getSuppressTrackingCalls() || ((_a = (0, GetFlagsBatchContext_1.getCurrentGetFlagsBatchContext)()) === null || _a === void 0 ? void 0 : _a.suppressTrackingCalls));
                    isMAUSuppressed = !!(serviceContainer.getSuppressMAU() || ((_b = (0, GetFlagsBatchContext_1.getCurrentGetFlagsBatchContext)()) === null || _b === void 0 ? void 0 : _b.suppressMAU));
                    // Account setting, the MAU toggle, and getFlags suppressMAU can each block this call.
                    if (!isTrackingUsageEnabled || !eventDispatchPolicy.shouldDispatchUsageEvents || isMAUSuppressed)
                        return [2 /*return*/];
                    // Skip MAU in dev mode. Still send it for fetchFlags (policy blocks impressions) and for getFlags tracking suppression.
                    if (!shouldFireImpressionEvents && eventDispatchPolicy.shouldDispatchImpressions && !isTrackingSuppressed)
                        return [2 /*return*/];
                    trackingPayload = (0, NetworkUtil_1.getTrackingUsagePayloadData)(serviceContainer, context);
                    serviceContainer.getLogManager().info((0, LogMessageUtil_1.buildMessage)(log_messages_1.InfoLogMessagesEnum.USAGE_TRACKING_CALL_SENT, {
                        accountId: serviceContainer.getSettingsService().accountId.toString(),
                        userId: context.getId(),
                        featureKey: featureKey,
                    }));
                    if (!serviceContainer.getBatchEventsQueue()) return [3 /*break*/, 1];
                    serviceContainer.getBatchEventsQueue().enqueue(trackingPayload);
                    return [3 /*break*/, 8];
                case 1:
                    if (!serviceContainer.getSettingsService().isGatewayServiceProvided) return [3 /*break*/, 5];
                    properties = (0, NetworkUtil_1.getEventsBaseProperties)(serviceContainer.getSettingsService(), EventEnum_1.EventEnum.USER_EVALUATED, encodeURIComponent(context.getUserAgent()), context.getIpAddress());
                    if (!shouldAwait) return [3 /*break*/, 3];
                    return [4 /*yield*/, (0, NetworkUtil_1.sendPostApiRequest)(serviceContainer, properties, trackingPayload, context.getId())];
                case 2:
                    _c.sent();
                    return [3 /*break*/, 4];
                case 3:
                    (0, NetworkUtil_1.sendPostApiRequest)(serviceContainer, properties, trackingPayload, context.getId()); // fire-and-forget
                    _c.label = 4;
                case 4: return [3 /*break*/, 8];
                case 5:
                    if (!shouldAwait) return [3 /*break*/, 7];
                    return [4 /*yield*/, (0, ImpressionUtil_1.sendImpressionForVariationShownInBatch)(serviceContainer, [trackingPayload])];
                case 6:
                    _c.sent();
                    return [3 /*break*/, 8];
                case 7:
                    (0, ImpressionUtil_1.sendImpressionForVariationShownInBatch)(serviceContainer, [trackingPayload]); // fire-and-forget
                    _c.label = 8;
                case 8: return [2 /*return*/];
            }
        });
    });
}
//# sourceMappingURL=GetFlag.js.map