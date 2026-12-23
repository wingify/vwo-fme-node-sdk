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
 * Checks the QA flag catalog: shape of flags/rules/holdouts/MEG, and that
 * sendQaAccountFlags only posts while qaMode is on.
 */
import { SettingsModel } from '../../../lib/models/settings/SettingsModel';
import { addLinkedCampaignsToSettings } from '../../../lib/utils/FunctionUtil';
import {
  buildQaAccountFlags,
  getQaAccountFlags,
  postCurrentQaAccountFlags,
  sendQaAccountFlags,
} from '../../../lib/utils/QaAccountFlagsUtil';
import { QaEventEnum } from '../../../lib/enums/QaEventEnum';
import {
  clearQaEventBuffer,
  getQaAssistantOrigin,
  startQaAssistantBroadcast,
} from '../../../lib/utils/QaAssistantChannel';

const SETTINGS = {
  accountId: 17001277,
  lastUpdatedOn: 1792662408,
  sdkKey: 'secret-sdk-key',
  groups: { '1': { name: 'Group 1', campaigns: ['4', '5'] } },
  campaignGroups: { '4': 1, '5': 1 },
  holdouts: [],
  campaigns: [
    {
      id: 8,
      status: 'RUNNING',
      type: 'FLAG_ROLLOUT',
      name: 'Feature Flag 4 : Rollout',
      key: 'featureFlag4_rolloutRule1',
      isForcedVariationEnabled: false,
      segments: {},
      variations: [
        {
          id: 1,
          weight: 100,
          segments: {},
          name: 'Rollout-rule-1',
          variables: [{ id: 1, key: 'asdf', type: 'string', value: 'adsf' }],
        },
        {
          id: 2,
          weight: 100,
          segments: {},
          name: 'Rollout-rule-2',
          variables: [{ id: 1, key: 'asdf', type: 'string', value: 'adsf' }],
        },
      ],
    },
    {
      id: 5,
      status: 'RUNNING',
      type: 'FLAG_TESTING',
      name: 'Feature Flag 4 : Testing rule 1',
      key: 'featureFlag4_testingRule1',
      percentTraffic: 100,
      isForcedVariationEnabled: false,
      segments: { or: [{ os: 'win8' }] },
      variations: [
        {
          id: 1,
          weight: 50,
          name: 'Default',
          variables: [{ id: 1, key: 'asdf', type: 'string', value: 'adsf' }],
        },
        {
          id: 2,
          weight: 50,
          name: 'Variation-1',
          variables: [{ id: 1, key: 'asdf', type: 'string', value: 'adsf' }],
        },
      ],
    },
    {
      id: 9,
      status: 'RUNNING',
      type: 'FLAG_PERSONALIZE',
      name: 'Feature Flag 4 : Personalization',
      key: 'featureFlag4_personalizationRule1',
      isForcedVariationEnabled: false,
      segments: {},
      variations: [
        {
          id: 1,
          weight: 100,
          segments: {},
          name: 'Personalization-rule-1',
          variables: [{ id: 1, key: 'asdf', type: 'string', value: 'adsf' }],
        },
      ],
    },
    {
      id: 4,
      status: 'RUNNING',
      type: 'FLAG_TESTING',
      name: 'Feature Flag 3 : Testing rule 1',
      key: 'featureFlag3_testingRule1',
      percentTraffic: 100,
      isForcedVariationEnabled: false,
      segments: {},
      variations: [
        { id: 1, weight: 50, name: 'Default', variables: [{ id: 1, key: 'sdfa', type: 'string', value: 'sfad' }] },
        { id: 2, weight: 50, name: 'Variation-1', variables: [{ id: 1, key: 'sdfa', type: 'string', value: 'sfad' }] },
      ],
    },
  ],
  features: [
    {
      id: 4,
      key: 'featureFlag4',
      name: 'Feature Flag 4',
      status: 'ON',
      type: 'FEATURE_FLAG',
      metrics: [{ id: 1, type: 'CUSTOM_GOAL', identifier: 'asdf' }],
      rules: [
        { campaignId: 8, ruleKey: 'rolloutRule1', type: 'FLAG_ROLLOUT', variationId: 1 },
        { campaignId: 8, ruleKey: 'rolloutRule2', type: 'FLAG_ROLLOUT', variationId: 2 },
        { campaignId: 5, type: 'FLAG_TESTING', ruleKey: 'testingRule1' },
        { campaignId: 9, ruleKey: 'personalizationRule1', type: 'FLAG_PERSONALIZE', variationId: 1 },
      ],
    },
    {
      id: 3,
      key: 'featureFlag3',
      name: 'Feature Flag 3',
      status: 'ON',
      type: 'FEATURE_FLAG',
      metrics: [{ id: 1, type: 'CUSTOM_GOAL', identifier: 'asdf' }],
      rules: [{ campaignId: 4, type: 'FLAG_TESTING', ruleKey: 'testingRule1' }],
    },
  ],
};

function catalogFromSettings() {
  const settings = new SettingsModel(SETTINGS as any);
  addLinkedCampaignsToSettings(settings);
  return buildQaAccountFlags(settings, SETTINGS);
}

