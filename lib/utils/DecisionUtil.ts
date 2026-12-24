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
import { CampaignTypeEnum } from '../enums/CampaignTypeEnum';
import { StatusEnum } from '../enums/StatusEnum';
import { CampaignModel } from '../models/campaign/CampaignModel';
import { FeatureModel } from '../models/campaign/FeatureModel';
import { VariationModel } from '../models/campaign/VariationModel';
import { ContextModel } from '../models/user/ContextModel';
import { DecisionMaker } from '../packages/decision-maker';
import { CampaignDecisionService } from '../services/CampaignDecisionService';
import { IStorageService } from '../services/StorageService';
import { isObject } from '../utils/DataTypeUtil';
import { Constants } from '../constants';
import {
  assignRangeValues,
  getBucketingSeed,
  getGroupDetailsIfCampaignPartOfIt,
  getRuleTypeLabel,
  scaleVariationWeights,
} from './CampaignUtil';
import { evaluateGroups } from './MegUtil';
import { getUUID } from './UuidUtil';
import { StorageDecorator } from '../decorators/StorageDecorator';
import { ServiceContainer } from '../services/ServiceContainer';

/**
 * Checks whitelisting and pre-segmentation conditions for a campaign.
 *
 * @param {ServiceContainer} serviceContainer - Shared SDK service container
 * @param {FeatureModel} feature - Feature model being evaluated
 * @param {CampaignModel} campaign - Campaign model being evaluated
 * @param {ContextModel} context - User context
 * @param {Map<string, any>} evaluatedFeatureMap - Map of already evaluated features
 * @param {Map<number, any>} megGroupWinnerCampaigns - Map of MEG group winner campaigns
 * @param {IStorageService} storageService - Storage service instance
 * @param {any} decision - Decision object populated for integrations
 * @returns {Promise<[boolean, any]>} Tuple indicating whether pre-segmentation passed and any whitelisted variation
 */
