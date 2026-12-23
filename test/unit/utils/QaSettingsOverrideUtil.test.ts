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
 * Checks QA force/reset: mutate a settings copy, persist the payload,
 * skip stored getFlag decisions, and restore server settings.
 */
jest.mock('../../../lib/utils/NetworkUtil', () => {
  const actual = jest.requireActual('../../../lib/utils/NetworkUtil');
  return {
    ...actual,
    sendPostApiRequest: jest.fn().mockResolvedValue(undefined),
    sendImpressionForVariationShown: jest.fn(),
    sendImpressionForVariationShownInBatch: jest.fn().mockResolvedValue(undefined),
  };
});

jest.mock('../../../lib/utils/SdkInitAndUsageStatsUtil', () => ({
  sendSdkInitEvent: jest.fn(),
  sendSDKUsageStatsEvent: jest.fn(),
}));

import { init, IVWOOptions } from '../../../lib';
import { Constants } from '../../../lib/constants';
import { WingifyBuilder } from '../../../lib/WingifyBuilder';
import { BASIC_ROLLOUT_TESTING_RULE_SETTINGS } from '../../data/Settings';
import { getUUID } from '../../../lib/utils/UuidUtil';
import {
  applyQaSettingsOverride,
  clearQaSettingsOverride,
  getLastQaOverride,
  handleQaUpdateSettingsMessage,
  isQaOverriddenFeature,
  QA_SETTINGS_UPDATED_EVENT,
  shouldSkipQaStoredDecision,
} from '../../../lib/utils/QaSettingsOverrideUtil';

const API_SETTINGS = JSON.parse(JSON.stringify(BASIC_ROLLOUT_TESTING_RULE_SETTINGS));

const ENABLE_VARIATION_2 = {
  flags: [
    {
      flag: { id: 1, key: 'feature1', enabled: true },
      variation: {
        campaignId: 2,
        ruleKey: 'testingRule1',
        id: 2,
        name: 'Variation-1',
        force: true,
        variables: [{ key: 'string', type: 'string', value: 'qa-forced' }],
      },
    },
  ],
};

