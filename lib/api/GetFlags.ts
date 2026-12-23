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

import { Flag, FlagApi } from './GetFlag';
import { ApiEnum } from '../enums/ApiEnum';
import { IWingifyOptions } from '../models/WingifyOptionsModel';
import { VariationModel } from '../models/campaign/VariationModel';
import { SettingsModel } from '../models/settings/SettingsModel';
import { ContextModel } from '../models/user/ContextModel';
import { ServiceContainer } from '../services/ServiceContainer';
import { runWithGetFlagsBatchContext, supportsParallelGetFlagsBatches } from '../services/GetFlagsBatchContext';
import { createEventDispatchPolicy, EventDispatchPolicy } from '../utils/EventDispatchPolicyUtil';
import { EvaluationBatch, getFeatureFlagBatches } from '../utils/megGroupPartitionUtil';
import { isString } from '../utils/DataTypeUtil';
import { getCurrentUnixTimestamp } from '../utils/FunctionUtil';
import { notifyQaUserContext } from '../utils/QaAssistantChannel';

/**
 * Browser-only promise queue to serialize getFlags calls.
 * Prevents tracking mode contamination when multiple calls execute concurrently without await.
 * On Node, parallel execution is safe due to AsyncLocalStorage isolation.
 */
let browserGetFlagsQueue: Promise<Record<string, Flag>> = Promise.resolve({});

/**
 * Resolves the distinct feature keys to evaluate for getFlags.
 *
 * @param flagNames - Requested keys, or null/empty to evaluate all settings features.
 * @param settings - Processed account settings.
 * @returns Distinct feature keys to evaluate.
 */
export function resolveFlagKeys(flagNames: string[] | null | undefined, settings: SettingsModel): string[] {
  if (!flagNames?.length) {
    // Null/empty means evaluate every feature key present in settings.
    return settings
      .getFeatures()
      .map((feature) => feature.getKey())
      .filter((featureKey): featureKey is string => isString(featureKey) && featureKey.trim().length > 0);
  }

  // Deduplicate caller input.
  return Array.from(new Set(flagNames.filter((featureKey) => isString(featureKey) && featureKey.trim())));
}

/**
 * Builds a disabled Flag for an unknown or failed feature key.
 *
 * @param baseContextCopy - Validated plain context used for sessionId and uuid.
 * @returns Disabled Flag instance.
 */
function createDisabledFlag(baseContextCopy: Record<string, any>): Flag {
  const sessionId = baseContextCopy?.sessionId ?? getCurrentUnixTimestamp();
  const uuid = baseContextCopy?.uuid ?? '';
  return new Flag(false, sessionId, uuid, new VariationModel());
}

/**
 * Ensures every requested key has a Flag entry, filling gaps with disabled Flags.
 *
 * @param requestedFeatureKeys - Feature keys that must appear in the result map.
 * @param evaluatedFlagsByKey - Flags already evaluated successfully.
 * @param baseContextCopy - Validated plain context used to build disabled Flags.
 * @returns Complete flags map keyed by feature key.
 */
function ensureAllRequestedFlags(
  requestedFeatureKeys: string[],
  evaluatedFlagsByKey: Record<string, Flag>,
  baseContextCopy: Record<string, any>,
): Record<string, Flag> {
  const completeFlagsByKey: Record<string, Flag> = { ...evaluatedFlagsByKey };
  const disabledFlag = createDisabledFlag(baseContextCopy);

  for (const featureKey of requestedFeatureKeys) {
    if (!completeFlagsByKey[featureKey]) {
      completeFlagsByKey[featureKey] = disabledFlag;
    }
  }

  return completeFlagsByKey;
}

/**
 * Evaluates one batch sequentially so MEG-linked flags stay ordered within a worker.
 *
 * @param evaluationBatch - Feature keys that must stay sequential within one worker.
 * @param baseContextCopy - Validated plain context object shared across evaluations.
 * @param serviceContainer - Shared SDK service container.
 * @param options - SDK init options used to build per-flag ContextModel instances.
 * @param eventDispatchPolicy - Network dispatch policy for this batch worker.
 * @param suppressTrackingCalls - Whether to suppress tracking/impression network calls.
 * @param suppressMAU - Whether to suppress MAU tracking calls.
 * @returns Evaluated flags keyed by feature key for this batch.
 */
async function evaluateBatch(
  evaluationBatch: EvaluationBatch,
  baseContextCopy: Record<string, any>,
  serviceContainer: ServiceContainer,
  options: IWingifyOptions,
  eventDispatchPolicy: EventDispatchPolicy,
  suppressTrackingCalls: boolean,
  suppressMAU: boolean,
): Promise<Record<string, Flag>> {
  // Each parallel batch worker gets its own SegmentationManager and hooks decision via ALS.
  return runWithGetFlagsBatchContext(
    async () => {
      const evaluatedFlagsInBatch: Record<string, Flag> = {};

      for (const featureKey of evaluationBatch.featureKeys) {
        // MEG flags in the same batch must stay sequential. Independent batches can run in parallel.
        // Clone context per flag so gateway/segmentation mutations stay isolated.
        const contextModel = new ContextModel().modelFromDictionary({ ...baseContextCopy }, options);
        // One user_context per flag so the QA panel can line up each getFlags evaluation.
        notifyQaUserContext(serviceContainer, contextModel, {
          api: ApiEnum.GET_FLAGS,
          featureKey,
        });
        try {
          // Same path as getFlag; unknown/failed keys become disabled Flags.
          evaluatedFlagsInBatch[featureKey] = await FlagApi.get(featureKey, contextModel, serviceContainer);
        } catch {
          evaluatedFlagsInBatch[featureKey] = createDisabledFlag(baseContextCopy);
        }
      }

      return evaluatedFlagsInBatch;
    },
    eventDispatchPolicy,
    suppressTrackingCalls,
    suppressMAU,
  );
}

