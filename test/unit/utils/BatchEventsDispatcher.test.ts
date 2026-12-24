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

import { BatchEventsDispatcher } from '../../../lib/utils/BatchEventsDispatcher';
import { ResponseModel } from '../../../lib/packages/network-layer';
import * as DebuggerServiceUtil from '../../../lib/utils/DebuggerServiceUtil';

const mockLogManager = {
  info: jest.fn(),
  debug: jest.fn(),
  infoLog: jest.fn(),
  debugLog: jest.fn(),
  error: jest.fn(),
  errorLog: jest.fn(),
} as any;

function createFailedResponse(errorMessage: string): ResponseModel {
  const response = new ResponseModel();
  response.setError(errorMessage);
  response.setTotalAttempts(3);
  return response;
}

function createServiceContainer(postImpl: () => Promise<ResponseModel>) {
  return {
    getNetworkManager: () => ({
      getRetryConfig: () => ({ shouldRetry: true, initialDelay: 2, maxRetries: 3, backoffMultiplier: 2 }),
      post: jest.fn(postImpl),
    }),
    getSettingsService: () => ({
      sdkKey: 'sdk-key',
      protocol: 'https',
      port: 443,
      getCollectionHostname: () => 'dev.visualwebsiteoptimizer.com',
    }),
    getUpdatedEndpointWithCollectionPrefix: (endpoint: string) => endpoint,
    getLogManager: () => mockLogManager,
    getPanicModeForcedRefreshControlService: () => ({
      applyCollectControlPayload: () => ({ shouldTriggerForceRefresh: false }),
    }),

    isQaMode: () => false,
  } as any;
}

describe('BatchEventsDispatcher', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('does not send a debug event when the batch POST fails', async () => {
    const sendDebugEventSpy = jest.spyOn(DebuggerServiceUtil, 'sendDebugEventToWingify').mockResolvedValue(undefined);
    const failedResponse = createFailedResponse('getaddrinfo ENOTFOUND');
    const flushCallback = jest.fn();
    const payload = { ev: [{ d: { event: { name: 'vwo_sdkDebug' } } }] };

    const result = await BatchEventsDispatcher.dispatch(
      createServiceContainer(() => Promise.reject(failedResponse)),
      payload,
      flushCallback,
      { a: 123, env: 'sdk-key' },
    );

    expect(result.status).toBe('error');
    expect(sendDebugEventSpy).not.toHaveBeenCalled();
    expect(flushCallback).toHaveBeenCalled();
  });

  it('still sends a debug event when the batch POST succeeds after retries', async () => {
    const sendDebugEventSpy = jest.spyOn(DebuggerServiceUtil, 'sendDebugEventToWingify').mockResolvedValue(undefined);
    const successResponse = new ResponseModel();
    successResponse.setStatusCode(200);
    successResponse.setData({});
    successResponse.setTotalAttempts(2);
    const flushCallback = jest.fn();
    const payload = { ev: [{ d: { event: { name: 'vwo_variationShown' } } }] };

    const result = await BatchEventsDispatcher.dispatch(
      createServiceContainer(() => Promise.resolve(successResponse)),
      payload,
      flushCallback,
      { a: 123, env: 'sdk-key' },
    );

    expect(result.status).toBe('success');
    expect(sendDebugEventSpy).toHaveBeenCalledTimes(1);
    expect(flushCallback).toHaveBeenCalledWith(null, payload);
  });
});
