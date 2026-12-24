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

import { init } from '../../../lib';
import { WingifyBuilder } from '../../../lib/WingifyBuilder';
import { BASIC_ROLLOUT_SETTINGS } from '../../data/Settings';
import { sendDebugEventToWingify } from '../../../lib/utils/DebuggerServiceUtil';
import { ServiceContainerRegistry } from '../../../lib/services/ServiceContainerRegistry';

jest.mock('../../../lib/utils/DebuggerServiceUtil', () => {
  const actual = jest.requireActual('../../../lib/utils/DebuggerServiceUtil');
  return {
    ...actual,
    sendDebugEventToWingify: jest.fn(),
  };
});

const mockedSendDebugEventToWingify = sendDebugEventToWingify as jest.MockedFunction<typeof sendDebugEventToWingify>;

/**
 * Builds settings with troubleshooting on for every user.
 *
 * @returns Settings document used by the mocked settings fetch.
 */
function buildTroubleshootingSettings(): Record<string, any> {
  return {
    ...(BASIC_ROLLOUT_SETTINGS as Record<string, any>),
    troubleshooting: {
      isEnabled: true,
      enabledAt: 1797398221,
    },
  };
}

/**
 * Initializes a client whose settings fetch is mocked.
 *
 * @returns Initialized SDK client.
 */
async function createClient() {
  const vwoBuilder = new WingifyBuilder({
    accountId: '123456',
    sdkKey: 'abcdef',
  });
  jest.spyOn(vwoBuilder, 'getSettings').mockResolvedValue(buildTroubleshootingSettings() as any);
  return init({
    sdkKey: 'sdk-key',
    accountId: 'account-id',
    vwoBuilder,
  });
}

/**
 * Returns uploaded troubleshooting payloads for one API name.
 *
 * @param apiName - API name stored on the debug event.
 * @returns Matching API_CALLED payloads.
 */
function uploadedApiCalledLogs(apiName: string): Record<string, any>[] {
  return mockedSendDebugEventToWingify.mock.calls
    .map((call) => call[1] as Record<string, any>)
    .filter((payload) => payload?.msg_t === 'API_CALLED' && payload?.an === apiName);
}

describe('Troubleshooting consent', () => {
  beforeEach(() => {
    process.env.TEST_ENV = 'true';
    ServiceContainerRegistry.clearForTests();
    mockedSendDebugEventToWingify.mockClear();
    mockedSendDebugEventToWingify.mockResolvedValue(undefined);
  });

  afterEach(() => {
    process.env.TEST_ENV = undefined;
    ServiceContainerRegistry.clearForTests();
    jest.restoreAllMocks();
  });

  it('does not upload getFlag or trackEvent logs when consent is denied', async () => {
    const client = await createClient();
    mockedSendDebugEventToWingify.mockClear();

    const featureFlag = await client.getFlag('feature1', { id: 'user-1', hasConsented: false });
    const trackResult = await client.trackEvent('custom1', { id: 'user-1', hasConsented: false });

    expect(featureFlag.isEnabled()).toBe(false);
    expect(trackResult).toEqual({ custom1: false });
    expect(uploadedApiCalledLogs('getFlag')).toHaveLength(0);
    expect(uploadedApiCalledLogs('trackEvent')).toHaveLength(0);
  });

  it('still uploads getFlag and trackEvent logs when the user has consented', async () => {
    const client = await createClient();
    mockedSendDebugEventToWingify.mockClear();

    await client.getFlag('feature1', { id: 'user-1' });
    await client.trackEvent('custom1', { id: 'user-1' });

    expect(uploadedApiCalledLogs('getFlag').length).toBeGreaterThan(0);
    expect(uploadedApiCalledLogs('trackEvent').length).toBeGreaterThan(0);
  });

  it('does not upload setAlias logs when consent is denied', async () => {
    const client = await createClient();
    mockedSendDebugEventToWingify.mockClear();

    const aliasResult = await client.setAlias({ id: 'user-1', hasConsented: false }, 'alias-1');

    expect(aliasResult).toBe(false);
    expect(uploadedApiCalledLogs('setAlias')).toHaveLength(0);
  });
});
