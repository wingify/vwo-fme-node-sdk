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
import { EventEnum } from '../../../lib/enums/EventEnum';
import { CampaignTypeEnum } from '../../../lib/enums/CampaignTypeEnum';
import { CampaignModel } from '../../../lib/models/campaign/CampaignModel';
import { FeatureModel } from '../../../lib/models/campaign/FeatureModel';
import { ContextModel } from '../../../lib/models/user/ContextModel';
import { IWingifyOptions } from '../../../lib/models/WingifyOptionsModel';
import { SettingsModel } from '../../../lib/models/settings/SettingsModel';
import { SegmentEvaluator } from '../../../lib/packages/segmentation-evaluator';
import { SegmentOperandEvaluator } from '../../../lib/packages/segmentation-evaluator/evaluators/SegmentOperandEvaluator';
import { SegmentationManager } from '../../../lib/packages/segmentation-evaluator/core/SegmentationManger';
import { LogManager } from '../../../lib/packages/logger';
import { LogLevelEnum } from '../../../lib/enums/LogLevelEnum';
import { CampaignDecisionService } from '../../../lib/services/CampaignDecisionService';
import { ServiceContainer } from '../../../lib/services/ServiceContainer';
import { StorageService } from '../../../lib/services/StorageService';
import { Constants } from '../../../lib/constants';
import { FlagApi } from '../../../lib/api/GetFlag';
import { addIsGatewayServiceRequiredFlag, getFromGatewayService } from '../../../lib/utils/GatewayServiceUtil';
import { getMatchedHoldouts } from '../../../lib/utils/HoldoutUtil';
import { getTrackUserPayloadData } from '../../../lib/utils/NetworkUtil';
import { evaluateRule } from '../../../lib/utils/RuleEvaluationUtil';
import { setSettingsAndAddCampaignsToRules } from '../../../lib/utils/SettingsUtil';
import { getUUID } from '../../../lib/utils/UuidUtil';
import * as ImpressionUtil from '../../../lib/utils/ImpressionUtil';

jest.mock('../../../lib/utils/GatewayServiceUtil', () => {
  const actual = jest.requireActual('../../../lib/utils/GatewayServiceUtil');
  return {
    ...actual,
    getFromGatewayService: jest.fn(),
  };
});

const testOptions = { accountId: '1', sdkKey: 'sdk' } as IWingifyOptions;

const createMockServiceContainer = (
  segmentationManager?: SegmentationManager,
  settings?: SettingsModel,
): ServiceContainer => {
  const mockLogManager = new LogManager({
    isAlwaysNewInstance: true,
    level: LogLevelEnum.ERROR,
  });
  return {
    getLogManager: () => mockLogManager,
    getSettings: () => settings,
    getSettingsService: () => ({ accountId: '1', sdkKey: 'sdk' }),
    getHooksService: () => ({}),
    getWingifyOptions: () => ({}),
    getBatchEventsQueue: () => ({}),
    getSegmentationManager: () => segmentationManager,
    getBaseUrl: () => '',
    getNetworkManager: () => ({}),
    getStorageConnector: () => null,
  } as unknown as ServiceContainer;
};

const createContext = (payload: Record<string, any>): ContextModel => {
  return new ContextModel().modelFromDictionary({ id: 'user-1', ...payload }, testOptions);
};

const createSegmentEvaluator = (contextFields: Record<string, any> = {}): SegmentEvaluator => {
  const segmentEvaluator = new SegmentEvaluator();
  const serviceContainer = createMockServiceContainer();
  segmentEvaluator.serviceContainer = serviceContainer;
  segmentEvaluator.segmentOperandEvaluator = new SegmentOperandEvaluator(serviceContainer);
  segmentEvaluator.context = createContext(contextFields);
  return segmentEvaluator;
};

const rollout = (segments: Record<string, any>): CampaignModel => {
  return new CampaignModel().modelFromDictionary({
    id: 4,
    type: CampaignTypeEnum.ROLLOUT,
    key: 'featureFlag4_rolloutRule1',
    name: 'Feature Flag 4 : Rollout',
    ruleKey: 'rolloutRule1',
    variations: [
      {
        id: 1,
        name: 'Rollout',
        weight: 100,
        segments,
      },
    ],
  } as CampaignModel);
};

