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
 * Integration-style unit tests for retired flags / events.
 *
 * Covers the same scenarios validated in demo/retired-flags.js:
 * - Active flag/event: no FEATURE_NOT_FOUND / EVENT_NOT_FOUND
 * - Unknown flag/event: error logged locally and sent to dacdn (shouldSendToWingify = true)
 * - Retired flag/event: error logged locally but not sent to dacdn (shouldSendToWingify = false)
 * - Missing / empty retiredFlagKeys: behave like unknown (send to dacdn)
 *
 * Assertion focus: LogManager.errorLog 4th argument (shouldSendToWingify).
 */

import { FlagApi } from '../../../lib/api/GetFlag';
import { TrackApi } from '../../../lib/api/TrackEvent';
import { ContextModel } from '../../../lib/models/user/ContextModel';
import { ServiceContainer } from '../../../lib/services/ServiceContainer';
import { setSettingsAndAddCampaignsToRules } from '../../../lib/utils/SettingsUtil';
import * as NetworkUtil from '../../../lib/utils/NetworkUtil';
import * as ImpressionUtil from '../../../lib/utils/ImpressionUtil';

/** Mock log manager used to assert local logging and shouldSendToWingify. */
const mockLogManager = {
  info: jest.fn(),
  debug: jest.fn(),
  infoLog: jest.fn(),
  debugLog: jest.fn(),
  error: jest.fn(),
  errorLog: jest.fn(),
} as any;

/**
 * Default retiredFlagKeys fixture shared across positive retirement cases.
 * flagR1 / flagR2 are OFF flags; retiredEvent2 is shared across both.
 */
const DEFAULT_RETIRED_FLAG_KEYS = {
  flagR1: ['retiredEvent1', 'retiredEvent2'],
  flagR2: ['retiredEvent2', 'retiredEvent3'],
  flagR3: [],
};

/**
 * Builds settings used across retired-flag API tests.
 * Mirrors the demo fixture: one active flag (`navigationChanges`) with metric `e1`,
 * plus optional `retiredFlagKeys`.
 *
 * @param retiredFlagKeys - Retired mapping, empty object, or null/undefined to omit the field
 * @returns Settings JSON for ServiceContainer
 */
function buildSettings(retiredFlagKeys?: Record<string, Array<string>> | null): Record<string, any> {
  const settings: Record<string, any> = {
    sdkKey: '4c079450ae12160f3e55322a360c2c6d',
    accountId: 1228469,
    version: 1,
    holdouts: {},
    campaigns: [
      {
        isAlwaysCheckSegment: false,
        key: 'navigationChanges_rolloutRule1',
        isForcedVariationEnabled: false,
        type: 'FLAG_ROLLOUT',
        id: 23,
        segments: {},
        status: 'RUNNING',
        name: 'navigationChanges : Rollout',
        variations: [
          {
            id: 1,
            segments: {},
            name: 'Rollout-rule-1',
            variables: [{ id: 1, type: 'string', value: '123', key: 'kaus' }],
            weight: 100,
          },
        ],
      },
    ],
    features: [
      {
        key: 'navigationChanges',
        rules: [
          {
            type: 'FLAG_ROLLOUT',
            campaignId: 23,
            ruleKey: 'rolloutRule1',
            variationId: 1,
          },
        ],
        type: 'FEATURE_FLAG',
        id: 5,
        impactCampaign: {},
        metrics: [{ id: 1, identifier: 'e1', type: 'CUSTOM_GOAL' }],
        name: 'navigationChanges',
        status: 'ON',
      },
    ],
  };

  // null / undefined means omit the field (backward-compat settings without retiredFlagKeys)
  if (retiredFlagKeys !== null && retiredFlagKeys !== undefined) {
    settings.retiredFlagKeys = retiredFlagKeys;
  }

  return settings;
}

/**
 * Creates a ServiceContainer with settings loaded and a mock log manager.
 *
 * @param retiredFlagKeys - Retired mapping, empty object, or null to omit the field
 * @returns ServiceContainer ready for FlagApi / TrackApi calls
 */
function createTestServiceContainer(
  retiredFlagKeys: Record<string, Array<string>> | null | undefined = DEFAULT_RETIRED_FLAG_KEYS,
): ServiceContainer {
  // Process settings into SettingsModel + linked campaigns (same path as real client init)
  const client = { settings: null as any, originalSettings: null as any };
  setSettingsAndAddCampaignsToRules(buildSettings(retiredFlagKeys) as any, client as any, mockLogManager);

  const serviceContainer = new ServiceContainer({} as any);
  serviceContainer.setSettings(client.settings);
  serviceContainer.setLogManager(mockLogManager);

  // Minimal SettingsService stub for impression / track helpers that read account/sdk metadata
  serviceContainer.setSettingsService({
    accountId: 1228469,
    sdkKey: '4c079450ae12160f3e55322a360c2c6d',
    isGatewayServiceProvided: false,
  } as any);

  return serviceContainer;
}

