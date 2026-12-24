import { CampaignModel } from '../models/campaign/CampaignModel';
import { FeatureModel } from '../models/campaign/FeatureModel';
import { VariationModel } from '../models/campaign/VariationModel';
import { ContextModel } from '../models/user/ContextModel';
import { IStorageService } from '../services/StorageService';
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
export declare const checkWhitelistingAndPreSeg: (
  serviceContainer: ServiceContainer,
  feature: FeatureModel,
  campaign: CampaignModel,
  context: ContextModel,
  evaluatedFeatureMap: Map<string, any>,
  megGroupWinnerCampaigns: Map<number, any>,
  storageService: IStorageService,
  decision: any,
) => Promise<[boolean, any, boolean]>;
/**
 * Evaluates campaign traffic allocation and returns the allotted variation for the user.
 *
 * @param {ServiceContainer} serviceContainer - Shared SDK service container
 * @param {CampaignModel} campaign - Campaign model being evaluated
 * @param {ContextModel} context - User context
 * @returns {VariationModel} Allotted variation if the user is bucketed, otherwise null/undefined
 */
export declare const evaluateTrafficAndGetVariation: (
  serviceContainer: ServiceContainer,
  campaign: CampaignModel,
  context: ContextModel,
) => VariationModel;