describe('applyQaSettingsOverride', () => {
  afterEach(() => {
    clearQaSettingsOverride();
  });

  it('qualifies everyone for the given flag and variation', () => {
    const mutated = applyQaSettingsOverride(API_SETTINGS, ENABLE_VARIATION_2);

    expect(mutated).toBeTruthy();
    const testing = mutated?.campaigns.find((campaign: Record<string, any>) => campaign.id === 2);
    expect(testing.percentTraffic).toBe(100);
    expect(testing.segments).toEqual({});
    expect(testing.variations.find((variation: Record<string, any>) => variation.id === 2).weight).toBe(100);
    expect(testing.variations.find((variation: Record<string, any>) => variation.id === 1).weight).toBe(0);
    expect(testing.variations.find((variation: Record<string, any>) => variation.id === 2).variables).toEqual(
      expect.arrayContaining([expect.objectContaining({ key: 'string', value: 'qa-forced' })]),
    );
    expect(isQaOverriddenFeature('feature1')).toBe(true);
  });

  it('disables the flag by zeroing campaign traffic', () => {
    const mutated = applyQaSettingsOverride(API_SETTINGS, {
      flags: [{ flag: { key: 'feature1', enabled: false } }],
    });

    expect(mutated).toBeTruthy();
    expect(mutated?.features.find((feature: Record<string, any>) => feature.key === 'feature1').status).toBe('OFF');
    for (const campaign of mutated?.campaigns || []) {
      expect(campaign.percentTraffic).toBe(0);
      for (const variation of campaign.variations || []) {
        expect(variation.weight).toBe(0);
      }
    }
  });

  it('ignores a singular flag payload without flags', () => {
    expect(
      applyQaSettingsOverride(API_SETTINGS, {
        flag: { key: 'feature1', enabled: false },
      } as any),
    ).toBeNull();
  });

  it('applies every flag in flags', () => {
    const settings = JSON.parse(JSON.stringify(API_SETTINGS));
    const extra = JSON.parse(JSON.stringify(settings.features[0]));
    extra.id = 1001;
    extra.key = 'feature2';
    settings.features.push(extra);

    const mutated = applyQaSettingsOverride(settings, {
      userId: 'qa-user-h22i6fwu5w',
      flags: [
        { flag: { id: 1, key: 'feature1', enabled: false } },
        { flag: { id: 1001, key: 'feature2', enabled: false } },
      ],
    });

    expect(mutated?.features.find((feature: Record<string, any>) => feature.key === 'feature1').status).toBe('OFF');
    expect(mutated?.features.find((feature: Record<string, any>) => feature.key === 'feature2').status).toBe('OFF');
    expect(isQaOverriddenFeature('feature1')).toBe(true);
    expect(isQaOverriddenFeature('feature2')).toBe(true);
  });

  it('enables a flag without campaignId or ruleKey using the first feature campaign', () => {
    const mutated = applyQaSettingsOverride(API_SETTINGS, {
      flags: [{ flag: { key: 'feature1', enabled: true } }],
    });

    expect(mutated).toBeTruthy();
    expect(mutated?.features.find((feature: Record<string, any>) => feature.key === 'feature1').status).toBe('ON');
    const featureCampaignIds = new Set(
      (API_SETTINGS.features.find((feature: Record<string, any>) => feature.key === 'feature1')?.rules || []).map(
        (rule: Record<string, any>) => rule.campaignId,
      ),
    );
    const forced = mutated?.campaigns.find((campaign: Record<string, any>) => featureCampaignIds.has(campaign.id));
    expect(forced?.percentTraffic).toBe(100);
    expect(isQaOverriddenFeature('feature1')).toBe(true);
  });

  it('uses the lowest-order feature rule when enabling without campaignId', () => {
    const settings = JSON.parse(JSON.stringify(API_SETTINGS));
    const feature = settings.features.find((entry: Record<string, any>) => entry.key === 'feature1');
    expect(feature.rules.length).toBeGreaterThan(1);
    const laterRule = feature.rules[0];
    const earlierRule = feature.rules[1];
    laterRule.order = 20;
    earlierRule.order = 1;

    const mutated = applyQaSettingsOverride(settings, {
      flags: [{ flag: { key: 'feature1', enabled: true } }],
    });
    const forced = mutated?.campaigns.find((campaign: Record<string, any>) => campaign.id === earlierRule.campaignId);

    expect(forced?.id).toBe(earlierRule.campaignId);
    expect(forced?.percentTraffic).toBe(100);
    expect(forced?.segments).toEqual({});
  });

  it('stores a clone of the last override so later payload mutation is ignored', () => {
    const payload = JSON.parse(JSON.stringify(ENABLE_VARIATION_2));
    applyQaSettingsOverride(API_SETTINGS, payload);
    payload.flags[0].flag.key = 'mutated-after-store';

    expect(getLastQaOverride()?.flags?.[0]?.flag?.key).toBe('feature1');
  });

  it('forces only the given userId and leaves original traffic', () => {
    const mutated = applyQaSettingsOverride(API_SETTINGS, {
      ...ENABLE_VARIATION_2,
      userId: 'qa-user',
    });
    const testing = mutated?.campaigns.find((campaign: Record<string, any>) => campaign.id === 2);
    const original = API_SETTINGS.campaigns.find((campaign: Record<string, any>) => campaign.id === 2);

    expect(testing.isForcedVariationEnabled).toBe(true);
    expect(testing.percentTraffic).toBe(original.percentTraffic);
    expect(testing.variations.find((variation: Record<string, any>) => variation.id === 2).segments).toEqual({
      or: [{ user: 'qa-user' }],
    });
    expect(testing.variations.find((variation: Record<string, any>) => variation.id === 1).segments).toEqual({});
    expect(getUUID('qa-user', String(API_SETTINGS.accountId))).toHaveLength(32);
  });
});