export const checkWhitelistingAndPreSeg = async (
  serviceContainer: ServiceContainer,
  feature: FeatureModel,
  campaign: CampaignModel,
  context: ContextModel,
  evaluatedFeatureMap: Map<string, any>,
  megGroupWinnerCampaigns: Map<number, any>,
  storageService: IStorageService,
  decision: any,
): Promise<[boolean, any, boolean]> => {
  // Third value is segmentPass: true/false from pre-segmentation (or MEG path).
  // GetFlag uses it for QA reason logs without calling validateSegmentation again.
  const vwoUserId = getUUID(context.getId(), serviceContainer.getSettings().getAccountId());
  const campaignId = campaign.getId();

  // Force/whitelist for Testing, Rollout, and Personalize when enabled
  if (_isForceWhitelistingEligible(campaign)) {
    // Rollout/Personalize force lists store UUID hashes; Testing keeps plain ids unless isUserListEnabled
    context.setVariationTargetingVariables(
      Object.assign({}, context.getVariationTargetingVariables(), {
        _wingifyUserId: _forceMatchUserId(campaign, context.getId(), vwoUserId),
      }),
    );

    Object.assign(decision, { variationTargetingVariables: context.getVariationTargetingVariables() }); // for integration

    if (campaign.getIsForcedVariationEnabled()) {
      // Forced OUT (Rollout only): user must not get this rollout at all
      // check if the user is on the forced off list
      if (_isRolloutCampaign(campaign) && (await _isUserOnRolloutForceOffList(campaign, context, serviceContainer))) {
        // Log that Forced OUT matched for this user
        serviceContainer.getLogManager().infoLog(
          'WHITELISTING_FORCED_OFF',
          {
            userId: context.getId(),
            ruleType: getRuleTypeLabel(campaign),
            campaignKey: _forceCampaignKey(campaign),
          },
          { uuid: context.getUuid(), sId: context.getSessionId() },
        );
        // Third value: campaign pre-seg was not the failure (forced off).
        return [false, null, true];
      }

      const whitelistedVariation = await _checkCampaignWhitelisting(campaign, context, serviceContainer);
      if (whitelistedVariation && Object.keys(whitelistedVariation).length > 0) {
        return [true, whitelistedVariation, true];
      }
    } else {
      serviceContainer.getLogManager().infoLog(
        'WHITELISTING_SKIP',
        {
          userId: context.getId(),
          ruleType: getRuleTypeLabel(campaign),
          campaignKey: _forceCampaignKey(campaign),
          variation: '',
        },
        { uuid: context.getUuid(), sId: context.getSessionId() },
      );
    }
  }
  // userlist segment is also available for campaign pre segmentation
  context.setCustomVariables(
    Object.assign({}, context.getCustomVariables(), {
      _wingifyUserId: campaign.getIsUserListEnabled() ? vwoUserId : context.getId(),
    }),
  );

  Object.assign(decision, { customVariables: context.getCustomVariables() }); // for integeration

  // Check if RUle being evaluated is part of Mutually Exclusive Group
  const { groupId } = getGroupDetailsIfCampaignPartOfIt(
    serviceContainer.getSettings(),
    campaign.getId(),
    campaign.getType() === CampaignTypeEnum.PERSONALIZE ? campaign.getVariations()[0].getId() : null,
  );
  // Check if group is already evaluated and we have eligible winner campaigns
  const groupWinnerCampaignId = megGroupWinnerCampaigns?.get(groupId);
  if (groupWinnerCampaignId) {
    if (campaign.getType() === CampaignTypeEnum.AB) {
      // check if the campaign is the winner of the group
      if (groupWinnerCampaignId === campaignId) {
        return [true, null, true];
      }
    } else if (campaign.getType() === CampaignTypeEnum.PERSONALIZE) {
      // check if the campaign is the winner of the group
      if (groupWinnerCampaignId === campaignId + '_' + campaign.getVariations()[0].getId()) {
        return [true, null, true];
      }
    }
    // as group is already evaluated, no need to check again, return false directly
    return [false, null, true];
  } else if (groupId) {
    // check in storage if the group is already evaluated for the user
    const storedData: Record<any, any> = await new StorageDecorator().getFeatureFromStorage(
      `${Constants.META_MEG_KEY}${groupId}`,
      context,
      storageService,
      serviceContainer,
    );
    if (storedData && storedData.experimentKey && storedData.experimentId) {
      serviceContainer.getLogManager().infoLog(
        'MEG_CAMPAIGN_FOUND_IN_STORAGE',
        {
          campaignKey: storedData.experimentKey,
          userId: context.getId(),
        },
        { uuid: context.getUuid(), sId: context.getSessionId() },
      );
      if (storedData.experimentId === campaignId) {
        // return the campaign if the called campaignId matches
        if (campaign.getType() === CampaignTypeEnum.PERSONALIZE) {
          if (storedData.experimentVariationId === campaign.getVariations()[0].getId()) {
            // if personalise then check if the reqeusted variation is the winner
            return [true, null, true];
          } else {
            // if requested variation is not the winner then set the winner campaign in the map and return
            megGroupWinnerCampaigns.set(groupId, storedData.experimentId + '_' + storedData.experimentVariationId);
            return [false, null, true];
          }
        } else {
          return [true, null, true];
        }
      }
      if (storedData.experimentVariationId != -1) {
        megGroupWinnerCampaigns.set(groupId, storedData.experimentId + '_' + storedData.experimentVariationId);
      } else {
        megGroupWinnerCampaigns.set(groupId, storedData.experimentId);
      }
      return [false, null, true];
    }
  }

  // If Whitelisting is skipped/failed and campaign not part of any MEG Groups
  // Check campaign's pre-segmentation
  const isPreSegmentationPassed = await new CampaignDecisionService().getPreSegmentationDecision(
    campaign,
    context,
    serviceContainer,
  );

  if (isPreSegmentationPassed && groupId) {
    const winnerCampaign = await evaluateGroups(
      serviceContainer,
      feature,
      groupId,
      evaluatedFeatureMap,
      context,
      storageService,
    );

    if (winnerCampaign && winnerCampaign.id === campaignId) {
      if (winnerCampaign.type === CampaignTypeEnum.AB) {
        return [true, null, true];
      } else {
        // if personalise then check if the reqeusted variation is the winner
        if (winnerCampaign.variations[0].id === campaign.getVariations()[0].getId()) {
          return [true, null, true];
        } else {
          megGroupWinnerCampaigns.set(groupId, winnerCampaign.id + '_' + winnerCampaign.variations[0].id);
          return [false, null, true];
        }
      }
    } else if (winnerCampaign) {
      if (winnerCampaign.type === CampaignTypeEnum.AB) {
        megGroupWinnerCampaigns.set(groupId, winnerCampaign.id);
      } else {
        megGroupWinnerCampaigns.set(groupId, winnerCampaign.id + '_' + winnerCampaign.variations[0].id);
      }
      return [false, null, true];
    }
    megGroupWinnerCampaigns.set(groupId, -1);
    return [false, null, true];
  }

  return [isPreSegmentationPassed, null, isPreSegmentationPassed];
};