/**
 * Builds a ContextModel for API calls.
 *
 * @returns ContextModel with id, uuid, and sessionId
 */
function createContext(): ContextModel {
  return new ContextModel().modelFromDictionary({ id: 'retired-flags-user', uuid: 'test-uuid', sessionId: 123456 }, {
    accountId: 1228469,
    sdkKey: '4c079450ae12160f3e55322a360c2c6d',
  } as any);
}

/**
 * Returns the shouldSendToWingify argument from the matching errorLog call.
 * errorLog signature: (template, data, debugData, shouldSendToWingify)
 *
 * @param template - Error template key (FEATURE_NOT_FOUND / EVENT_NOT_FOUND)
 * @returns Fourth argument passed to errorLog, or undefined if not called
 */
function getShouldSendToDacdnArg(template: string): boolean | undefined {
  const matchingCall = mockLogManager.errorLog.mock.calls.find((call: any[]) => call[0] === template);
  return matchingCall ? matchingCall[3] : undefined;
}

describe('Retired flags - getFlag FEATURE_NOT_FOUND suppression', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    // Active-flag evaluation may enqueue impressions; stub network side effects
    jest.spyOn(ImpressionUtil, 'sendImpressionForVariationShown').mockResolvedValue(undefined as any);
    jest.spyOn(ImpressionUtil, 'sendImpressionForVariationShownInBatch').mockResolvedValue(undefined as any);
    jest.spyOn(NetworkUtil, 'getTrackUserPayloadData').mockReturnValue(null as any);
    jest.spyOn(NetworkUtil, 'getTrackingUsagePayloadData').mockReturnValue({} as any);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  // Case: retired flag (in retiredFlagKeys, not in features) — local log only
  it('does not send FEATURE_NOT_FOUND to dacdn for a retired flag', async () => {
    const serviceContainer = createTestServiceContainer();
    const context = createContext();

    // FlagApi rejects when feature is missing; caller resolves a disabled Flag
    await expect(FlagApi.get('flagR1', context, serviceContainer)).rejects.toEqual({});

    // shouldSendToWingify = false suppresses vwo_sdkDebug for retired flags
    expect(mockLogManager.errorLog).toHaveBeenCalledWith(
      'FEATURE_NOT_FOUND',
      { featureKey: 'flagR1' },
      expect.any(Object),
      false,
    );
    expect(getShouldSendToDacdnArg('FEATURE_NOT_FOUND')).toBe(false);
  });

  // Case: unknown flag (not in features, not in retiredFlagKeys) — send to dacdn
  it('sends FEATURE_NOT_FOUND to dacdn for an unknown flag', async () => {
    const serviceContainer = createTestServiceContainer();
    const context = createContext();

    await expect(FlagApi.get('unknownFlag', context, serviceContainer)).rejects.toEqual({});

    // Genuine missing flags still surface on the dashboard
    expect(mockLogManager.errorLog).toHaveBeenCalledWith(
      'FEATURE_NOT_FOUND',
      { featureKey: 'unknownFlag' },
      expect.any(Object),
      true,
    );
    expect(getShouldSendToDacdnArg('FEATURE_NOT_FOUND')).toBe(true);
  });

  // Case: active flag (in features) — no FEATURE_NOT_FOUND at all
  it('evaluates an active flag without FEATURE_NOT_FOUND', async () => {
    const serviceContainer = createTestServiceContainer();
    const context = createContext();

    const flag = await FlagApi.get('navigationChanges', context, serviceContainer);

    expect(flag.isEnabled()).toBe(true);
    expect(mockLogManager.errorLog).not.toHaveBeenCalledWith(
      'FEATURE_NOT_FOUND',
      expect.anything(),
      expect.anything(),
      expect.anything(),
    );
  });

  // Case: settings without retiredFlagKeys — treat former retired keys as unknown
  it('sends FEATURE_NOT_FOUND to dacdn when retiredFlagKeys is missing', async () => {
    const serviceContainer = createTestServiceContainer(null);
    const context = createContext();

    await expect(FlagApi.get('flagR1', context, serviceContainer)).rejects.toEqual({});

    expect(getShouldSendToDacdnArg('FEATURE_NOT_FOUND')).toBe(true);
  });

  // Case: retiredFlagKeys: {} — same as missing; nothing is considered retired
  it('sends FEATURE_NOT_FOUND to dacdn when retiredFlagKeys is empty', async () => {
    const serviceContainer = createTestServiceContainer({});
    const context = createContext();

    await expect(FlagApi.get('flagR1', context, serviceContainer)).rejects.toEqual({});

    expect(getShouldSendToDacdnArg('FEATURE_NOT_FOUND')).toBe(true);
  });
});