const prepareSegmentation = (
  context: ContextModel,
): { manager: SegmentationManager; serviceContainer: ServiceContainer } => {
  const manager = new SegmentationManager();
  const serviceContainer = createMockServiceContainer(manager);
  manager.evaluator.serviceContainer = serviceContainer;
  manager.evaluator.context = context;
  manager.evaluator.segmentOperandEvaluator = new SegmentOperandEvaluator(serviceContainer);
  return { manager, serviceContainer };
};

const variationShownProps = (context: ContextModel): Record<string, any> => {
  const payload = getTrackUserPayloadData(createMockServiceContainer(), EventEnum.VARIATION_SHOWN, 4, 1, context);
  return payload.d.visitor.props;
};

const holdoutFeature = (): FeatureModel => {
  return new FeatureModel().modelFromDictionary({
    id: 4,
    key: 'featureFlag4',
    name: 'Feature Flag 4',
    type: 'FEATURE_FLAG',
  } as FeatureModel);
};

const holdoutSettings = (percentTraffic: number, segments: Record<string, any>): SettingsModel => {
  return new SettingsModel({
    accountId: '1',
    sdkKey: 'sdk',
    version: 1,
    features: [],
    campaigns: [],
    holdouts: [
      {
        id: 9,
        name: 'holdout-1',
        isGlobal: true,
        percentTraffic,
        featureIds: [4],
        segments,
      },
    ],
  } as unknown as SettingsModel);
};

const holdoutResult = async (
  context: ContextModel,
  percentTraffic: number,
  segments: Record<string, any>,
  serviceContainer?: ServiceContainer,
): Promise<{
  matchedHoldouts: any[];
  notMatchedHoldouts: any[];
  holdoutPayloads: any[];
}> => {
  const settings = holdoutSettings(percentTraffic, segments);
  const container = serviceContainer || prepareSegmentation(context).serviceContainer;
  (container as any).getSettings = () => settings;
  return getMatchedHoldouts(container, holdoutFeature(), context, {});
};

