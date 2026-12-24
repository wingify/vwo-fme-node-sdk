import { VariationModel } from '../models/campaign/VariationModel';
import { CampaignModel } from '../models/campaign/CampaignModel';
import { ContextModel } from '../models/user/ContextModel';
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
export declare class CampaignDecisionService implements ICampaignDecisionService {
  /**
   * Calculate if this user should become part of the campaign or not
   *
   * @param {ContextModel} context - User context containing the unique user ID and bucketing seed
   * @param {CampaignModel} campaign - Campaign for getting the value of traffic allotted to the campaign
   * @param {ServiceContainer} serviceContainer - Shared SDK service container
   *
   * @return {boolean} if User is a part of Campaign or not
   */
  isUserPartOfCampaign(context: ContextModel, campaign: CampaignModel, serviceContainer: ServiceContainer): boolean;
  /**
   * Returns the Variation by checking the Start and End Bucket Allocations of each Variation
   *
   * @param {Object} campaign which contains the variations
   * @param {Number} bucketValue the bucket Value of the user
   *
   * @return {Object|null} variation data allotted to the user or null if not
   */
  getVariation(variations: Array<VariationModel>, bucketValue: number): VariationModel;
  checkInRange(variation: VariationModel, bucketValue: number): VariationModel;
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
  ): VariationModel;
  /**
   * Evaluates pre-segmentation rules for a campaign against the user context.
   *
   * @param {CampaignModel} campaign - Campaign being evaluated
   * @param {ContextModel} context - User context for segmentation evaluation
   * @param {ServiceContainer} serviceContainer - Shared SDK service container
   * @returns {Promise<boolean>} True if the user passes pre-segmentation, false otherwise
   */
  getPreSegmentationDecision(
    campaign: CampaignModel,
    context: ContextModel,
    serviceContainer: ServiceContainer,
  ): Promise<boolean>;
  getVariationAlloted(
    context: ContextModel,
    accountId: any,
    campaign: CampaignModel,
    serviceContainer: ServiceContainer,
  ): VariationModel;
}
export {};