/**
 * Batch feature-flag evaluation used by WingifyClient.getFlags and WingifyClient.fetchFlags.
 */
export class GetFlagsApi {
  /**
   * Evaluates multiple feature flags in MEG-safe batches; unknown or failed keys become disabled Flags.
   * Node runs independent batches in parallel via ALS; browser evaluates sequentially via a queue.
   *
   * @param flagNames - Feature keys to evaluate, or null/empty for all settings features.
   * @param baseContextCopy - Validated plain context object shared across evaluations.
   * @param serviceContainer - Shared SDK service container.
   * @param options - SDK init options used to build per-flag ContextModel instances.
   * @param shouldSendTrackingCalls - When false, suppresses tracking/impression network calls.
   * @param shouldSendMAU - When false, suppresses MAU tracking calls.
   * @param shouldApplyLegacySuppression - When true, getFlags drops impressions via suppress flags. fetchFlags passes false so impressions are deferred instead.
   * @returns {Promise<Record<string, Flag>>} Evaluated flags keyed by feature key (disabled Flag for unknown/failed keys).
   */
  static async get(
    flagNames: string[] | null | undefined,
    baseContextCopy: Record<string, any>,
    serviceContainer: ServiceContainer,
    options: IWingifyOptions,
    shouldSendTrackingCalls = true, // Default to true so that tracking calls are sent in case of getFlags.
    shouldSendMAU = true, // Default to true so that MAU calls are sent
    shouldApplyLegacySuppression = true,
  ): Promise<Record<string, Flag>> {
    const settings = serviceContainer.getSettings();
    const requestedFeatureKeys = resolveFlagKeys(flagNames, settings);
    const eventDispatchPolicy = createEventDispatchPolicy(shouldSendTrackingCalls, shouldSendMAU);
    // getFlags drops impressions when tracking is off. fetchFlags leaves suppression off and defers them instead.
    const suppressTrackingCalls = shouldApplyLegacySuppression && !shouldSendTrackingCalls;
    const suppressMAU = shouldApplyLegacySuppression && !shouldSendMAU;

    if (!requestedFeatureKeys.length) {
      return {};
    }

    // Partition requested keys into evaluation batches for getFlags.
    // MEG-linked keys share a batch and independent keys form single-key batches.
    const evaluationBatches = getFeatureFlagBatches(requestedFeatureKeys, settings);

    if (!supportsParallelGetFlagsBatches()) {
      // Browser has no AsyncLocalStorage, so:
      // 1. Serialize getFlags calls via promise queue to prevent concurrent ServiceContainer flag contamination
      // 2. Run batches sequentially within each getFlags call to avoid shared-manager races
      /**
       * Runs browser getFlags evaluation with shared suppress flags and sequential batches.
       *
       * @returns Complete flags map for the requested keys.
       */
      const evaluateFlags = async (): Promise<Record<string, Flag>> => {
        serviceContainer.setEventDispatchPolicy(eventDispatchPolicy);
        serviceContainer.setSuppressTrackingCalls(suppressTrackingCalls);
        serviceContainer.setSuppressMAU(suppressMAU);

        try {
          const evaluatedFlagsByKey: Record<string, Flag> = {};

          for (const evaluationBatch of evaluationBatches) {
            try {
              Object.assign(
                evaluatedFlagsByKey,
                await evaluateBatch(
                  evaluationBatch,
                  baseContextCopy,
                  serviceContainer,
                  options,
                  eventDispatchPolicy,
                  suppressTrackingCalls,
                  suppressMAU,
                ),
              );
            } catch {
              // Failed batch keys are filled as disabled Flags below.
            }
          }

          return ensureAllRequestedFlags(requestedFeatureKeys, evaluatedFlagsByKey, baseContextCopy);
        } finally {
          // Reset shared container policy and legacy suppress flags after this call completes.
          serviceContainer.resetEventDispatchPolicy();
          serviceContainer.setSuppressTrackingCalls(false);
          serviceContainer.setSuppressMAU(false);
        }
      };

      // Chain to queue: ignore previous results/errors, then evaluate
      browserGetFlagsQueue = browserGetFlagsQueue.then(
        () => evaluateFlags(),
        () => evaluateFlags(), // Previous rejection doesn't break queue chain
      );

      return browserGetFlagsQueue;
    }

    // On Node (Server-side), start every batch without awaiting so independent batches evaluate in parallel.
    const batchEvaluationOutcomes = await Promise.allSettled(
      evaluationBatches.map((evaluationBatch) =>
        evaluateBatch(
          evaluationBatch,
          baseContextCopy,
          serviceContainer,
          options,
          eventDispatchPolicy,
          suppressTrackingCalls,
          suppressMAU,
        ),
      ),
    );
    const evaluatedFlagsByKey: Record<string, Flag> = {};

    for (const batchEvaluationOutcome of batchEvaluationOutcomes) {
      if (batchEvaluationOutcome.status === 'fulfilled') {
        // Skip rejected batches instead of failing the whole getFlags call.
        Object.assign(evaluatedFlagsByKey, batchEvaluationOutcome.value);
      }
    }

    // Fill any keys missing from rejected batches with disabled Flags.
    return ensureAllRequestedFlags(requestedFeatureKeys, evaluatedFlagsByKey, baseContextCopy);
  }
}
