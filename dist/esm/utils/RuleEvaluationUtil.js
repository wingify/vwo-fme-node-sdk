import { attachCustomAttributesForPostSegmentation } from '../models/user/ContextModel.js';
import { isObject } from './DataTypeUtil.js';
import { checkWhitelistingAndPreSeg } from './DecisionUtil.js';
import { getTrackUserPayloadData } from './NetworkUtil.js';
import { EventEnum } from '../enums/EventEnum.js';
/**
 * Evaluates the rules for a given campaign and feature based on the provided context.
 * This function checks for whitelisting and pre-segmentation conditions, and if applicable,
 * sends an impression for the variation shown.
 *
 * @param {ServiceContainer} serviceContainer - The service container instance.
 * @param {FeatureModel} feature - The feature being evaluated.
 * @param {CampaignModel} campaign - The campaign associated with the feature.
 * @param {ContextModel} context - The user context for evaluation.
 * @param {Map<string, any>} evaluatedFeatureMap - A map of evaluated features.
 * @param {Map<number, number>} megGroupWinnerCampaigns - A map of MEG group winner campaigns.
 * @param {StorageService} storageService - The storage service for persistence.
 * @param {any} decision - The decision object that will be updated based on the evaluation.
 * @returns {Promise<[boolean, any]>} A promise that resolves to a tuple containing the result of the pre-segmentation
 * and the whitelisted object, if any.
 */
export const evaluateRule = async (serviceContainer, feature, campaign, context, evaluatedFeatureMap, megGroupWinnerCampaigns, storageService, decision) => {
    let payload = null;
    // Whitelist + pre-segmentation + MEG. segmentPass is returned so GetFlag can
    // build QA reasons without running segmentation a second time.
    const [preSegmentationResult, whitelistedObject, segmentPass] = await checkWhitelistingAndPreSeg(serviceContainer, feature, campaign, context, evaluatedFeatureMap, megGroupWinnerCampaigns, storageService, decision);
    // If pre-segmentation is successful and a whitelisted object exists, proceed to send an impression
    if (preSegmentationResult && isObject(whitelistedObject) && Object.keys(whitelistedObject).length > 0) {
        // Update the decision object with campaign and variation details
        Object.assign(decision, {
            experimentId: campaign.getId(),
            experimentKey: campaign.getKey(),
            experimentVariationId: whitelistedObject.variationId,
        });
        attachCustomAttributesForPostSegmentation(context);
        // Send an impression for the variation shown
        payload = getTrackUserPayloadData(serviceContainer, EventEnum.VARIATION_SHOWN, campaign.getId(), whitelistedObject.variation.id, context);
    }
    // segmentPass is the raw segmentation result (whitelist can still make preSegmentationResult true).
    return {
        preSegmentationResult,
        whitelistedObject,
        segmentPass,
        updatedDecision: decision,
        payload: payload,
    };
};
//# sourceMappingURL=RuleEvaluationUtil.js.map