describe('handleQaUpdateSettingsMessage', () => {
  const reload = jest.fn();
  const dispatchEvent = jest.fn();

  beforeAll(() => {
    class FakeCustomEvent {
      type: string;
      detail: unknown;
      constructor(type: string, init?: { detail?: unknown }) {
        this.type = type;
        this.detail = init?.detail;
      }
    }
    Object.defineProperty(global, 'location', {
      configurable: true,
      value: { reload },
    });
    Object.defineProperty(global, 'CustomEvent', {
      configurable: true,
      value: FakeCustomEvent,
    });
    Object.defineProperty(global, 'window', {
      configurable: true,
      value: { dispatchEvent, location: { reload } },
    });
  });

  afterAll(() => {
    delete (global as { window?: Window }).window;
  });

  afterEach(() => {
    reload.mockClear();
    dispatchEvent.mockClear();
    clearQaSettingsOverride();
  });

  it('applies updateSettings and reloads', () => {
    const applyQaMutatedSettings = jest.fn();
    handleQaUpdateSettingsMessage(
      { type: 'updateSettings', data: ENABLE_VARIATION_2 },
      { originalSettings: API_SETTINGS, applyQaMutatedSettings, isQaMode: () => true },
    );
    expect(applyQaMutatedSettings).toHaveBeenCalledWith(expect.objectContaining({ accountId: 12345 }));
    expect(reload).toHaveBeenCalled();
    expect(dispatchEvent).toHaveBeenCalledWith(expect.objectContaining({ type: QA_SETTINGS_UPDATED_EVENT }));
  });

  it('ignores a different message type', () => {
    const applyQaMutatedSettings = jest.fn();
    handleQaUpdateSettingsMessage(
      { type: 'getAccountFlags' },
      { originalSettings: API_SETTINGS, applyQaMutatedSettings, isQaMode: () => true },
    );
    expect(applyQaMutatedSettings).not.toHaveBeenCalled();
    expect(reload).not.toHaveBeenCalled();
    expect(dispatchEvent).not.toHaveBeenCalled();
  });

  it('applies an updateSettings flags array', () => {
    const applyQaMutatedSettings = jest.fn();
    handleQaUpdateSettingsMessage(
      {
        type: 'updateSettings',
        data: {
          userId: 'qa-user-h22i6fwu5w',
          flags: [{ flag: { key: 'feature1', enabled: false } }],
        },
      },
      { originalSettings: API_SETTINGS, applyQaMutatedSettings, isQaMode: () => true },
    );
    expect(applyQaMutatedSettings).toHaveBeenCalled();
    expect(dispatchEvent).toHaveBeenCalledWith(expect.objectContaining({ type: QA_SETTINGS_UPDATED_EVENT }));
  });

  it('ignores updateSettings when the QA assistant is off', () => {
    const applyQaMutatedSettings = jest.fn();
    handleQaUpdateSettingsMessage(
      { type: 'updateSettings', data: ENABLE_VARIATION_2 },
      { originalSettings: API_SETTINGS, applyQaMutatedSettings },
    );
    expect(applyQaMutatedSettings).not.toHaveBeenCalled();
    expect(reload).not.toHaveBeenCalled();
  });

  it('waits for async applyQaMutatedSettings before notifying', async () => {
    let resolveApply: ((value: boolean) => void) | undefined;
    const applyQaMutatedSettings = jest.fn(
      () =>
        new Promise<boolean>((resolve) => {
          resolveApply = resolve;
        }),
    );
    handleQaUpdateSettingsMessage(
      { type: 'updateSettings', data: ENABLE_VARIATION_2 },
      { originalSettings: API_SETTINGS, applyQaMutatedSettings, isQaMode: () => true },
    );

    expect(dispatchEvent).not.toHaveBeenCalled();
    expect(reload).not.toHaveBeenCalled();
    resolveApply?.(true);
    await Promise.resolve();
    expect(dispatchEvent).toHaveBeenCalledWith(expect.objectContaining({ type: QA_SETTINGS_UPDATED_EVENT }));
    expect(reload).toHaveBeenCalled();
  });

  it('does not notify the host when async applyQaMutatedSettings fails', async () => {
    let resolveApply: ((value: boolean) => void) | undefined;
    const applyQaMutatedSettings = jest.fn(
      () =>
        new Promise<boolean>((resolve) => {
          resolveApply = resolve;
        }),
    );
    handleQaUpdateSettingsMessage(
      { type: 'updateSettings', data: ENABLE_VARIATION_2 },
      { originalSettings: API_SETTINGS, applyQaMutatedSettings, isQaMode: () => true },
    );

    resolveApply?.(false);
    await Promise.resolve();
    expect(isQaOverriddenFeature('feature1')).toBe(false);
    expect(dispatchEvent).not.toHaveBeenCalled();
    expect(reload).not.toHaveBeenCalled();
  });

  it('does not notify the host or reload when applying mutated settings fails', () => {
    handleQaUpdateSettingsMessage(
      { type: 'updateSettings', data: ENABLE_VARIATION_2 },
      { originalSettings: API_SETTINGS, applyQaMutatedSettings: () => false, isQaMode: () => true },
    );

    expect(isQaOverriddenFeature('feature1')).toBe(false);
    expect(dispatchEvent).not.toHaveBeenCalled();
    expect(reload).not.toHaveBeenCalled();
  });

  it('does not restore default settings when updateSettings has empty flags', () => {
    const applyQaMutatedSettings = jest.fn();
    const client = { originalSettings: API_SETTINGS, applyQaMutatedSettings, isQaMode: () => true };
    handleQaUpdateSettingsMessage({ type: 'updateSettings', data: ENABLE_VARIATION_2 }, client);
    expect(isQaOverriddenFeature('feature1')).toBe(true);
    applyQaMutatedSettings.mockClear();

    handleQaUpdateSettingsMessage({ type: 'updateSettings', data: { flags: [] } }, client);

    expect(isQaOverriddenFeature('feature1')).toBe(true);
    expect(applyQaMutatedSettings).not.toHaveBeenCalled();
  });

  it('restores default settings when the assistant posts reset', () => {
    const applyQaMutatedSettings = jest.fn();
    const client = { originalSettings: API_SETTINGS, applyQaMutatedSettings, isQaMode: () => true };
    handleQaUpdateSettingsMessage({ type: 'updateSettings', data: ENABLE_VARIATION_2 }, client);
    applyQaMutatedSettings.mockClear();

    handleQaUpdateSettingsMessage({ type: 'reset' }, client);

    expect(isQaOverriddenFeature('feature1')).toBe(false);
    expect(shouldSkipQaStoredDecision('feature1')).toBe(true);
    expect(applyQaMutatedSettings).toHaveBeenCalledWith(expect.objectContaining({ accountId: 12345 }));
    expect(reload).toHaveBeenCalled();
  });
});

