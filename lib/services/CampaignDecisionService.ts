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
import { DecisionMaker } from '../packages/decision-maker';

import { Constants } from '../constants';
import { VariationModel } from '../models/campaign/VariationModel';

import { CampaignTypeEnum } from '../enums/CampaignTypeEnum';
import { CampaignModel } from '../models/campaign/CampaignModel';
import { attachCustomAttributesForPostSegmentation, ContextModel } from '../models/user/ContextModel';
import { getRuleTypeLabel } from '../utils/CampaignUtil';
import { isObject } from '../utils/DataTypeUtil';
import { ServiceContainer } from './ServiceContainer';

interface ICampaignDecisionService {
  isUserPartOfCampaign(context: ContextModel, campaign: CampaignModel, serviceContainer: ServiceContainer): boolean;
  getVariation(variations: Array<VariationModel>, bucketValue: number): VariationModel;
  checkInRange(variation: VariationModel, bucketValue: number): VariationModel;
  bucketUserToVariation(
    context: ContextModel,
    accountId: any,
    campaign: CampaignModel,
    serviceContainer: ServiceContainer,
  ): VariationModel;
  getPreSegmentationDecision(
    campaign: CampaignModel,
    context: ContextModel,
    serviceContainer: ServiceContainer,
  ): Promise<any>;
  getVariationAlloted(
    context: ContextModel,
    accountId: any,
    campaign: CampaignModel,
    serviceContainer: ServiceContainer,
  ): VariationModel;
}

export class CampaignDecisionService implements ICampaignDecisionService {
  /**
   * Calculate if this user should become part of the campaign or not
   *
   * @param {ContextModel} context - User context containing the unique user ID and bucketing seed
   * @param {CampaignModel} campaign - Campaign for getting the value of traffic allotted to the campaign
   * @param {ServiceContainer} serviceContainer - Shared SDK service container
   *
   * @return {boolean} if User is a part of Campaign or not
   */
  isUserPartOfCampaign(context: ContextModel, campaign: CampaignModel, serviceContainer: ServiceContainer): boolean {
    if (!campaign || !context.getId()) {
      return false;
    }

    const userId = context.getId();
    const bucketingSeed = context.getBucketingSeed();
    const bucketingId = bucketingSeed || userId;

    // check if campaign is rollout or personalize
    const isRolloutOrPersonalize =
      campaign.getType() === CampaignTypeEnum.ROLLOUT || campaign.getType() === CampaignTypeEnum.PERSONALIZE;
    // get salt
    const salt = isRolloutOrPersonalize ? campaign.getVariations()[0].getSalt() : campaign.getSalt();
    // get traffic allocation
    const trafficAllocation = isRolloutOrPersonalize ? campaign.getVariations()[0].getWeight() : campaign.getTraffic();
    // get bucket key using resolved bucketingId
    const bucketKey = salt ? `${salt}_${bucketingId}` : `${campaign.getId()}_${bucketingId}`;
    // get bucket value for user
    const valueAssignedToUser = new DecisionMaker().getBucketValueForUser(bucketKey);
    // check if user is part of campaign
    const isUserPart = valueAssignedToUser !== 0 && valueAssignedToUser <= trafficAllocation;

    serviceContainer.getLogManager().infoLog(
      'USER_PART_OF_CAMPAIGN',
      {
        userId: bucketingId !== userId ? `${userId} (Seed: ${bucketingId})` : userId,
        notPart: isUserPart ? '' : 'not',
        ruleType: getRuleTypeLabel(campaign),
        campaignKey:
          campaign.getType() === CampaignTypeEnum.AB
            ? campaign.getKey()
            : campaign.getName() + '_' + campaign.getRuleKey(),
      },
      { uuid: context.getUuid(), sId: context.getSessionId() },
    );

    return isUserPart;
  }

  /**
   * Returns the Variation by checking the Start and End Bucket Allocations of each Variation
   *
   * @param {Object} campaign which contains the variations
   * @param {Number} bucketValue the bucket Value of the user
   *
   * @return {Object|null} variation data allotted to the user or null if not
   */
  getVariation(variations: Array<VariationModel>, bucketValue: number): VariationModel {
    for (let i = 0; i < variations.length; i++) {
      const variation = variations[i];
      if (bucketValue >= variation.getStartRangeVariation() && bucketValue <= variation.getEndRangeVariation()) {
        return variation;
      }
    }

    return null;
  }

  checkInRange(variation: VariationModel, bucketValue: number): VariationModel {
    if (bucketValue >= variation.getStartRangeVariation() && bucketValue <= variation.getEndRangeVariation()) {
      return variation;
    }
  }