describe('Custom attributes', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('custom attributes are accepted on context', () => {
    const context = createContext({
      customAttributes: { plan: 'gold', tier: 'enterprise' },
    });

    expect(context.getCustomAttributes()).toEqual({ plan: 'gold', tier: 'enterprise' });
  });

  test('custom attribute operators match custom variables', async () => {
    const evaluator = createSegmentEvaluator();
    evaluator.context.setCustomAttributes({ age: '21', plan: 'Gold' });

    expect(await evaluator.isSegmentationValid({ custom_attribute: { plan: 'lower(gold)' } }, {})).toBe(true);
    expect(await evaluator.isSegmentationValid({ custom_attribute: { age: 'gt(18)' } }, {})).toBe(true);
    expect(await evaluator.isSegmentationValid({ custom_attribute: { plan: 'silver' } }, {})).toBe(false);
    expect(await evaluator.isSegmentationValid({ custom_variable: { plan: 'Gold' } }, {})).toBe(false);
  });

  test('custom attribute inlist uses list id', async () => {
    (getFromGatewayService as jest.Mock).mockResolvedValue(true);
    const evaluator = createSegmentEvaluator();
    evaluator.context.setCustomAttributes({ plan: 'gold' });

    const matched = await evaluator.isSegmentationValid({ custom_attribute: { plan: 'inlist(list-1)' } }, {});

    expect(matched).toBe(true);
    const queryParams = (getFromGatewayService as jest.Mock).mock.calls[0][1];
    expect(queryParams.listId).toBe('list-1');
    expect(queryParams.attribute).toBe('gold');
  });

  test('custom attribute and or not conditions', async () => {
    const evaluator = createSegmentEvaluator();
    evaluator.context.setCustomAttributes({ plan: 'gold', tier: 'enterprise', age: '21' });

    expect(
      await evaluator.isSegmentationValid(
        {
          and: [{ custom_attribute: { plan: 'gold' } }, { custom_attribute: { tier: 'enterprise' } }],
        },
        {},
      ),
    ).toBe(true);
    expect(
      await evaluator.isSegmentationValid(
        {
          and: [{ custom_attribute: { plan: 'gold' } }, { custom_attribute: { tier: 'starter' } }],
        },
        {},
      ),
    ).toBe(false);

    expect(
      await evaluator.isSegmentationValid(
        {
          or: [{ custom_attribute: { plan: 'silver' } }, { custom_attribute: { tier: 'enterprise' } }],
        },
        {},
      ),
    ).toBe(true);
    expect(
      await evaluator.isSegmentationValid(
        {
          or: [{ custom_attribute: { plan: 'silver' } }, { custom_variable: { age: '18' } }],
        },
        { age: '18' },
      ),
    ).toBe(true);
    expect(
      await evaluator.isSegmentationValid(
        {
          or: [{ custom_attribute: { plan: 'silver' } }, { custom_variable: { age: '18' } }],
        },
        { age: '21' },
      ),
    ).toBe(false);
    expect(
      await evaluator.isSegmentationValid(
        {
          or: [{ custom_attribute: { plan: 'silver' } }, { custom_attribute: { tier: 'starter' } }],
        },
        {},
      ),
    ).toBe(false);

    expect(await evaluator.isSegmentationValid({ not: { custom_attribute: { plan: 'free' } } }, {})).toBe(true);
    expect(await evaluator.isSegmentationValid({ not: { custom_attribute: { plan: 'gold' } } }, {})).toBe(false);

    expect(
      await evaluator.isSegmentationValid(
        {
          and: [
            {
              or: [{ custom_attribute: { plan: 'gold' } }, { custom_attribute: { plan: 'silver' } }],
            },
            { not: { custom_attribute: { tier: 'starter' } } },
          ],
        },
        {},
      ),
    ).toBe(true);
  });

  test('passing pre-segment adds custom attributes to variation shown', async () => {
    const context = createContext({ customVariables: { age: '18' } });
    context.setCustomAttributes({ plan: 'gold' });
    context.setPostSegmentationVariables(['age']);
    const { serviceContainer } = prepareSegmentation(context);

    const passed = await new CampaignDecisionService().getPreSegmentationDecision(
      rollout({ or: [{ custom_attribute: { plan: 'gold' } }] }),
      context,
      serviceContainer,
    );

    expect(passed).toBe(true);
    expect(context.getPostSegmentationVariables()).toEqual(expect.arrayContaining(['plan', 'age']));

    const props = variationShownProps(context);
    expect(props.plan).toBe('gold');
    expect(props.age).toBe('18');
  });

  test('failing pre-segment does not add custom attributes', async () => {
    const context = createContext({});
    context.setCustomAttributes({ plan: 'silver' });
    const { serviceContainer } = prepareSegmentation(context);

    const passed = await new CampaignDecisionService().getPreSegmentationDecision(
      rollout({ or: [{ custom_attribute: { plan: 'gold' } }] }),
      context,
      serviceContainer,
    );

    expect(passed).toBe(false);
    expect(context.getPostSegmentationVariables() || []).toEqual([]);
  });

  test('empty segment adds every custom attribute', async () => {
    const context = createContext({});
    context.setCustomAttributes({ plan: 'gold', tier: 'enterprise' });
    const { serviceContainer } = prepareSegmentation(context);

    const passed = await new CampaignDecisionService().getPreSegmentationDecision(
      rollout({}),
      context,
      serviceContainer,
    );

    expect(passed).toBe(true);
    expect(context.getPostSegmentationVariables()).toEqual(['plan', 'tier']);
  });

  test('shared key sends custom variable value', () => {
    const context = createContext({
      customVariables: { plan: 'free', age: '18' },
      customAttributes: { plan: 'gold', tier: 'enterprise' },
    });
    context.setPostSegmentationVariables(['plan', 'age', 'tier']);

    const props = variationShownProps(context);
    expect(props.plan).toBe('free');
    expect(props.age).toBe('18');
    expect(props.tier).toBe('enterprise');
  });

  test('in holdout sends custom attributes on variation shown', async () => {
    const context = createContext({});
    context.setCustomAttributes({ plan: 'gold', tier: 'enterprise' });
    const { serviceContainer } = prepareSegmentation(context);

    const result = await holdoutResult(
      context,
      100,
      { or: [{ custom_attribute: { plan: 'gold' } }] },
      serviceContainer,
    );

    expect(result.matchedHoldouts).toHaveLength(1);
    expect(context.getPostSegmentationVariables()).toEqual(['plan', 'tier']);
    const payload = result.holdoutPayloads[0];
    expect(payload.d.event.props.variation).toBe(Constants.VARIATION_IS_PART_OF_HOLDOUT);
    expect(payload.d.visitor.props.plan).toBe('gold');
    expect(payload.d.visitor.props.tier).toBe('enterprise');
  });

  test('not in holdout due to traffic still sends custom attributes', async () => {
    const context = createContext({});
    context.setCustomAttributes({ plan: 'gold', tier: 'enterprise' });
    const { serviceContainer } = prepareSegmentation(context);

    const result = await holdoutResult(context, 0, { or: [{ custom_attribute: { plan: 'gold' } }] }, serviceContainer);

    expect(result.matchedHoldouts).toHaveLength(0);
    expect(result.notMatchedHoldouts).toHaveLength(1);
    expect(context.getPostSegmentationVariables()).toEqual(['plan', 'tier']);
    const payload = result.holdoutPayloads[0];
    expect(payload.d.event.props.variation).toBe(Constants.VARIATION_NOT_PART_OF_HOLDOUT);
    expect(payload.d.visitor.props.plan).toBe('gold');
    expect(payload.d.visitor.props.tier).toBe('enterprise');
  });

  test('holdout custom attribute uses the current user when stored context is stale', async () => {
    const staleContext = createContext({ customAttributes: { plan: 'silver' } });
    const currentContext = createContext({
      id: 'user-2',
      customAttributes: { plan: 'gold', tier: 'enterprise' },
    });
    const { serviceContainer } = prepareSegmentation(staleContext);

    const result = await holdoutResult(
      currentContext,
      0,
      { or: [{ custom_attribute: { plan: 'gold' } }] },
      serviceContainer,
    );

    expect(currentContext.getPostSegmentationVariables()).toEqual(['plan', 'tier']);
    expect(staleContext.getPostSegmentationVariables() || []).toEqual([]);
    expect(result.holdoutPayloads[0].d.visitor.props.plan).toBe('gold');
    expect(result.holdoutPayloads[0].d.visitor.props.tier).toBe('enterprise');
  });

  test('not in holdout due to failed segment still sends custom attributes', async () => {
    const context = createContext({});
    context.setCustomAttributes({ plan: 'silver' });
    const { serviceContainer } = prepareSegmentation(context);

    const result = await holdoutResult(
      context,
      100,
      { or: [{ custom_attribute: { plan: 'gold' } }] },
      serviceContainer,
    );

    expect(result.matchedHoldouts).toHaveLength(0);
    expect(result.notMatchedHoldouts).toHaveLength(1);
    expect(context.getPostSegmentationVariables()).toEqual(['plan']);
    const payload = result.holdoutPayloads[0];
    expect(payload.d.event.props.variation).toBe(Constants.VARIATION_NOT_PART_OF_HOLDOUT);
    expect(payload.d.visitor.props.plan).toBe('silver');
  });

  test('custom attribute inlist requires gateway', () => {
    const rolloutCampaign = new CampaignModel().modelFromDictionary({
      id: 4,
      type: CampaignTypeEnum.ROLLOUT,
      key: 'featureFlag4_rolloutRule1',
      name: 'Feature Flag 4 : Rollout',
      variations: [
        {
          id: 1,
          name: 'Rollout',
          weight: 100,
          segments: {
            or: [{ custom_attribute: { plan: 'inlist(list-1)' } }],
          },
        },
      ],
    } as CampaignModel);
    const settings = new SettingsModel({
      accountId: '1',
      sdkKey: 'sdk',
      version: 1,
      features: [
        {
          id: 4,
          key: 'featureFlag4',
          name: 'Feature Flag 4',
          type: 'FEATURE_FLAG',
          rulesLinkedCampaign: [rolloutCampaign],
        },
      ],
      campaigns: [],
      holdouts: [
        {
          id: 9,
          name: 'holdout-1',
          isGlobal: true,
          percentTraffic: 100,
          segments: {
            or: [{ custom_attribute: { region: 'inlist(list-2)' } }],
          },
        },
      ],
    } as unknown as SettingsModel);

    addIsGatewayServiceRequiredFlag(settings);

    expect(settings.getFeatures()[0].getIsGatewayServiceRequired()).toBe(true);
    expect(settings.getHoldouts()[0].getIsGatewayServiceRequired()).toBe(true);
  });

  const featureForRule = (): FeatureModel => {
    return new FeatureModel().modelFromDictionary({
      id: 4,
      key: 'featureFlag4',
      name: 'Feature Flag 4',
      type: 'FEATURE_FLAG',
    } as FeatureModel);
  };

  const prepareRuleEvaluation = async (context: ContextModel, feature: FeatureModel): Promise<ServiceContainer> => {
    const settings = new SettingsModel({
      accountId: '1',
      sdkKey: 'sdk',
      version: 1,
      features: [],
      campaigns: [],
    } as unknown as SettingsModel);
    const { manager, serviceContainer } = prepareSegmentation(context);
    (serviceContainer as any).getSettings = () => settings;
    (serviceContainer as any).getSettingsService = () => ({
      accountId: '1',
      sdkKey: 'sdk',
      isGatewayServiceProvided: false,
    });
    await manager.setContextualData(serviceContainer, feature, context);
    return serviceContainer;
  };

  const evaluateForcedPayload = async (
    campaign: CampaignModel,
    userId: string,
    customAttributes: Record<string, string>,
  ): Promise<{ context: ContextModel; payload: any }> => {
    const context = createContext({ id: userId, customAttributes });
    const feature = featureForRule();
    const serviceContainer = await prepareRuleEvaluation(context, feature);
    const result = await evaluateRule(
      serviceContainer,
      feature,
      campaign,
      context,
      new Map(),
      new Map(),
      new StorageService(serviceContainer),
      {},
    );
    return { context, payload: result.payload };
  };

  test('forced rollout user adds custom attributes to variation shown', async () => {
    const userId = 'forced_on_user';
    const hashed = getUUID(userId, '1');
    const campaign = new CampaignModel().modelFromDictionary({
      id: 4,
      type: CampaignTypeEnum.ROLLOUT,
      key: 'featureFlag4_rolloutRule1',
      name: 'Feature Flag 4 : Rollout',
      ruleKey: 'rolloutRule1',
      isForcedVariationEnabled: true,
      percentTraffic: 0,
      variations: [
        {
          id: 1,
          name: 'Rollout',
          weight: 0,
          segments: { or: [{ custom_variable: { price: '999' } }] },
          whitelistedSegments: { or: [{ user: hashed }] },
        },
      ],
    } as CampaignModel);

    const { context, payload } = await evaluateForcedPayload(campaign, userId, {
      plan: 'gold',
      tier: 'enterprise',
    });

    expect(payload).not.toBeNull();
    expect(context.getPostSegmentationVariables()).toEqual(['plan', 'tier']);
    expect(payload.d.visitor.props.plan).toBe('gold');
    expect(payload.d.visitor.props.tier).toBe('enterprise');
  });

  test('forced experiment user adds custom attributes to variation shown', async () => {
    const campaign = new CampaignModel().modelFromDictionary({
      id: 4,
      type: CampaignTypeEnum.AB,
      key: 'featureFlag4_testingRule1',
      name: 'Feature Flag 4 : Testing',
      ruleKey: 'testingRule1',
      isForcedVariationEnabled: true,
      percentTraffic: 100,
      segments: { or: [{ custom_attribute: { textplanb: 'premium' } }] },
      variations: [
        {
          id: 1,
          name: 'Default',
          weight: 50,
          segments: { or: [{ user: 'qa-forced-1' }] },
        },
        {
          id: 2,
          name: 'Variation-1',
          weight: 50,
          segments: {},
        },
      ],
    } as CampaignModel);

    const { context, payload } = await evaluateForcedPayload(campaign, 'qa-forced-1', {
      textplanb: 'premium',
    });

    expect(payload).not.toBeNull();
    expect(context.getPostSegmentationVariables()).toEqual(expect.arrayContaining(['textplanb']));
    expect(payload.d.visitor.props.textplanb).toBe('premium');
    expect(payload.d.event.props.variation).toBe(1);
  });

  const impactSettings = (): Record<string, any> => {
    return {
      version: 1,
      sdkKey: 'sdk',
      accountId: '1',
      features: [
        {
          status: 'ON',
          name: 'Impact Feature',
          id: 1,
          key: 'qa-impact',
          type: 'FEATURE_FLAG',
          impactCampaign: { campaignId: 5, type: 'FLAG_IMPACT' },
          rules: [
            {
              ruleKey: 'rolloutRule1',
              type: 'FLAG_ROLLOUT',
              variationId: 1,
              campaignId: 3,
            },
          ],
          metrics: [
            {
              identifier: 'custom1',
              id: 1,
              type: 'REVENUE_TRACKING',
            },
          ],
        },
      ],
      campaigns: [
        {
          status: 'RUNNING',
          id: 3,
          key: 'qa-impact_rolloutRule1',
          name: 'qa-impact_rolloutRule1',
          type: 'FLAG_ROLLOUT',
          isForcedVariationEnabled: false,
          segments: {},
          variations: [
            {
              id: 1,
              name: 'Rollout',
              weight: 100,
              segments: {
                or: [
                  {
                    custom_attribute: {
                      textplanb: 'premium',
                    },
                  },
                ],
              },
              variables: [],
            },
          ],
        },
      ],
    };
  };

  const getFlagPayloads = async (
    settings: Record<string, any>,
    contextPayload: Record<string, any>,
  ): Promise<{ flag: any; payloads: any[] }> => {
    const captured: any[] = [];
    const logManager = new LogManager({
      isAlwaysNewInstance: true,
      level: LogLevelEnum.ERROR,
    });
    const client = { settings: null as any, originalSettings: null as any };
    setSettingsAndAddCampaignsToRules(settings, client as any, logManager);

    const serviceContainer = new ServiceContainer(testOptions);
    serviceContainer.setSettings(client.settings);
    serviceContainer.setLogManager(logManager);
    serviceContainer.setSettingsService({
      accountId: '1',
      sdkKey: 'sdk',
      isGatewayServiceProvided: false,
    } as any);
    serviceContainer.setShouldWaitForTrackingCalls(true);

    jest
      .spyOn(ImpressionUtil, 'sendImpressionForVariationShownInBatch')
      .mockImplementation(async (_container, payloads) => {
        if (payloads) {
          captured.push(...payloads);
        }
      });

    const context = createContext(contextPayload);
    const flag = await FlagApi.get('qa-impact', context, serviceContainer);
    return { flag, payloads: captured };
  };

  const payloadForCampaign = (payloads: any[], campaignId: number): any => {
    return payloads.find((payload) => payload?.d?.event?.props?.id === campaignId);
  };

  test('impact analysis failed targeting includes custom attributes', async () => {
    const { flag, payloads } = await getFlagPayloads(impactSettings(), {
      id: 'qa-impact-off',
      customAttributes: { textplanb: 'basic' },
    });

    expect(flag.isEnabled()).toBe(false);
    const impact = payloadForCampaign(payloads, 5);
    expect(impact).toBeDefined();
    expect(impact.d.event.props.variation).toBe(1);
    expect(impact.d.visitor.props.textplanb).toBe('basic');
  });

  test('impact analysis enabled user includes custom attributes', async () => {
    const { flag, payloads } = await getFlagPayloads(impactSettings(), {
      id: 'qa-impact-on',
      customAttributes: { textplanb: 'premium' },
    });

    expect(flag.isEnabled()).toBe(true);
    const impact = payloadForCampaign(payloads, 5);
    expect(impact).toBeDefined();
    expect(impact.d.event.props.variation).toBe(2);
    expect(impact.d.visitor.props.textplanb).toBe('premium');
  });
});