describe('qaMode polling', () => {
  it('starts polling when the QA assistant is off', () => {
    const builder = new WingifyBuilder({
      accountId: '12345',
      sdkKey: 'sdk-key',
      pollInterval: 1000,
    });
    const spy = jest.spyOn(builder, 'checkAndPoll');
    builder.initPolling();
    expect(spy).toHaveBeenCalled();
    builder.stopPolling();
  });

  it('does not start polling while the QA assistant is on', () => {
    const builder = new WingifyBuilder({
      accountId: '12345',
      sdkKey: 'sdk-key',
      pollInterval: 1000,
    });
    builder.defaultServiceContainer.setQaMode(true);
    const spy = jest.spyOn(builder, 'checkAndPoll');
    builder.initPolling();
    expect(spy).not.toHaveBeenCalled();
    expect((builder as any).isValidPollIntervalPassedFromInit).toBe(true);
  });
});

describe('getFlag after QA override', () => {
  const storage = new Map<string, string>();

  beforeAll(() => {
    Object.defineProperty(global, 'localStorage', {
      configurable: true,
      value: {
        getItem: (key: string) => storage.get(key) ?? null,
        setItem: (key: string, value: string) => {
          storage.set(key, value);
        },
        removeItem: (key: string) => {
          storage.delete(key);
        },
      },
    });
  });

  afterAll(() => {
    delete (global as { localStorage?: Storage }).localStorage;
  });

  afterEach(() => {
    storage.clear();
    clearQaSettingsOverride();
  });

  async function initClient() {
    const vwoOptions: IVWOOptions = {
      accountId: '12345',
      sdkKey: 'sdk-key',
      isBatchingDisabled: true,
      retryConfig: { shouldRetry: false, maxRetries: 0 },
    };
    const vwoBuilder = new WingifyBuilder(vwoOptions);
    jest.spyOn(vwoBuilder, 'getSettings').mockResolvedValue(JSON.parse(JSON.stringify(API_SETTINGS)));
    return init({
      sdkKey: 'sdk-key',
      accountId: '12345',
      isBatchingDisabled: true,
      retryConfig: { shouldRetry: false, maxRetries: 0 },
      vwoBuilder,
    });
  }

  it('turns qaMode on only after setQaMode(true)', async () => {
    const client = await initClient();
    expect((client as any).isQaMode()).toBe(false);
    (client as any).setQaMode(true);
    expect((client as any).isQaMode()).toBe(true);
    (client as any).setQaMode(false);
    expect((client as any).isQaMode()).toBe(false);
    await client.shutdown();
  });

  it('persists the settings override in localStorage while QA mode is on', async () => {
    const client = await initClient();
    (client as any).setQaMode(true);
    applyQaSettingsOverride(API_SETTINGS, ENABLE_VARIATION_2);

    expect(localStorage.getItem(Constants.QA_SETTINGS_OVERRIDE_STORAGE_KEY)).toBeTruthy();

    (client as any).setQaMode(false);

    expect(localStorage.getItem(Constants.QA_SETTINGS_OVERRIDE_STORAGE_KEY)).toBeNull();
    expect(isQaOverriddenFeature('feature1')).toBe(false);
    expect(shouldSkipQaStoredDecision('feature1')).toBe(true);
    await client.shutdown();
  });

  it('serves the forced variation when enabled is true', async () => {
    const client = await initClient();
    const mutated = applyQaSettingsOverride(API_SETTINGS, ENABLE_VARIATION_2);
    (client as any).applyQaMutatedSettings(mutated);

    const flag = await client.getFlag('feature1', { id: 'any-user' });
    expect(flag.isEnabled()).toBe(true);
    expect(flag.getVariable('string', '')).toBe('qa-forced');
    await client.shutdown();
  });

  it('returns disabled when enabled is false', async () => {
    const client = await initClient();
    const mutated = applyQaSettingsOverride(API_SETTINGS, {
      flags: [{ flag: { key: 'feature1', enabled: false } }],
    });
    (client as any).applyQaMutatedSettings(mutated);

    const flag = await client.getFlag('feature1', { id: 'any-user' });
    expect(flag.isEnabled()).toBe(false);
    await client.shutdown();
  });

  it('restores the original variation after reset instead of the stored QA decision', async () => {
    const memoryStorage = {
      data: {} as Record<string, any>,
      get: async function (featureKey: string, userId: string) {
        return this.data[`${featureKey}_${userId}`] || {};
      },
      set: async function (record: { featureKey: string; userId: string }) {
        this.data[`${record.featureKey}_${record.userId}`] = record;
      },
    };
    const vwoOptions: IVWOOptions = {
      accountId: '12345',
      sdkKey: 'sdk-key',
      isBatchingDisabled: true,
      retryConfig: { shouldRetry: false, maxRetries: 0 },
      storage: memoryStorage,
    };
    const vwoBuilder = new WingifyBuilder(vwoOptions);
    jest.spyOn(vwoBuilder, 'getSettings').mockResolvedValue(JSON.parse(JSON.stringify(API_SETTINGS)));
    const client = await init({
      sdkKey: 'sdk-key',
      accountId: '12345',
      isBatchingDisabled: true,
      retryConfig: { shouldRetry: false, maxRetries: 0 },
      storage: memoryStorage,
      vwoBuilder,
    });

    (client as any).setQaMode(true);
    const original = await client.getFlag('feature1', { id: 'storage-user' });
    const originalValue = original.getVariable('string', '');

    handleQaUpdateSettingsMessage({ type: 'updateSettings', data: ENABLE_VARIATION_2 }, client as any);
    const forced = await client.getFlag('feature1', { id: 'storage-user' });
    expect(forced.getVariable('string', '')).toBe('qa-forced');

    handleQaUpdateSettingsMessage({ type: 'reset' }, client as any);
    const resetFlag = await client.getFlag('feature1', { id: 'storage-user' });
    expect(resetFlag.getVariable('string', '')).toBe(originalValue);
    expect(resetFlag.getVariable('string', '')).not.toBe('qa-forced');
    await client.shutdown();
  });
});
