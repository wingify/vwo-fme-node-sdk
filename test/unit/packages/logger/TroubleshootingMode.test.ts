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

import { LogManager } from '../../../../lib/packages/logger/core/LogManager';
import { LogLevelEnum } from '../../../../lib/packages/logger/enums/LogLevelEnum';
import { sendDebugEventToWingify } from '../../../../lib/utils/DebuggerServiceUtil';
import { getCurrentUnixTimestamp } from '../../../../lib/utils/FunctionUtil';
import { SettingsModel } from '../../../../lib/models/settings/SettingsModel';
import { WingifyClient } from '../../../../lib/WingifyClient';
import { ServiceContainer } from '../../../../lib/services/ServiceContainer';
import { ApiEnum } from '../../../../lib/enums/ApiEnum';
import { SettingsControlApplyMode } from '../../../../lib/services/PanicModeForcedRefreshControlService';
import { setSettingsAndAddCampaignsToRules } from '../../../../lib/utils/SettingsUtil';
import { SETTINGS_WITH_DIFFERENT_SALT } from '../../../data/Settings';
import * as NetworkUtil from '../../../../lib/utils/NetworkUtil';
import { getUUID } from '../../../../lib/utils/UuidUtil';

jest.mock('../../../../lib/utils/DebuggerServiceUtil', () => ({
  sendDebugEventToWingify: jest.fn(),
}));

jest.mock('../../../../lib/utils/FunctionUtil', () => {
  const actual = jest.requireActual('../../../../lib/utils/FunctionUtil');
  return {
    ...actual,
    getCurrentUnixTimestamp: jest.fn(),
  };
});

const mockedSendDebugEventToWingify = sendDebugEventToWingify as jest.MockedFunction<typeof sendDebugEventToWingify>;
const mockedGetCurrentUnixTimestamp = getCurrentUnixTimestamp as jest.MockedFunction<typeof getCurrentUnixTimestamp>;

/** Fixed "now" used by API tests that depend on a frozen clock. */
const NOW_UNIX_SECONDS = 1_700_000_000;
/** enabledAt from a stage settings payload. It records when the mode was turned on. */
const ENABLED_AT_UNIX_SECONDS = 1_797_398_221;
/** UUID present in the troubleshooting userIds allow-list. */
const LISTED_USER_UUID = 'ABC123USER';
/** UUID not present in the troubleshooting userIds allow-list. */
const UNKNOWN_USER_UUID = 'OTHERUSER';

/**
 * Unit tests for troubleshooting-mode send gating on LogManager.
 * Covers isEnabled, optional userIds filtering, local vs remote logging,
 * feedback-loop safety, and SettingsModel presence checks.
 */