/**
 * Evaluates campaign traffic allocation and returns the allotted variation for the user.
 *
 * @param {ServiceContainer} serviceContainer - Shared SDK service container
 * @param {CampaignModel} campaign - Campaign model being evaluated
 * @param {ContextModel} context - User context
 * @returns {VariationModel} Allotted variation if the user is bucketed, otherwise null/undefined
 */
export const evaluateTrafficAndGetVariation = (
  serviceContainer: ServiceContainer,
  campaign: CampaignModel,
  context: ContextModel,
): VariationModel => {
  const variation = new CampaignDecisionService().getVariationAlloted(
    context,
    serviceContainer.getSettings().getAccountId(),
    campaign,
    serviceContainer,
  );

  const userId = context.getId();
  const bucketingSeed = context.getBucketingSeed();
  const bucketingId = bucketingSeed || userId;

  if (!variation) {
    serviceContainer.getLogManager().infoLog(
      'USER_CAMPAIGN_BUCKET_INFO',
      {
        ruleType: getRuleTypeLabel(campaign),
        campaignKey:
          campaign.getType() === CampaignTypeEnum.AB
            ? campaign.getKey()
            : campaign.getName() + '_' + campaign.getRuleKey(),
        userId: bucketingId !== userId ? `${userId} (Seed: ${bucketingId})` : userId,
        status: 'did not get any variation',
      },
      { uuid: context.getUuid(), sId: context.getSessionId() },
    );

    return null;
  }
  serviceContainer.getLogManager().infoLog(
    'USER_CAMPAIGN_BUCKET_INFO',
    {
      ruleType: getRuleTypeLabel(campaign),
      campaignKey:
        campaign.getType() === CampaignTypeEnum.AB
          ? campaign.getKey()
          : campaign.getName() + '_' + campaign.getRuleKey(),
      userId: bucketingId !== userId ? `${userId} (Seed: ${bucketingId})` : userId,
      status: `got variation:${variation.getKey()}`,
    },
    { uuid: context.getUuid(), sId: context.getSessionId() },
  );

  return variation;
};

/******************
 * PRIVATE METHODS
 ******************/

/**
 * Check for whitelisting and log the result.
 * @param campaign Campaign object
 * @param context User context
 * @param serviceContainer Service container
 * @returns Whitelisted variation map or undefined if not whitelisted
 */
const _checkCampaignWhitelisting = async (
  campaign: CampaignModel,
  context: ContextModel,
  serviceContainer: ServiceContainer,
): Promise<any> => {
  const whitelistingResult = await _evaluateWhitelisting(campaign, context, serviceContainer);
  const status = whitelistingResult ? StatusEnum.PASSED : StatusEnum.FAILED;
  const variationName = whitelistingResult ? whitelistingResult.variation.getKey() : '';
  const variationString = variationName ? `for variation: ${variationName}` : '';

  serviceContainer.getLogManager().infoLog(
    'WHITELISTING_STATUS',
    {
      userId: context.getId(),
      ruleType: getRuleTypeLabel(campaign),
      campaignKey: _forceCampaignKey(campaign),
      status,
      variationString,
    },
    { uuid: context.getUuid(), sId: context.getSessionId() },
  );

  return whitelistingResult;
};