  /**
   * Validates the User ID and generates Variation into which the User is bucketed in.
   *
   * @param {String} userId the unique ID assigned to User
   * @param {Object} campaign the Campaign of which User is a part of
   *
   * @return {Object|null} variation data into which user is bucketed in or null if not
   */
  bucketUserToVariation(
    context: ContextModel,
    accountId: any,
    campaign: CampaignModel,
    serviceContainer: ServiceContainer,
  ): VariationModel {
    let multiplier;

    const userId = context.getId();
    const bucketingSeed = context.getBucketingSeed();
    const bucketingId = bucketingSeed || userId;

    if (!campaign || !bucketingId) {
      return null;
    }

    if (campaign.getTraffic()) {
      multiplier = 1;
    }

    const percentTraffic = campaign.getTraffic();
    // get salt
    const salt = campaign.getSalt();
    // get bucket key using resolved bucketingId
    const bucketKey = salt ? `${salt}_${accountId}_${bucketingId}` : `${campaign.getId()}_${accountId}_${bucketingId}`;
    // get hash value
    const hashValue = new DecisionMaker().generateHashValue(bucketKey);
    const bucketValue = new DecisionMaker().generateBucketValue(hashValue, Constants.MAX_TRAFFIC_VALUE, multiplier);

    serviceContainer.getLogManager().debugLog(
      'USER_BUCKET_TO_VARIATION',
      {
        userId: bucketingId !== userId ? `${userId} (Seed: ${bucketingId})` : userId,
        ruleType: getRuleTypeLabel(campaign),
        campaignKey: campaign.getKey(),
        percentTraffic,
        bucketValue,
        hashValue,
      },
      { uuid: context.getUuid(), sId: context.getSessionId() },
    );

    return this.getVariation(campaign.getVariations(), bucketValue);
  }

  /**
   * Evaluates pre-segmentation rules for a campaign against the user context.
   *
   * @param {CampaignModel} campaign - Campaign being evaluated
   * @param {ContextModel} context - User context for segmentation evaluation
   * @param {ServiceContainer} serviceContainer - Shared SDK service container
   * @returns {Promise<boolean>} True if the user passes pre-segmentation, false otherwise
   */
  async getPreSegmentationDecision(
    campaign: CampaignModel,
    context: ContextModel,
    serviceContainer: ServiceContainer,
  ): Promise<boolean> {
    // validate segmentation
    const campaignType = campaign.getType();
    let segments = {};

    if (campaignType === CampaignTypeEnum.ROLLOUT || campaignType === CampaignTypeEnum.PERSONALIZE) {
      segments = campaign.getVariations()[0].getSegments();
    } else if (campaignType === CampaignTypeEnum.AB) {
      segments = campaign.getSegments();
    }
    if (isObject(segments) && !Object.keys(segments).length) {
      serviceContainer.getLogManager().infoLog(
        'SEGMENTATION_SKIP',
        {
          userId: context.getId(),
          ruleType: getRuleTypeLabel(campaign),
          campaignKey:
            campaign.getType() === CampaignTypeEnum.AB
              ? campaign.getKey()
              : campaign.getName() + '_' + campaign.getRuleKey(),
        },
        { uuid: context.getUuid(), sId: context.getSessionId() },
      );
      attachCustomAttributesForPostSegmentation(context);

      return true;
    } else {
      const preSegmentationResult = await serviceContainer
        .getSegmentationManager()
        .validateSegmentation(segments, context.getCustomVariables(), context);

      if (!preSegmentationResult) {
        serviceContainer.getLogManager().infoLog(
          'SEGMENTATION_STATUS',
          {
            userId: context.getId(),
            ruleType: getRuleTypeLabel(campaign),
            campaignKey:
              campaign.getType() === CampaignTypeEnum.AB
                ? campaign.getKey()
                : campaign.getName() + '_' + campaign.getRuleKey(),
            status: 'failed',
          },
          { uuid: context.getUuid(), sId: context.getSessionId() },
        );

        return false;
      }

      serviceContainer.getLogManager().infoLog(
        'SEGMENTATION_STATUS',
        {
          userId: context.getId(),
          ruleType: getRuleTypeLabel(campaign),
          campaignKey:
            campaign.getType() === CampaignTypeEnum.AB
              ? campaign.getKey()
              : campaign.getName() + '_' + campaign.getRuleKey(),
          status: 'passed',
        },
        { uuid: context.getUuid(), sId: context.getSessionId() },
      );
      attachCustomAttributesForPostSegmentation(context);

      return true;
    }
  }

  getVariationAlloted(
    context: ContextModel,
    accountId: any,
    campaign: CampaignModel,
    serviceContainer: ServiceContainer,
  ): VariationModel {
    const isUserPart = this.isUserPartOfCampaign(context, campaign, serviceContainer);
    if (campaign.getType() === CampaignTypeEnum.ROLLOUT || campaign.getType() === CampaignTypeEnum.PERSONALIZE) {
      if (isUserPart) {
        return campaign.getVariations()[0];
      } else {
        return null;
      }
    } else {
      if (isUserPart) {
        return this.bucketUserToVariation(context, accountId, campaign, serviceContainer);
      } else {
        return null;
      }
    }
  }
}