describe('TroubleshootingMode', () => {
  let logManager: LogManager;
  let consoleDebugSpy: jest.SpyInstance;
  let consoleInfoSpy: jest.SpyInstance;

  beforeEach(() => {
    // Reset mocks so each test starts with a clean send/time surface
    jest.clearAllMocks();
    mockedGetCurrentUnixTimestamp.mockReturnValue(NOW_UNIX_SECONDS);
    mockedSendDebugEventToWingify.mockResolvedValue(undefined);

    // Fresh LogManager so injected settings do not leak between tests
    logManager = new LogManager({
      isAlwaysNewInstance: true,
      level: LogLevelEnum.DEBUG,
    });

    // Silence console output while still asserting local print happened
    consoleDebugSpy = jest.spyOn(console, 'debug').mockImplementation(() => undefined);
    consoleInfoSpy = jest.spyOn(console, 'info').mockImplementation(() => undefined);
  });

  afterEach(() => {
    // Restore real console methods so later suites are not affected
    consoleDebugSpy.mockRestore();
    consoleInfoSpy.mockRestore();
  });

  /**
   * Wires LogManager with a settings object that may include troubleshooting config.
   *
   * @param troubleshooting - Optional troubleshooting block from settings; omit to leave the key absent
   * @returns {void}
   */
  function injectTroubleshootingSettings(troubleshooting?: {
    isEnabled?: boolean | null;
    enabledAt?: number | string | null;
    userIds?: string[] | null;
  }): void {
    // Minimal settings document required to build a SettingsModel
    const settingsDocument: Record<string, any> = {
      accountId: 123,
      sdkKey: 'test-sdk-key',
      version: 1,
      features: [],
      campaigns: [],
    };

    // Only attach troubleshooting when the caller explicitly provided a value
    if (troubleshooting !== undefined) {
      settingsDocument.troubleshooting = troubleshooting;
    }

    // Inject via a service-container stub so LogManager can read settings
    const settingsModel = new SettingsModel(settingsDocument as any);
    logManager.injectServiceContainer({
      getSettings: () => settingsModel,
    } as any);
  }

  /**
   * Asserts that at least one remote troubleshooting debug event was attempted.
   *
   * @returns {void}
   */
  function expectDidSend(): void {
    expect(mockedSendDebugEventToWingify).toHaveBeenCalled();
  }

  /**
   * Asserts that no remote troubleshooting debug event was attempted.
   *
   * @returns {void}
   */
  function expectDidNotSend(): void {
    expect(mockedSendDebugEventToWingify).not.toHaveBeenCalled();
  }

  /**
   * Mode on/off is isEnabled. enabledAt does not expire the mode, and a missing
   * userIds list means every user. The previous timeUntil shape must not turn the mode on.
   */
  describe('mode on/off (isEnabled)', () => {
    /**
     * Verifies that a missing troubleshooting object keeps mode off.
     * Without the config block, no remote debug event should be sent.
     */
    it('does not send when troubleshooting object is missing', () => {
      injectTroubleshootingSettings(undefined);

      logManager.infoLog('SETTINGS_FETCH_SUCCESS', {}, { uuid: LISTED_USER_UUID });

      expectDidNotSend();
    });

    /**
     * Verifies that isEnabled false keeps the mode off even when other fields are present.
     */
    it('does not send when isEnabled is false', () => {
      injectTroubleshootingSettings({
        isEnabled: false,
        enabledAt: ENABLED_AT_UNIX_SECONDS,
        userIds: [LISTED_USER_UUID],
      });

      logManager.infoLog('SETTINGS_FETCH_SUCCESS', {}, { uuid: LISTED_USER_UUID });

      expectDidNotSend();
    });

    /**
     * Verifies that a missing isEnabled keeps the mode off.
     * userIds and enabledAt alone are not a switch.
     */
    it('does not send when isEnabled is missing', () => {
      injectTroubleshootingSettings({
        enabledAt: ENABLED_AT_UNIX_SECONDS,
        userIds: [LISTED_USER_UUID],
      });

      logManager.infoLog('SETTINGS_FETCH_SUCCESS', {}, { uuid: LISTED_USER_UUID });

      expectDidNotSend();
    });

    /**
     * Verifies the previous contract does not turn the mode on.
     * timeUntil is not read, so that payload stays local.
     */
    it('does not send for a timeUntil payload', () => {
      injectTroubleshootingSettings({
        userIds: [LISTED_USER_UUID],
        timeUntil: ENABLED_AT_UNIX_SECONDS,
      } as any);

      logManager.infoLog('SETTINGS_FETCH_SUCCESS', {}, { uuid: LISTED_USER_UUID });

      expectDidNotSend();
    });

    /**
     * Verifies the stage payload with no userIds sends for every user.
     * enabledAt is in the past relative to a later clock and still does not expire the mode.
     */
    it('sends when isEnabled is true and userIds is omitted', () => {
      injectTroubleshootingSettings({
        isEnabled: true,
        enabledAt: ENABLED_AT_UNIX_SECONDS,
      });

      logManager.infoLog('SETTINGS_FETCH_SUCCESS', {}, { uuid: LISTED_USER_UUID });

      expectDidSend();
    });

    /**
     * Verifies a listed user sends when isEnabled is true.
     */
    it('sends when isEnabled is true and userIds lists the user', () => {
      injectTroubleshootingSettings({
        isEnabled: true,
        enabledAt: ENABLED_AT_UNIX_SECONDS,
        userIds: [LISTED_USER_UUID],
      });

      logManager.infoLog('SETTINGS_FETCH_SUCCESS', {}, { uuid: LISTED_USER_UUID, an: 'getFlag' });

      expectDidSend();
    });
  });

  /**
   * User filter rules once mode is on: empty list means everyone,
   * non-empty list filters by uuid, and account-level (no uuid) logs
   * skip the list check and still send.
   */
  describe('user filter', () => {
    /**
     * Verifies that an empty userIds list means "send for all users".
     * A concrete uuid should still produce a remote send.
     */
    it('sends for a uuid when userIds is empty', () => {
      // Empty allow-list → no per-user restriction
      injectTroubleshootingSettings({ isEnabled: true, enabledAt: ENABLED_AT_UNIX_SECONDS, userIds: [] });

      logManager.debugLog('API_CALLED', { apiName: 'getFlag' }, { uuid: LISTED_USER_UUID, an: 'getFlag' });

      expectDidSend();
    });

    /**
     * Verifies that a null userIds list is the same as omitting it.
     * The mode stays on for every user.
     */
    it('sends for a uuid when userIds is null', () => {
      injectTroubleshootingSettings({ isEnabled: true, enabledAt: ENABLED_AT_UNIX_SECONDS, userIds: null });

      logManager.debugLog('API_CALLED', { apiName: 'getFlag' }, { uuid: LISTED_USER_UUID, an: 'getFlag' });

      expectDidSend();
    });

    /**
     * Verifies account-level logs (no uuid) still send when userIds is empty.
     * Empty list does not require a user context.
     */
    it('sends with no uuid when userIds is empty', () => {
      // Account-level log with no user context
      injectTroubleshootingSettings({ isEnabled: true, enabledAt: ENABLED_AT_UNIX_SECONDS, userIds: [] });

      logManager.infoLog('SETTINGS_FETCH_SUCCESS', {}, {});

      expectDidSend();
    });

    /**
     * Verifies Case 1: uuid present and listed, with API name.
     * Filter match should allow the remote send.
     */
    it('sends when uuid is listed in userIds', () => {
      // Non-empty allow-list including this user
      injectTroubleshootingSettings({
        isEnabled: true,
        enabledAt: ENABLED_AT_UNIX_SECONDS,
        userIds: [LISTED_USER_UUID],
      });

      logManager.debugLog('API_CALLED', { apiName: 'getFlag' }, { uuid: LISTED_USER_UUID, an: 'getFlag' });

      expectDidSend();
    });

    /**
     * Verifies that an unlisted uuid is filtered out when userIds is non-empty.
     * Mode stays on, but this specific user must not trigger a remote send.
     */
    it('sends when a web visitor id matches the re-hashed userIds value', () => {
      const webVisitorId = 'D7E2EAA667909A2DB8A6371FF0975C2A5';
      const hashedWebVisitorId = getUUID(webVisitorId, '123');
      injectTroubleshootingSettings({
        isEnabled: true,
        enabledAt: ENABLED_AT_UNIX_SECONDS,
        userIds: [hashedWebVisitorId],
      });

      logManager.debugLog('API_CALLED', { apiName: 'getFlag' }, { uuid: webVisitorId, an: 'getFlag' });

      expectDidSend();
    });

    it('does not send a web visitor id when the re-hashed value is not in userIds', () => {
      const webVisitorId = 'D7E2EAA667909A2DB8A6371FF0975C2A5';
      injectTroubleshootingSettings({
        isEnabled: true,
        enabledAt: ENABLED_AT_UNIX_SECONDS,
        userIds: [LISTED_USER_UUID],
      });

      logManager.debugLog('API_CALLED', { apiName: 'getFlag' }, { uuid: webVisitorId, an: 'getFlag' });

      expectDidNotSend();
    });

    it('does not send when uuid is not in userIds', () => {
      // Allow-list does not include the logging user
      injectTroubleshootingSettings({
        isEnabled: true,
        enabledAt: ENABLED_AT_UNIX_SECONDS,
        userIds: [LISTED_USER_UUID],
      });

      logManager.debugLog('API_CALLED', { apiName: 'getFlag' }, { uuid: UNKNOWN_USER_UUID, an: 'getFlag' });

      expectDidNotSend();
    });

    /**
     * Verifies Case 3: logs with no uuid skip the userIds check.
     * Account-level logs still send even when the allow-list is non-empty.
     */
    it('sends with no uuid even when userIds is non-empty (account-level)', () => {
      // Non-empty filter exists, but this log has no user uuid
      injectTroubleshootingSettings({
        isEnabled: true,
        enabledAt: ENABLED_AT_UNIX_SECONDS,
        userIds: [LISTED_USER_UUID],
      });

      // Account-level log → do not apply userIds membership check
      logManager.infoLog('SETTINGS_FETCH_SUCCESS', {}, {});

      expectDidSend();
    });

    /**
     * Verifies Case 2: uuid present, API name absent.
     * Payload must keep the uuid and leave `an` unset.
     */
    it('sends uuid-only logs without an API name when uuid is listed', () => {
      injectTroubleshootingSettings({
        isEnabled: true,
        enabledAt: ENABLED_AT_UNIX_SECONDS,
        userIds: [LISTED_USER_UUID],
      });

      // Listed user, but no API name in metadata
      logManager.infoLog('SETTINGS_FETCH_SUCCESS', {}, { uuid: LISTED_USER_UUID });

      expectDidSend();
      // Inspect the metadata object passed into the send helper
      const eventPayload = mockedSendDebugEventToWingify.mock.calls[0][1];
      expect(eventPayload.uuid).toBe(LISTED_USER_UUID);
      // Caller did not provide `an`, so it must remain undefined
      expect(eventPayload.an).toBeUndefined();
    });

    /**
     * Verifies Case 1 payload preservation: both uuid and API name survive.
     * Neither field should be dropped or rewritten when both are provided.
     */
    it('preserves uuid and API name when both are provided', () => {
      injectTroubleshootingSettings({
        isEnabled: true,
        enabledAt: ENABLED_AT_UNIX_SECONDS,
        userIds: [LISTED_USER_UUID],
      });

      logManager.debugLog('API_CALLED', { apiName: 'getFlag' }, { uuid: LISTED_USER_UUID, an: 'getFlag' });

      expectDidSend();
      // Confirm both fields are forwarded unchanged to the send helper
      const eventPayload = mockedSendDebugEventToWingify.mock.calls[0][1];
      expect(eventPayload.uuid).toBe(LISTED_USER_UUID);
      expect(eventPayload.an).toBe('getFlag');
    });
  });

  /**
   * Local console logging is independent of the remote send gate.
   * Local print always happens; remote send only when troubleshooting allows it.
   */
  describe('local vs remote', () => {
    /**
     * Verifies local print still happens when mode is off.
     * Console output must not depend on troubleshooting being enabled.
     */
    it('always prints locally when mode is off', () => {
      // No troubleshooting config → remote gate closed
      injectTroubleshootingSettings(undefined);

      logManager.infoLog('SETTINGS_FETCH_SUCCESS', {}, { uuid: LISTED_USER_UUID });

      // Local transport still received the message
      expect(consoleInfoSpy).toHaveBeenCalled();
      expectDidNotSend();
    });

    /**
     * Verifies local print still happens when the user filter rejects the log.
     * Filtered users stay local-only; they are not silenced on console.
     */
    it('always prints locally when uuid is not listed', () => {
      injectTroubleshootingSettings({
        isEnabled: true,
        enabledAt: ENABLED_AT_UNIX_SECONDS,
        userIds: [LISTED_USER_UUID],
      });

      // Unlisted user → filter blocks remote send
      logManager.debugLog('API_CALLED', { apiName: 'getFlag' }, { uuid: UNKNOWN_USER_UUID, an: 'getFlag' });

      expect(consoleDebugSpy).toHaveBeenCalled();
      expectDidNotSend();
    });

    /**
     * Verifies both local print and remote send when all gates pass.
     * Successful troubleshooting send must not replace local logging.
     */
    it('prints locally and sends when gate allows', () => {
      injectTroubleshootingSettings({
        isEnabled: true,
        enabledAt: ENABLED_AT_UNIX_SECONDS,
        userIds: [LISTED_USER_UUID],
      });

      logManager.infoLog('SETTINGS_FETCH_SUCCESS', {}, { uuid: LISTED_USER_UUID });

      // Both paths fire: console + remote debug event
      expect(consoleInfoSpy).toHaveBeenCalled();
      expectDidSend();
    });
  });

  /**
   * Safety guards that prevent recursive/feedback sends while a
   * troubleshooting upload is already in progress or for known feedback keys.
   */
  describe('safety guards', () => {
    /**
     * Verifies known feedback-loop log keys never go remote.
     * Queue/network/batch keys fire during send and would recurse if re-sent.
     */
    it('keeps feedback log keys local only', () => {
      // Mode on for everyone so only the key denylist can block send
      injectTroubleshootingSettings({ isEnabled: true, enabledAt: ENABLED_AT_UNIX_SECONDS, userIds: [] });

      // Each of these keys is part of the troubleshooting feedback denylist
      logManager.infoLog('EVENT_QUEUE', {}, {});
      logManager.infoLog('NETWORK_CALL_SUCCESS', {}, {});
      logManager.infoLog('IMPRESSION_BATCH_SUCCESS', {}, {});
      logManager.infoLog('IMPRESSION_BATCH_FAILED', {}, {});
      logManager.infoLog('BATCH_QUEUE_EMPTY', {}, {});
      logManager.debugLog('EVENT_BATCH_BEFORE_FLUSHING', {}, {});
      logManager.infoLog('EVENT_BATCH_After_FLUSHING', {}, {});

      // None of the feedback keys should trigger a remote send
      expectDidNotSend();
    });

    /**
     * Verifies nested logs during an in-progress send stay local.
     * A log emitted inside sendDebugEventToWingify must not start another send.
     */
    it('keeps nested logs local while a troubleshooting send is in progress', () => {
      injectTroubleshootingSettings({
        isEnabled: true,
        enabledAt: ENABLED_AT_UNIX_SECONDS,
        userIds: [LISTED_USER_UUID],
      });

      // While the first send runs, emit another eligible log from inside the mock
      mockedSendDebugEventToWingify.mockImplementation(() => {
        logManager.infoLog('SETTINGS_FETCH_SUCCESS', {}, { uuid: LISTED_USER_UUID });
        return Promise.resolve();
      });

      // Outer log triggers the only allowed remote send
      logManager.debugLog('API_CALLED', { apiName: 'getFlag' }, { uuid: LISTED_USER_UUID, an: 'getFlag' });

      // Nested log must not cause a second send (send-depth guard)
      expect(mockedSendDebugEventToWingify).toHaveBeenCalledTimes(1);
    });
  });

  /**
   * SettingsModel.isTroubleshootingEnabled follows isEnabled.
   * userIds and enabledAt are stored and do not turn the mode on or off.
   */
  describe('SettingsModel isEnabled', () => {
    /**
     * Verifies the stage payload with no userIds reports the mode as on.
     */
    it('isTroubleshootingEnabled is true when isEnabled is true and userIds is omitted', () => {
      const settingsModel = new SettingsModel({
        accountId: 123,
        sdkKey: 'key',
        version: 1,
        features: [],
        campaigns: [],
        troubleshooting: { isEnabled: true, enabledAt: ENABLED_AT_UNIX_SECONDS },
      } as any);

      expect(settingsModel.getTroubleshootingConfig()?.enabledAt).toBe(ENABLED_AT_UNIX_SECONDS);
      expect(settingsModel.isTroubleshootingEnabled()).toBe(true);
    });

    /**
     * Verifies a user list does not change the mode flag.
     * The list is stored for the send filter.
     */
    it('isTroubleshootingEnabled is true when isEnabled is true and userIds is a list', () => {
      const settingsModel = new SettingsModel({
        accountId: 123,
        sdkKey: 'key',
        version: 1,
        features: [],
        campaigns: [],
        troubleshooting: {
          isEnabled: true,
          enabledAt: ENABLED_AT_UNIX_SECONDS,
          userIds: [LISTED_USER_UUID],
        },
      } as any);

      expect(settingsModel.getTroubleshootingConfig()?.userIds).toEqual([LISTED_USER_UUID]);
      expect(settingsModel.isTroubleshootingEnabled()).toBe(true);
    });

    /**
     * Verifies isEnabled false keeps the mode off while still storing the block.
     */
    it('isTroubleshootingEnabled is false when isEnabled is false', () => {
      const settingsModel = new SettingsModel({
        accountId: 123,
        sdkKey: 'key',
        version: 1,
        features: [],
        campaigns: [],
        troubleshooting: { isEnabled: false, enabledAt: ENABLED_AT_UNIX_SECONDS, userIds: null },
      } as any);

      expect(settingsModel.getTroubleshootingConfig()?.userIds).toBeNull();
      expect(settingsModel.isTroubleshootingEnabled()).toBe(false);
    });

    /**
     * Verifies a timeUntil-only block does not enable the mode.
     */
    it('isTroubleshootingEnabled is false for a timeUntil payload', () => {
      const settingsModel = new SettingsModel({
        accountId: 123,
        sdkKey: 'key',
        version: 1,
        features: [],
        campaigns: [],
        troubleshooting: { userIds: [], timeUntil: ENABLED_AT_UNIX_SECONDS },
      } as any);

      expect(settingsModel.isTroubleshootingEnabled()).toBe(false);
    });
  });

  /**
   * User-scoped APIs must stamp uuid on API_CALLED so troubleshooting can apply
   * the userIds filter. Account-level APIs stay uuid-free.
   */
  describe('API_CALLED uuid metadata', () => {
    /** Shared log manager stub used while building settings and asserting API_CALLED metadata. */
    const apiCalledLogManager = {
      info: jest.fn(),
      debug: jest.fn(),
      infoLog: jest.fn(),
      debugLog: jest.fn(),
      errorLog: jest.fn(),
    } as any;

    /** Deterministic uuid returned by the stubbed getUUIDFromContext helper. */
    const STUBBED_USER_UUID = 'stubbed-user-uuid';
    /** Session id used in user-scoped API contexts. */
    const SESSION_ID = 42;

    let apiCalledServiceContainer: ServiceContainer;
    let wingifyClient: WingifyClient;
    let heartbeatSpy: jest.SpyInstance;

    /**
     * Builds a ServiceContainer with settings loaded from the shared test fixture.
     *
     * @returns {ServiceContainer} Container ready for lightweight WingifyClient stubs
     */
    function createApiCalledServiceContainer(): ServiceContainer {
      const settingsClient = { settings: null as any, originalSettings: null as any };
      setSettingsAndAddCampaignsToRules(
        SETTINGS_WITH_DIFFERENT_SALT as any,
        settingsClient as any,
        apiCalledLogManager,
      );

      const serviceContainer = new ServiceContainer({} as any);
      serviceContainer.setSettings(settingsClient.settings);
      serviceContainer.setLogManager(apiCalledLogManager);
      return serviceContainer;
    }

    /**
     * Builds a minimal WingifyClient without running the full constructor.
     *
     * @param serviceContainer - Injected service container
     * @returns {WingifyClient} Lightweight client under test
     */
    function createLightweightClient(serviceContainer: ServiceContainer): WingifyClient {
      const client = Object.create(WingifyClient.prototype) as WingifyClient;
      client.serviceContainer = serviceContainer;
      client.isSettingsValid = true;
      client.isAliasingEnabled = false;
      client.options = { accountId: '123', sdkKey: 'test-sdk-key' } as any;
      jest.spyOn(client as any, 'getUUIDFromContext').mockReturnValue(STUBBED_USER_UUID);
      return client;
    }

    /**
     * Activates panic mode so user APIs exit early after API_CALLED.
     *
     * @param serviceContainer - Container whose panic control should be armed
     * @returns {void}
     */
    function activatePanicMode(serviceContainer: ServiceContainer): void {
      serviceContainer.getPanicModeForcedRefreshControlService().applySettingsControl(
        {
          lastUpdatedOn: '1',
          sdkMetaInfo: { panic: 1700000000 },
        },
        SettingsControlApplyMode.APPLY,
      );
    }

    /**
     * Finds the first API_CALLED debugLog invocation for assertions.
     *
     * @returns {[string, Record<string, any>, Record<string, any>]} Template key, data, and metadata
     */
    function getApiCalledDebugLogArgs(): [string, Record<string, any>, Record<string, any>] {
      const apiCalledInvocation = apiCalledLogManager.debugLog.mock.calls.find(
        (callArguments: any[]) => callArguments[0] === 'API_CALLED',
      );
      expect(apiCalledInvocation).toBeDefined();
      return apiCalledInvocation as [string, Record<string, any>, Record<string, any>];
    }

    beforeEach(() => {
      apiCalledLogManager.info.mockClear();
      apiCalledLogManager.debug.mockClear();
      apiCalledLogManager.infoLog.mockClear();
      apiCalledLogManager.debugLog.mockClear();
      apiCalledLogManager.errorLog.mockClear();
      apiCalledServiceContainer = createApiCalledServiceContainer();
      wingifyClient = createLightweightClient(apiCalledServiceContainer);
      heartbeatSpy = jest.spyOn(NetworkUtil, 'sendPanicCollectHeartbeatRequest').mockResolvedValue(undefined);
    });

    afterEach(() => {
      heartbeatSpy.mockRestore();
    });

    /**
     * Verifies getFlag resolves uuid before API_CALLED and passes it in event metadata.
     */
    it('includes uuid on getFlag API_CALLED', async () => {
      activatePanicMode(apiCalledServiceContainer);

      await wingifyClient.getFlag('feature1', { id: 'user-1', sessionId: SESSION_ID });

      const [, , eventMetadata] = getApiCalledDebugLogArgs();
      expect(eventMetadata).toEqual(
        expect.objectContaining({
          an: ApiEnum.GET_FLAG,
          uuid: STUBBED_USER_UUID,
          sId: SESSION_ID,
        }),
      );
    });

    /**
     * Verifies getFlags resolves uuid before API_CALLED and passes it in event metadata.
     */
    it('includes uuid on getFlags API_CALLED', async () => {
      activatePanicMode(apiCalledServiceContainer);

      await wingifyClient.getFlags(['feature1'], { id: 'user-1', sessionId: SESSION_ID });

      const [, , eventMetadata] = getApiCalledDebugLogArgs();
      expect(eventMetadata).toEqual(
        expect.objectContaining({
          an: ApiEnum.GET_FLAGS,
          uuid: STUBBED_USER_UUID,
          sId: SESSION_ID,
        }),
      );
    });

    /**
     * Verifies trackEvent resolves uuid before API_CALLED when context.id is present.
     */
    it('includes uuid on trackEvent API_CALLED', async () => {
      activatePanicMode(apiCalledServiceContainer);

      await wingifyClient.trackEvent('purchase', { id: 'user-1', sessionId: SESSION_ID }, {});

      const [, , eventMetadata] = getApiCalledDebugLogArgs();
      expect(eventMetadata).toEqual(
        expect.objectContaining({
          an: ApiEnum.TRACK_EVENT,
          uuid: STUBBED_USER_UUID,
          sId: SESSION_ID,
        }),
      );
    });

    /**
     * Verifies setAttribute (attribute map) resolves context and uuid before API_CALLED.
     */
    it('includes uuid on setAttribute API_CALLED', async () => {
      activatePanicMode(apiCalledServiceContainer);

      await wingifyClient.setAttribute({ plan: 'pro' }, { id: 'user-1', sessionId: SESSION_ID });

      const [, , eventMetadata] = getApiCalledDebugLogArgs();
      expect(eventMetadata).toEqual(
        expect.objectContaining({
          an: ApiEnum.SET_ATTRIBUTE,
          uuid: STUBBED_USER_UUID,
          sId: SESSION_ID,
        }),
      );
    });

    /**
     * Verifies setAlias resolves uuid from the user id / context before API_CALLED.
     */
    it('includes uuid on setAlias API_CALLED', async () => {
      // Aliasing stays off so the call returns after API_CALLED without gateway work
      wingifyClient.isAliasingEnabled = false;

      await wingifyClient.setAlias({ id: 'user-1', sessionId: SESSION_ID }, 'alias-1');

      const [, , eventMetadata] = getApiCalledDebugLogArgs();
      expect(eventMetadata).toEqual(
        expect.objectContaining({
          an: ApiEnum.SET_ALIAS,
          uuid: STUBBED_USER_UUID,
          sId: SESSION_ID,
        }),
      );
    });

    /**
     * Verifies account-level flushEvents does not invent a user uuid on API_CALLED.
     */
    it('does not add uuid on flushEvents API_CALLED', async () => {
      await wingifyClient.flushEvents();

      const [, , eventMetadata] = getApiCalledDebugLogArgs();
      expect(eventMetadata).toEqual(expect.objectContaining({ an: ApiEnum.FLUSH_EVENTS }));
      expect(eventMetadata.uuid).toBeUndefined();
    });
  });
});