/**
 * Deep copy for bucketing among multiple matches without mutating campaign variation weights/ranges.
 * JSON + modelFromDictionary restores VariationModel methods (getWeight, setStartRange, …).
 */
const _cloneVariationModelForWhitelisting = (variation: VariationModel): VariationModel => {
  return new VariationModel().modelFromDictionary(JSON.parse(JSON.stringify(variation)) as VariationModel);
};

/**
 * Evaluate whitelisting for a campaign.
 * Rollout / Personalize use variations[0].whitelistedSegments; Testing uses variation segments.
 * @param campaign Campaign object
 * @param context User context
 * @param serviceContainer Service container
 * @returns Whitelisted variation map or undefined if not whitelisted
 */
const _evaluateWhitelisting = async (
  campaign: CampaignModel,
  context: ContextModel,
  serviceContainer: ServiceContainer,
): Promise<any> => {
  // Rollout / Personalize: force list lives on variations[0].whitelistedSegments
  if (campaign.getType() === CampaignTypeEnum.ROLLOUT || campaign.getType() === CampaignTypeEnum.PERSONALIZE) {
    return _evaluateVariationWhitelistedSegments(campaign, context, serviceContainer);
  }

  // Testing: variation-level segments
  const variations = campaign.getVariations();

  const results = await Promise.all(
    variations.map(async (variation) => {
      if (isObject(variation.getSegments()) && !Object.keys(variation.getSegments()).length) {
        serviceContainer.getLogManager().infoLog(
          'WHITELISTING_SKIP',
          {
            userId: context.getId(),
            ruleType: getRuleTypeLabel(campaign),
            campaignKey: _forceCampaignKey(campaign),
            variation: variation.getKey() ? `for variation: ${variation.getKey()}` : '',
          },
          { uuid: context.getUuid(), sId: context.getSessionId() },
        );
        return { matched: false as const, variation };
      }
      if (!isObject(variation.getSegments())) {
        return { matched: false as const, variation };
      }
      const evaluationResult = await serviceContainer
        .getSegmentationManager()
        .validateSegmentation(variation.getSegments(), context.getVariationTargetingVariables());
      return { matched: evaluationResult, variation };
    }),
  );

  const matched = results.filter((r) => r.matched).map((r) => r.variation);

  if (matched.length === 0) {
    return;
  }

  if (matched.length === 1) {
    // return the variation if only one variation is matched
    return _whitelistingResultMap(matched[0]);
  }

  const targetedVariations = matched.map((v) => _cloneVariationModelForWhitelisting(v));
  scaleVariationWeights(targetedVariations);
  for (let i = 0, currentAllocation = 0, stepFactor = 0; i < targetedVariations.length; i++) {
    stepFactor = assignRangeValues(targetedVariations[i], currentAllocation);
    currentAllocation += stepFactor;
  }
  const whitelistedVariation = new CampaignDecisionService().getVariation(
    targetedVariations,
    new DecisionMaker().calculateBucketValue(
      getBucketingSeed(context.getBucketingSeed() || context.getId(), campaign, null),
    ),
  );

  return _whitelistingResultMap(whitelistedVariation);
};

/**
 * Campaign key used in force/whitelist log messages.
 * @param campaign Campaign being evaluated
 * @returns Campaign key string for logs
 */
const _forceCampaignKey = (campaign: CampaignModel): string => {
  // Testing: variation-level segments
  if (campaign.getType() === CampaignTypeEnum.AB) {
    return campaign.getKey();
  }
  const campaignName = campaign.getName() || '';
  const ruleKey = campaign.getRuleKey() || '';
  if (campaignName && ruleKey) {
    return `${campaignName}_${ruleKey}`;
  }
  // return the campaign key if it is available
  if (campaign.getKey()) {
    return campaign.getKey();
  }
  // return the rule key or campaign name if it is available
  return ruleKey || campaignName;
};

