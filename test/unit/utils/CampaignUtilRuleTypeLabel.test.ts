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
import { CampaignTypeEnum } from '../../../lib/enums/CampaignTypeEnum';
import { CampaignModel } from '../../../lib/models/campaign/CampaignModel';
import { getRuleTypeLabel } from '../../../lib/utils/CampaignUtil';

/**
 * Unit coverage for getRuleTypeLabel used in decision/whitelisting logs.
 */
describe('CampaignUtil.getRuleTypeLabel', () => {
  it.each([
    { name: 'rollout', campaignType: CampaignTypeEnum.ROLLOUT, expectedLabel: 'rollout' },
    { name: 'personalize', campaignType: CampaignTypeEnum.PERSONALIZE, expectedLabel: 'personalize' },
    { name: 'ab experiment', campaignType: CampaignTypeEnum.AB, expectedLabel: 'experiment' },
  ])('maps $name campaign type to log label "$expectedLabel"', ({ campaignType, expectedLabel }) => {
    const campaign = new CampaignModel().modelFromDictionary({
      type: campaignType,
      key: 'feature_key',
      name: 'campaign_name',
      ruleKey: 'rule_key',
    } as any);

    expect(getRuleTypeLabel(campaign)).toBe(expectedLabel);
  });
});