describe('buildQaAccountFlags', () => {
  it('sends a flag catalog instead of raw settings', () => {
    const catalog = catalogFromSettings();

    expect(catalog).not.toHaveProperty('campaigns');
    expect(catalog.accountId).toBe(17001277);
    expect(catalog.lastUpdatedOn).toBe(1792662408);
    expect(catalog.env).toBe('Prod');
    expect(catalog.sdkKey).toBe('secret-sdk-key');
    expect(catalog.flagCount).toBe(2);
    expect(catalog.megGroupCount).toBe(1);
  });

  it('uses env from DACDN settings when present', () => {
    const settings = new SettingsModel(SETTINGS as any);
    addLinkedCampaignsToSettings(settings);
    const catalog = buildQaAccountFlags(settings, { ...SETTINGS, env: 'Staging' });

    expect(catalog.env).toBe('Staging');
  });

  it('defaults env to Prod when DACDN settings omit it', () => {
    const settings = new SettingsModel(SETTINGS as any);
    addLinkedCampaignsToSettings(settings);
    const catalog = buildQaAccountFlags(settings, { ...SETTINGS, env: '   ' });

    expect(catalog.env).toBe('Prod');
  });

  it('joins FF4 rules in getFlag order with campaign details', () => {
    const catalog = catalogFromSettings();
    const flag = catalog.flags.find((item) => item.key === 'featureFlag4');

    expect(flag?.status).toBe('ON');
    expect(flag?.variables).toEqual([{ key: 'asdf', type: 'string' }]);
    expect(flag?.megGroupIds).toEqual([1]);
    expect(flag?.rules.map((rule) => rule.ruleKey)).toEqual([
      'rolloutRule1',
      'rolloutRule2',
      'testingRule1',
      'personalizationRule1',
    ]);

    expect(flag?.rules[0]).toMatchObject({
      order: 1,
      stage: 'rollout',
      type: 'FLAG_ROLLOUT',
      hasSegments: false,
      megGroupId: null,
      variations: [{ id: 1, name: 'Rollout-rule-1', weight: 100 }],
    });
    expect(flag?.rules[2]).toMatchObject({
      stage: 'experiment',
      type: 'FLAG_TESTING',
      hasSegments: true,
      megGroupId: 1,
      traffic: 100,
      segments: { or: [{ os: 'win8' }] },
    });
    expect(flag?.rules[3]).toMatchObject({
      stage: 'experiment',
      type: 'FLAG_PERSONALIZE',
      ruleKey: 'personalizationRule1',
      variations: [{ name: 'Personalization-rule-1' }],
    });
  });

  it('maps MEG groups to the flags and rules in them', () => {
    const catalog = catalogFromSettings();

    expect(catalog.megGroups).toEqual([
      {
        id: 1,
        name: 'Group 1',
        campaignIds: [4, 5],
        featureKeys: ['featureFlag3', 'featureFlag4'],
        ruleKeys: [
          { featureKey: 'featureFlag3', ruleKey: 'testingRule1', campaignId: 4 },
          { featureKey: 'featureFlag4', ruleKey: 'testingRule1', campaignId: 5 },
        ],
      },
    ]);
  });
});

const ASSISTANT_ORIGIN = getQaAssistantOrigin();

function storeCatalog(): void {
  const settings = new SettingsModel(SETTINGS as any);
  addLinkedCampaignsToSettings(settings);
  sendQaAccountFlags(
    {
      serviceContainer: { isQaMode: () => true },
      track: jest.fn(),
    } as any,
    settings,
    SETTINGS,
  );
}

describe('sendQaAccountFlags', () => {
  afterEach(() => {
    clearQaEventBuffer();
    sendQaAccountFlags(
      {
        serviceContainer: { isQaMode: () => false },
        track: jest.fn(),
      } as any,
      new SettingsModel(SETTINGS as any),
      SETTINGS,
    );
  });

  it('does not keep a catalog when qaMode is off', () => {
    const track = jest.fn();
    const settings = new SettingsModel(SETTINGS as any);
    addLinkedCampaignsToSettings(settings);

    sendQaAccountFlags(
      {
        serviceContainer: { isQaMode: () => false },
        track,
      } as any,
      settings,
      SETTINGS,
    );

    expect(track).not.toHaveBeenCalled();
    expect(getQaAccountFlags()).toBeUndefined();
  });

  it('keeps accountFlags in memory when qaMode is on', () => {
    const track = jest.fn();
    const settings = new SettingsModel(SETTINGS as any);
    addLinkedCampaignsToSettings(settings);

    sendQaAccountFlags(
      {
        serviceContainer: { isQaMode: () => true },
        track,
      } as any,
      settings,
      SETTINGS,
    );

    expect(track).not.toHaveBeenCalled();
    expect(getQaAccountFlags()).toEqual(
      expect.objectContaining({
        flagCount: 2,
        accountId: 17001277,
        env: 'Prod',
        sdkKey: 'secret-sdk-key',
      }),
    );
  });
});

describe('postCurrentQaAccountFlags', () => {
  afterEach(() => {
    clearQaEventBuffer();
  });

  it('posts the catalog after the iframe is ready without waiting for getAccountFlags', () => {
    storeCatalog();
    const postMessage = jest.fn();
    startQaAssistantBroadcast({ contentWindow: { postMessage } });
    postCurrentQaAccountFlags();

    expect(postMessage).toHaveBeenCalledWith(
      expect.objectContaining({
        type: QaEventEnum.ACCOUNT_FLAGS,
        data: expect.objectContaining({ flagCount: 2 }),
      }),
      ASSISTANT_ORIGIN,
    );
  });

  it('does not post until the iframe is ready', () => {
    storeCatalog();
    const postMessage = jest.fn();
    postCurrentQaAccountFlags();
    expect(postMessage).not.toHaveBeenCalled();
  });
});