/**
 * Whether this campaign is a Rollout rule.
 * @param campaign Campaign being evaluated
 * @returns True for FLAG_ROLLOUT
 */
const _isRolloutCampaign = (campaign: CampaignModel): boolean => {
  return campaign.getType() === CampaignTypeEnum.ROLLOUT;
};

/**
 * Whether this campaign type supports force/whitelisting evaluation.
 * @param campaign Campaign being evaluated
 * @returns True if AB, Rollout, or Personalize
 */
const _isForceWhitelistingEligible = (campaign: CampaignModel): boolean => {
  const type = campaign.getType();
  return type === CampaignTypeEnum.AB || type === CampaignTypeEnum.ROLLOUT || type === CampaignTypeEnum.PERSONALIZE;
};

/**
 * User id compared against force lists in variation targeting variables.
 * Rollout / Personalize always use the hashed UUID (settings store hashed ids).
 * Testing (AB) uses the hashed id only when isUserListEnabled; otherwise the raw user id.
 * @param campaign Campaign being evaluated
 * @param userId Raw user id from context
 * @param hashedUserId Precomputed getUUID hash
 * @returns Id to put into _wingifyUserId
 */
const _forceMatchUserId = (campaign: CampaignModel, userId: string, hashedUserId: string): string => {
  const type = campaign.getType();
  // return the hashed user id if the campaign is a rollout or personalize
  if (type === CampaignTypeEnum.ROLLOUT || type === CampaignTypeEnum.PERSONALIZE) {
    return hashedUserId;
  }
  return campaign.getIsUserListEnabled() ? hashedUserId : userId;
};

/**
 * Rollout-only: true when the user is on the Forced OUT list in whitelistedSegments.
 * Personalize has Forced IN only (no not / Forced OUT list).
 * BE encodes Forced OUT as a not operand around a comma-separated user hash list.
 * @param campaign Rollout campaign
 * @param context User context (must already have _wingifyUserId set)
 * @param serviceContainer Service container
 * @returns True if this user must be hard-excluded from the rollout rule
 */
const _isUserOnRolloutForceOffList = async (
  campaign: CampaignModel,
  context: ContextModel,
  serviceContainer: ServiceContainer,
): Promise<boolean> => {
  if (!_isRolloutCampaign(campaign)) {
    return false;
  }
  // return false if the campaign does not have any variations
  const variations = campaign.getVariations();
  if (!variations || variations.length === 0) {
    return false;
  }
  // return false if the first variation does not have any whitelisted segments
  const rolloutForceSegments = variations[0].getWhitelistedSegments();
  if (!isObject(rolloutForceSegments) || !Object.keys(rolloutForceSegments).length) {
    return false;
  }

  // Pull out every "not" block — that is the Forced OUT user list
  const rolloutForceOffOperands: unknown[] = [];
  _collectRolloutForceOffNotOperands(rolloutForceSegments, rolloutForceOffOperands);
  if (rolloutForceOffOperands.length === 0) {
    return false;
  }

  // Match current user (_wingifyUserId) against each Forced OUT list
  const targetingVariables = context.getVariationTargetingVariables();
  for (const rolloutForceOffOperand of rolloutForceOffOperands) {
    if (!isObject(rolloutForceOffOperand)) {
      continue;
    }
    // validate the segmentation against the targeting variables
    const matched = await serviceContainer
      .getSegmentationManager()
      .validateSegmentation(rolloutForceOffOperand, targetingVariables);
    if (matched) {
      return true;
    }
  }
  return false;
};

/**
 * Collects every value under a "not" key in Rollout force-list DSL (Forced OUT lists only).
 * @param node Current DSL node (object / array / other)
 * @param results Accumulator for "not" operand values
 */