describe('Retired flags - trackEvent EVENT_NOT_FOUND suppression', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    // Active-event path builds / sends track payloads; stub network side effects
    jest.spyOn(NetworkUtil, 'getEventsBaseProperties').mockReturnValue({} as any);
    jest.spyOn(NetworkUtil, 'getTrackGoalPayloadData').mockReturnValue({} as any);
    jest.spyOn(NetworkUtil, 'sendPostApiRequest').mockResolvedValue(undefined as any);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  // Case: event listed under a retired flag — local log only
  it('does not send EVENT_NOT_FOUND to dacdn for a retired event', async () => {
    const serviceContainer = createTestServiceContainer();
    const context = createContext();

    const result = await new TrackApi().track(serviceContainer, 'retiredEvent1', context, {});

    expect(result).toEqual({ retiredEvent1: false });
    expect(mockLogManager.errorLog).toHaveBeenCalledWith(
      'EVENT_NOT_FOUND',
      { eventName: 'retiredEvent1' },
      expect.any(Object),
      false,
    );
    expect(getShouldSendToDacdnArg('EVENT_NOT_FOUND')).toBe(false);
  });

  // Case: event shared across multiple retired flags — still suppressed
  it('does not send EVENT_NOT_FOUND to dacdn for an event shared across retired flags', async () => {
    const serviceContainer = createTestServiceContainer();
    const context = createContext();

    const result = await new TrackApi().track(serviceContainer, 'retiredEvent2', context, {});

    expect(result).toEqual({ retiredEvent2: false });
    expect(getShouldSendToDacdnArg('EVENT_NOT_FOUND')).toBe(false);
  });

  // Case: event never linked to any flag — send to dacdn
  it('sends EVENT_NOT_FOUND to dacdn for an unknown event', async () => {
    const serviceContainer = createTestServiceContainer();
    const context = createContext();

    const result = await new TrackApi().track(serviceContainer, 'unknownEvent', context, {});

    expect(result).toEqual({ unknownEvent: false });
    expect(mockLogManager.errorLog).toHaveBeenCalledWith(
      'EVENT_NOT_FOUND',
      { eventName: 'unknownEvent' },
      expect.any(Object),
      true,
    );
    expect(getShouldSendToDacdnArg('EVENT_NOT_FOUND')).toBe(true);
  });

  // Case: event on an active feature metric — track succeeds, no EVENT_NOT_FOUND
  it('tracks an active event without EVENT_NOT_FOUND', async () => {
    const serviceContainer = createTestServiceContainer();
    const context = createContext();

    const result = await new TrackApi().track(serviceContainer, 'e1', context, {});

    expect(result).toEqual({ e1: true });
    expect(mockLogManager.errorLog).not.toHaveBeenCalledWith(
      'EVENT_NOT_FOUND',
      expect.anything(),
      expect.anything(),
      expect.anything(),
    );
  });

  // Case: settings without retiredFlagKeys — retired event names are treated as unknown
  it('sends EVENT_NOT_FOUND to dacdn when retiredFlagKeys is missing', async () => {
    const serviceContainer = createTestServiceContainer(null);
    const context = createContext();

    const result = await new TrackApi().track(serviceContainer, 'retiredEvent1', context, {});

    expect(result).toEqual({ retiredEvent1: false });
    expect(getShouldSendToDacdnArg('EVENT_NOT_FOUND')).toBe(true);
  });

  // Case: retiredFlagKeys: {} — same as missing; nothing is considered retired
  it('sends EVENT_NOT_FOUND to dacdn when retiredFlagKeys is empty', async () => {
    const serviceContainer = createTestServiceContainer({});
    const context = createContext();

    const result = await new TrackApi().track(serviceContainer, 'retiredEvent1', context, {});

    expect(result).toEqual({ retiredEvent1: false });
    expect(getShouldSendToDacdnArg('EVENT_NOT_FOUND')).toBe(true);
  });
});
