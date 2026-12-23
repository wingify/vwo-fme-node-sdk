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

import { init, onInit } from '../../lib/Wingify';
import { WingifyBuilder } from '../../lib/WingifyBuilder';
import { IWingifyClient } from '../../lib/WingifyClient';
import { SdkStatusCodeEnum } from '../../lib/enums/SdkStatusCodeEnum';
import { BatchEventsQueue } from '../../lib/services/BatchEventsQueue';
import { ServiceContainer } from '../../lib/services/ServiceContainer';
import { SettingsService } from '../../lib/services/SettingsService';
import { SettingsControlApplyMode } from '../../lib/services/PanicModeForcedRefreshControlService';
import { BASIC_ROLLOUT_SETTINGS } from '../data/Settings';

const settings = JSON.parse(JSON.stringify(BASIC_ROLLOUT_SETTINGS));

function initOptions(onStatus?: (status: { getStatus: () => string }) => void) {
  return {
    sdkKey: 'sdk-key',
    accountId: 'account-id',
    logger: { level: 'error' },
    settings,
    onStatus,
  };
}

describe('SDK lifecycle status', () => {
  const clients: IWingifyClient[] = [];
  const leakedTimers: Array<ReturnType<typeof setTimeout>> = [];

  beforeEach(() => {
    const realSetTimeout = global.setTimeout.bind(global);
    jest.spyOn(global, 'setTimeout').mockImplementation(((handler: TimerHandler, timeout?: number, ...args: any[]) => {
      const id = realSetTimeout(handler, timeout, ...args);
      // onInit arms a 5s fallback and settings polling arms a long timer.
      if (typeof timeout === 'number' && timeout >= 5000) {
        leakedTimers.push(id);
      }
      return id;
    }) as typeof setTimeout);

    jest.spyOn(BatchEventsQueue.prototype, 'enqueue').mockImplementation(() => undefined);
    jest.spyOn(BatchEventsQueue.prototype, 'flushAndClearTimer').mockResolvedValue({ status: 'success', events: [] });
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    jest.spyOn(console, 'info').mockImplementation(() => undefined);
  });

  afterEach(async () => {
    for (const client of clients.splice(0)) {
      try {
        await client.shutdown();
      } catch {
        // A failed shutdown is asserted in its own test.
      }
    }
    leakedTimers.splice(0).forEach((id) => clearTimeout(id));
    jest.restoreAllMocks();
  });

  it('reports SDK_INITIALIZED before onInit and init resolve', async () => {
    const events: string[] = [];

    const initPromise = init(
      initOptions((status) => {
        events.push(`status:${status.getStatus()}`);
      }),
    ).then((client) => {
      events.push('init-resolved');
      return client;
    });

    const onInitPromise = onInit().then((client) => {
      events.push('onInit-resolved');
      return client;
    });

    const client = await initPromise;
    clients.push(client);
    const onInitClient = await onInitPromise;

    expect(events).toEqual([
      `status:${SdkStatusCodeEnum.SDK_INITIALIZING}`,
      `status:${SdkStatusCodeEnum.SDK_INITIALIZED}`,
      'onInit-resolved',
      'init-resolved',
    ]);
    expect(onInitClient).toBe(client);

    const status = await client.getStatus();
    expect(status.getStatus()).toBe(SdkStatusCodeEnum.SDK_INITIALIZED);
  });

  it('does not throw a synchronous init failure and reports SDK_INIT_FAILED', async () => {
    const statuses: string[] = [];
    jest.spyOn(WingifyBuilder.prototype, 'setLogger').mockImplementation(() => {
      throw new Error('logger failed');
    });

    const client = await init(
      initOptions((status) => {
        statuses.push(status.getStatus());
      }),
    );

    expect(client).toBeUndefined();
    expect(statuses).toEqual([SdkStatusCodeEnum.SDK_INITIALIZING, SdkStatusCodeEnum.SDK_INIT_FAILED]);
  });

  it('returns the client when the constructed client is not initialized and reports SDK_INIT_FAILED', async () => {
    const statuses: string[] = [];
    const failedClient = {
      getStatus: async () => ({
        getStatus: () => SdkStatusCodeEnum.SDK_INIT_FAILED,
      }),
      shutdown: async () => undefined,
    };
    jest.spyOn(WingifyBuilder.prototype, 'build').mockReturnValue(failedClient as any);

    const initPromise = init(
      initOptions((status) => {
        statuses.push(status.getStatus());
      }),
    );

    let onInitClient: unknown;
    const onInitPromise = onInit().then((client) => {
      onInitClient = client;
      return client;
    });

    const client = await initPromise;
    clients.push(client);
    await onInitPromise;

    expect(client).toBe(failedClient);
    expect(onInitClient).toBe(failedClient);
    expect(statuses).toEqual([SdkStatusCodeEnum.SDK_INITIALIZING, SdkStatusCodeEnum.SDK_INIT_FAILED]);
  });

  it('returns a client and reports SDK_INIT_FAILED when settings cannot be fetched', async () => {
    const statuses: string[] = [];
    jest.spyOn(SettingsService.prototype, 'fetchSettings').mockRejectedValue(new Error('settings fetch failed'));
    const checkAndPoll = jest.spyOn(WingifyBuilder.prototype, 'checkAndPoll');

    const client = await init({
      sdkKey: 'sdk-key',
      accountId: 'account-id',
      logger: { level: 'error' },
      onStatus: (status) => {
        statuses.push(status.getStatus());
      },
    });
    clients.push(client);

    expect(client).toBeDefined();
    const status = await client.getStatus();
    expect(status.getStatus()).toBe(SdkStatusCodeEnum.SDK_INIT_FAILED);
    expect(statuses).toEqual([SdkStatusCodeEnum.SDK_INITIALIZING, SdkStatusCodeEnum.SDK_INIT_FAILED]);
    expect(checkAndPoll).not.toHaveBeenCalled();
  });

  it('stops the batch queue when init fails so failed events are not retried', async () => {
    const discardSpy = jest.spyOn(BatchEventsQueue.prototype, 'discardQueuedEvents');
    jest.spyOn(SettingsService.prototype, 'fetchSettings').mockRejectedValue(new Error('settings fetch failed'));

    const client = await init({
      sdkKey: 'sdk-key',
      accountId: 'account-id',
      logger: { level: 'error' },
    });
    clients.push(client);

    expect((await client.getStatus()).getStatus()).toBe(SdkStatusCodeEnum.SDK_INIT_FAILED);
    expect(discardSpy).toHaveBeenCalled();
  });

  it('stops polling started from pollInterval when init fails', async () => {
    const builder = new WingifyBuilder({
      sdkKey: 'sdk-key',
      accountId: 'account-id',
      logger: { level: 'error' },
      pollInterval: 5000,
    });
    const stopPolling = jest.spyOn(builder, 'stopPolling');
    jest.spyOn(SettingsService.prototype, 'fetchSettings').mockRejectedValue(new Error('settings fetch failed'));

    const client = await init({
      sdkKey: 'sdk-key',
      accountId: 'account-id',
      logger: { level: 'error' },
      pollInterval: 5000,
      wingifyBuilder: builder,
    });
    clients.push(client);

    const status = await client.getStatus();
    expect(status.getStatus()).toBe(SdkStatusCodeEnum.SDK_INIT_FAILED);
    expect(stopPolling).toHaveBeenCalled();
  });

  it('keeps SDK_INITIALIZED when settings refresh fails after a successful init', async () => {
    const client = await init(initOptions());
    clients.push(client);

    jest.spyOn(SettingsService.prototype, 'fetchSettings').mockRejectedValue(new Error('polling settings failed'));

    await client.updateSettings();

    const status = await client.getStatus();
    expect(status.getStatus()).toBe(SdkStatusCodeEnum.SDK_INITIALIZED);
  });

  it('returns a client and reports SDK_INIT_FAILED when settings schema is invalid', async () => {
    const statuses: string[] = [];
    jest.spyOn(SettingsService.prototype, 'fetchSettings').mockResolvedValue({ invalid: true });

    const client = await init({
      sdkKey: 'sdk-key',
      accountId: 'account-id',
      logger: { level: 'error' },
      onStatus: (status) => {
        statuses.push(status.getStatus());
      },
    });
    clients.push(client);

    expect(client).toBeDefined();
    const status = await client.getStatus();
    expect(status.getStatus()).toBe(SdkStatusCodeEnum.SDK_INIT_FAILED);
    expect(statuses).toEqual([SdkStatusCodeEnum.SDK_INITIALIZING, SdkStatusCodeEnum.SDK_INIT_FAILED]);
  });

  it('returns a client and reports SDK_INIT_FAILED when sdkKey is missing', async () => {
    const statuses: string[] = [];

    const client = await init({
      sdkKey: '',
      accountId: 'account-id',
      logger: { level: 'error' },
      onStatus: (status) => {
        statuses.push(status.getStatus());
      },
    });
    if (client) {
      clients.push(client);
    }

    expect(client).toBeDefined();
    const status = await client.getStatus();
    expect(status.getStatus()).toBe(SdkStatusCodeEnum.SDK_INIT_FAILED);
    expect(statuses).toEqual([SdkStatusCodeEnum.SDK_INITIALIZING, SdkStatusCodeEnum.SDK_INIT_FAILED]);
  });

  it('resolves onInit with the client when the first settings fetch fails', async () => {
    jest.spyOn(SettingsService.prototype, 'fetchSettings').mockRejectedValue(new Error('settings fetch failed'));

    const initPromise = init({
      sdkKey: 'sdk-key',
      accountId: 'account-id',
      logger: { level: 'error' },
    });
    const onInitPromise = onInit();
    const client = await initPromise;
    clients.push(client);
    const onInitClient = await onInitPromise;

    expect(client).toBeDefined();
    expect(onInitClient).toBe(client);
    const status = await client.getStatus();
    expect(status.getStatus()).toBe(SdkStatusCodeEnum.SDK_INIT_FAILED);
  });

  it('keeps SDK_INITIALIZED when polling cannot fetch settings', async () => {
    const builder = new WingifyBuilder({
      sdkKey: 'sdk-key',
      accountId: 'account-id',
      logger: { level: 'error' },
      settings,
    });
    const client = await init({
      ...initOptions(),
      wingifyBuilder: builder,
    });
    clients.push(client);

    jest.spyOn(builder, 'getSettings').mockRejectedValue(new Error('polling settings failed'));
    builder.options.pollInterval = 1;
    builder.checkAndPoll();
    await new Promise((resolve) => setTimeout(resolve, 30));

    const status = await client.getStatus();
    expect(status.getStatus()).toBe(SdkStatusCodeEnum.SDK_INITIALIZED);
  });

  it('stops polling when shutdown flush fails and reports SDK_SHUTDOWN_FAILED', async () => {
    const statuses: string[] = [];
    const stopPolling = jest.spyOn(ServiceContainer.prototype, 'stopPolling');
    const client = await init(
      initOptions((status) => {
        statuses.push(status.getStatus());
      }),
    );
    clients.push(client);
    stopPolling.mockClear();

    jest.spyOn(client, 'flushEvents').mockResolvedValue({ status: 'error', events: [] });

    await expect(client.shutdown()).resolves.toBeUndefined();

    expect(stopPolling).toHaveBeenCalledTimes(1);
    const status = await client.getStatus();
    expect(status.getStatus()).toBe(SdkStatusCodeEnum.SDK_SHUTDOWN_FAILED);
    expect(statuses).toEqual([
      SdkStatusCodeEnum.SDK_INITIALIZING,
      SdkStatusCodeEnum.SDK_INITIALIZED,
      SdkStatusCodeEnum.SDK_SHUTTING_DOWN,
      SdkStatusCodeEnum.SDK_SHUTDOWN_FAILED,
    ]);
  });

  it('returns a later shutdown when the running shutdown succeeds', async () => {
    const statuses: string[] = [];
    const client = await init(initOptions((status) => statuses.push(status.getStatus())));
    clients.push(client);

    let releaseFlush: (value: { status: string; events: never[] }) => void = () => undefined;
    jest.spyOn(client, 'flushEvents').mockImplementation(
      () =>
        new Promise((resolve) => {
          releaseFlush = resolve;
        }),
    );

    const first = client.shutdown();
    const second = client.shutdown();

    expect(statuses).toEqual([
      SdkStatusCodeEnum.SDK_INITIALIZING,
      SdkStatusCodeEnum.SDK_INITIALIZED,
      SdkStatusCodeEnum.SDK_SHUTTING_DOWN,
    ]);

    releaseFlush({ status: 'success', events: [] });
    await first;
    await second;

    expect(statuses).toEqual([
      SdkStatusCodeEnum.SDK_INITIALIZING,
      SdkStatusCodeEnum.SDK_INITIALIZED,
      SdkStatusCodeEnum.SDK_SHUTTING_DOWN,
      SdkStatusCodeEnum.SDK_SHUTDOWN,
    ]);
    const status = await client.getStatus();
    expect(status.getStatus()).toBe(SdkStatusCodeEnum.SDK_SHUTDOWN);
  });

  it('starts shutdown again when a waiting call sees the running shutdown fail', async () => {
    const statuses: string[] = [];
    const client = await init(initOptions((status) => statuses.push(status.getStatus())));
    clients.push(client);

    const releases: Array<(value: { status: string; events: never[] }) => void> = [];
    jest.spyOn(client, 'flushEvents').mockImplementation(
      () =>
        new Promise((resolve) => {
          releases.push(resolve);
        }),
    );

    const first = client.shutdown();
    const second = client.shutdown();
    const third = client.shutdown();

    releases[0]({ status: 'error', events: [] });
    await expect(first).resolves.toBeUndefined();

    expect(statuses).toEqual([
      SdkStatusCodeEnum.SDK_INITIALIZING,
      SdkStatusCodeEnum.SDK_INITIALIZED,
      SdkStatusCodeEnum.SDK_SHUTTING_DOWN,
      SdkStatusCodeEnum.SDK_SHUTDOWN_FAILED,
      SdkStatusCodeEnum.SDK_SHUTTING_DOWN,
    ]);
    expect(releases).toHaveLength(2);

    releases[1]({ status: 'success', events: [] });
    await second;
    await third;

    expect(statuses).toEqual([
      SdkStatusCodeEnum.SDK_INITIALIZING,
      SdkStatusCodeEnum.SDK_INITIALIZED,
      SdkStatusCodeEnum.SDK_SHUTTING_DOWN,
      SdkStatusCodeEnum.SDK_SHUTDOWN_FAILED,
      SdkStatusCodeEnum.SDK_SHUTTING_DOWN,
      SdkStatusCodeEnum.SDK_SHUTDOWN,
    ]);
    const status = await client.getStatus();
    expect(status.getStatus()).toBe(SdkStatusCodeEnum.SDK_SHUTDOWN);
  });

  it('does not start another shutdown when init onStatus calls shutdown during retry', async () => {
    // If onStatus calls shutdown() again, that call waits. It does not start a second shutdown.
    const releases: Array<(value: { status: string; events: never[] }) => void> = [];
    let nested: Promise<void> = Promise.resolve();
    let shuttingDownCount = 0;
    let client: IWingifyClient;
    const clientInit = init(
      initOptions((status) => {
        if (status.getStatus() === SdkStatusCodeEnum.SDK_SHUTTING_DOWN) {
          shuttingDownCount += 1;
          if (shuttingDownCount === 2 && client) {
            nested = client.shutdown();
          }
        }
      }),
    );
    client = await clientInit;
    clients.push(client);

    jest.spyOn(client, 'flushEvents').mockImplementation(
      () =>
        new Promise((resolve) => {
          releases.push(resolve);
        }),
    );

    const first = client.shutdown();
    const second = client.shutdown();

    releases[0]({ status: 'error', events: [] });
    await expect(first).resolves.toBeUndefined();
    expect(releases).toHaveLength(2);

    releases[1]({ status: 'success', events: [] });
    await second;
    await nested;

    const status = await client.getStatus();
    expect(status.getStatus()).toBe(SdkStatusCodeEnum.SDK_SHUTDOWN);
  });

  it('completes shutdown during panic without flushing and reports SDK_SHUTDOWN', async () => {
    const statuses: string[] = [];
    const panicSettings = {
      ...JSON.parse(JSON.stringify(settings)),
      sdkMetaInfo: { panic: 1001 },
    };

    const client = await init({
      ...initOptions((status) => statuses.push(status.getStatus())),
      settings: panicSettings,
    });
    clients.push(client);

    const flushEvents = jest.spyOn(client, 'flushEvents');
    const discardQueuedEvents = jest.spyOn(BatchEventsQueue.prototype, 'discardQueuedEvents');

    await expect(client.shutdown()).resolves.toBeUndefined();

    expect(flushEvents).not.toHaveBeenCalled();
    expect(discardQueuedEvents).toHaveBeenCalled();
    const status = await client.getStatus();
    expect(status.getStatus()).toBe(SdkStatusCodeEnum.SDK_SHUTDOWN);
    expect(statuses).toEqual([
      SdkStatusCodeEnum.SDK_INITIALIZING,
      SdkStatusCodeEnum.SDK_TURNED_OFF,
      SdkStatusCodeEnum.SDK_SHUTTING_DOWN,
      SdkStatusCodeEnum.SDK_SHUTDOWN,
    ]);
  });

  it('keeps SDK_TURNED_OFF at end of init when panic is active in settings', async () => {
    const statuses: string[] = [];
    const panicSettings = {
      ...JSON.parse(JSON.stringify(settings)),
      sdkMetaInfo: { panic: 1001 },
    };

    const client = await init({
      ...initOptions((status) => statuses.push(status.getStatus())),
      settings: panicSettings,
    });
    clients.push(client);

    expect(statuses).toEqual([SdkStatusCodeEnum.SDK_INITIALIZING, SdkStatusCodeEnum.SDK_TURNED_OFF]);
    const status = await client.getStatus();
    expect(status.getStatus()).toBe(SdkStatusCodeEnum.SDK_TURNED_OFF);
  });

  it('reports SDK_TURNED_OFF when panic mode activates and SDK_INITIALIZED when it clears', async () => {
    const statuses: string[] = [];
    const client = await init(initOptions((status) => statuses.push(status.getStatus())));
    clients.push(client);

    const panicService = client.serviceContainer.getPanicModeForcedRefreshControlService();
    const panicSettings = {
      ...JSON.parse(JSON.stringify(settings)),
      lastUpdatedOn: '2000000001',
      sdkMetaInfo: { panic: 1001 },
    };

    panicService.applySettingsControl(panicSettings, SettingsControlApplyMode.APPLY);

    let status = await client.getStatus();
    expect(status.getStatus()).toBe(SdkStatusCodeEnum.SDK_TURNED_OFF);
    expect(statuses).toContain(SdkStatusCodeEnum.SDK_TURNED_OFF);

    panicService.applyCollectControlPayload({});
    status = await client.getStatus();
    expect(status.getStatus()).toBe(SdkStatusCodeEnum.SDK_INITIALIZED);
    expect(statuses).toContain(SdkStatusCodeEnum.SDK_INITIALIZED);
  });

  it('still settles init and shutdown when onStatus throws', async () => {
    // If onStatus throws, init and shutdown still finish.
    const client = await init(
      initOptions(() => {
        throw new Error('init status listener failed');
      }),
    );
    clients.push(client);

    const initStatus = await client.getStatus();
    expect(initStatus.getStatus()).toBe(SdkStatusCodeEnum.SDK_INITIALIZED);

    await expect(client.shutdown()).resolves.toBeUndefined();

    const shutdownStatus = await client.getStatus();
    expect(shutdownStatus.getStatus()).toBe(SdkStatusCodeEnum.SDK_SHUTDOWN);
  });
});