const _collectRolloutForceOffNotOperands = (node: unknown, results: unknown[]): void => {
  if (isObject(node)) {
    for (const [key, value] of Object.entries(node)) {
      // Found a Forced OUT list — keep its inner operand
      if (key === 'not') {
        results.push(value);
      }
      // Keep searching nested maps/lists for more "not" blocks
      _collectRolloutForceOffNotOperands(value, results);
    }
  } else if (Array.isArray(node)) {
    for (const item of node) {
      _collectRolloutForceOffNotOperands(item, results);
    }
  }
};

/**
 * Drop Forced OUT ("not") nodes so a force-off-only list is not treated as Force On.
 * Returns undefined when nothing but Forced OUT remains.
 * @param node Current DSL node
 * @returns DSL with "not" nodes removed, or undefined when empty
 */
const _forceOnSegmentsOnly = (node: unknown): unknown => {
  if (Array.isArray(node)) {
    const kept = node.map((item) => _forceOnSegmentsOnly(item)).filter((item) => item !== undefined);
    return kept.length > 0 ? kept : undefined;
  }
  if (!isObject(node)) {
    return node;
  }

  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(node)) {
    if (key === 'not') {
      continue;
    }
    const stripped = _forceOnSegmentsOnly(value);
    if (stripped !== undefined) {
      result[key] = stripped;
    }
  }
  return Object.keys(result).length > 0 ? result : undefined;
};

/**
 * Force On for Rollout / Personalize using VariationModel.getWhitelistedSegments().
 * Rollout may also include Force Off (not); that is handled upstream as hard-exclude.
 * A list that contains only Force Off must not count as a whitelist pass.
 * Personalize supports Force On only; any "not" there is ignored rather than inverted.
 * @param campaign Campaign object
 * @param context User context
 * @param serviceContainer Service container
 * @returns Whitelisted variation map or undefined if not forced on
 */
const _evaluateVariationWhitelistedSegments = async (
  campaign: CampaignModel,
  context: ContextModel,
  serviceContainer: ServiceContainer,
): Promise<any> => {
  const variations = campaign.getVariations();
  if (!variations || variations.length === 0) {
    return;
  }

  // Force On list lives on the first (only) variation
  const variation = variations[0];
  const whitelistSegments = variation.getWhitelistedSegments();
  // return if the variation does not have any whitelisted segments
  if (!isObject(whitelistSegments) || !Object.keys(whitelistSegments).length) {
    serviceContainer.getLogManager().infoLog(
      'WHITELISTING_SKIP',
      {
        userId: context.getId(),
        ruleType: getRuleTypeLabel(campaign),
        campaignKey: _forceCampaignKey(campaign),
        variation: '',
      },
      { uuid: context.getUuid(), sId: context.getSessionId() },
    );
    return;
  }

  // Forced OUT is a "not" list (Rollout applies it earlier as a hard exclude).
  // Evaluating that "not" here would pass every user who is not on the list and skip pre-segmentation.
  // Keep only the Forced IN clauses for this check.
  const forceOnSegments = _forceOnSegmentsOnly(whitelistSegments);
  if (!isObject(forceOnSegments) || !Object.keys(forceOnSegments).length) {
    return;
  }

  // Match hashed _wingifyUserId against whitelistedSegments (Force On)
  const segmentationResult = await serviceContainer
    .getSegmentationManager()
    .validateSegmentation(forceOnSegments, context.getVariationTargetingVariables());
  if (!segmentationResult) {
    return;
  }

  // Force On hit → return a clone of this variation
  return _whitelistingResultMap(_cloneVariationModelForWhitelisting(variation));
};

/**
 * Build the standard whitelisting result map from a variation.
 * @param whitelistedVariation Variation to wrap, or null/undefined
 * @returns Map with variation / variationName / variationId, or undefined
 */
const _whitelistingResultMap = (whitelistedVariation: VariationModel): Record<string, any> | undefined => {
  // return if the variation is not found
  if (!whitelistedVariation) {
    return;
  }
  // return the variation, variation name, and variation id if it is found
  return {
    variation: whitelistedVariation,
    variationName: whitelistedVariation.getKey(),
    variationId: whitelistedVariation.getId(),
  };
};
