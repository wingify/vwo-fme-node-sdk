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

import { getDebuggerEventPayload } from '../../../lib/utils/NetworkUtil';
import { getUUID } from '../../../lib/utils/UuidUtil';
import { getCurrentUnixTimestamp } from '../../../lib/utils/FunctionUtil';
import { SettingsService } from '../../../lib/services/SettingsService';

jest.mock('../../../lib/utils/FunctionUtil', () => {
  const actual = jest.requireActual('../../../lib/utils/FunctionUtil');
  return {
    ...actual,
    getCurrentUnixTimestamp: jest.fn(),
    getCurrentUnixTimestampInMillis: jest.fn(() => 1_700_000_000_000),
  };
});

const mockedGetCurrentUnixTimestamp = getCurrentUnixTimestamp as jest.MockedFunction<typeof getCurrentUnixTimestamp>;

/** Account id used when building the stub SettingsService. */
const ACCOUNT_ID = 123;
/** SDK key used when building the stub SettingsService. */
const SDK_KEY = 'test-sdk-key';
/** Fixed unix seconds returned by the mocked clock. */
const NOW_UNIX_SECONDS = 1_700_000_000;
/** Concrete user uuid supplied by callers that already have a real user. */
const REAL_USER_UUID = 'REALUSERUUID';

/**
 * Unit tests for getDebuggerEventPayload.
 * Covers account-level uuid fallback, real-user uuid preservation,
 * API name (`an`) presence/absence, and session id (`sId`) defaults.
 */
describe('getDebuggerEventPayload', () => {
  let settingsService: SettingsService;

  beforeEach(() => {
    // Reset mocks so clock and call counts stay isolated per test
    jest.clearAllMocks();
    mockedGetCurrentUnixTimestamp.mockReturnValue(NOW_UNIX_SECONDS);

    // Minimal SettingsService surface needed by payload construction
    settingsService = {
      accountId: ACCOUNT_ID,
      sdkKey: SDK_KEY,
    } as SettingsService;
  });

  /**
   * Verifies Case 3 uuid fallback for account-level logs.
   * When uuid is missing, payload must use getUUID(accountId_sdkKey, accountId)
   * for both visitor id and vwoMeta.uuid.
   */
  it('generates account-level uuid with getUUID(accountId_sdkKey, accountId) when uuid is missing', () => {
    // Expected account-level identity derived from accountId + sdkKey
    const expectedUuid = getUUID(`${ACCOUNT_ID}_${SDK_KEY}`, String(ACCOUNT_ID));

    // No uuid in event props → payload builder must synthesize one
    const payload = getDebuggerEventPayload(settingsService, {
      msg_t: 'SETTINGS_FETCH_SUCCESS',
      msg: 'Settings fetched',
      lt: 'info',
      cg: 'troubleshooting',
    });

    // Visitor id and vwoMeta.uuid must both carry the generated account-level uuid
    expect(payload.d.visId).toBe(expectedUuid);
    expect(payload.d.event.props.vwoMeta.uuid).toBe(expectedUuid);
  });

  /**
   * Verifies that a caller-provided user uuid is kept as-is.
   * Real user identity must not be replaced by the account-level fallback.
   */
  it('keeps a real user uuid when provided', () => {
    // Explicit user uuid in the event props
    const payload = getDebuggerEventPayload(settingsService, {
      uuid: REAL_USER_UUID,
      msg_t: 'API_CALLED',
      msg: 'API called',
      lt: 'debug',
      cg: 'troubleshooting',
    });

    // Both visitor id and vwoMeta.uuid must preserve the real user uuid
    expect(payload.d.visId).toBe(REAL_USER_UUID);
    expect(payload.d.event.props.vwoMeta.uuid).toBe(REAL_USER_UUID);
  });

  /**
   * Verifies that API name (`an`) is left unset when the caller omits it.
   * Payload construction must not invent a fallback event/API name.
   */
  it('leaves API name unset when an is not provided', () => {
    // Event props intentionally omit `an`
    const payload = getDebuggerEventPayload(settingsService, {
      msg_t: 'SETTINGS_FETCH_SUCCESS',
      msg: 'Settings fetched',
      lt: 'info',
      cg: 'troubleshooting',
    });

    // `an` must remain undefined rather than receiving a default
    expect(payload.d.event.props.vwoMeta.an).toBeUndefined();
  });

  /**
   * Verifies that a provided API name (`an`) is preserved on vwoMeta.
   * When both `an` and uuid are present, neither field should be rewritten.
   */
  it('preserves API name when an is provided', () => {
    // Caller supplies both a real uuid and an API name
    const payload = getDebuggerEventPayload(settingsService, {
      uuid: REAL_USER_UUID,
      an: 'getFlag',
      msg_t: 'API_CALLED',
      msg: 'API called',
      lt: 'debug',
      cg: 'troubleshooting',
    });

    // API name and uuid must both survive into vwoMeta unchanged
    expect(payload.d.event.props.vwoMeta.an).toBe('getFlag');
    expect(payload.d.event.props.vwoMeta.uuid).toBe(REAL_USER_UUID);
  });

  /**
   * Verifies session id defaulting when `sId` is missing.
   * Payload must use the current unix timestamp for both sessionId and vwoMeta.sId.
   */
  it('uses current unix time as session id when sId is missing', () => {
    // No sId in event props → clock value becomes the session id
    const payload = getDebuggerEventPayload(settingsService, {
      msg_t: 'SETTINGS_FETCH_SUCCESS',
      msg: 'Settings fetched',
      lt: 'info',
      cg: 'troubleshooting',
    });

    // Top-level session and vwoMeta.sId must both equal the mocked "now"
    expect(payload.d.sessionId).toBe(NOW_UNIX_SECONDS);
    expect(payload.d.event.props.vwoMeta.sId).toBe(NOW_UNIX_SECONDS);
  });

  /**
   * Verifies that an explicit session id is preserved.
   * A caller-provided `sId` must win over the current-time default.
   */
  it('preserves provided session id', () => {
    // Distinct past session id so it cannot collide with the mocked clock
    const providedSessionId = 1_650_000_000;

    const payload = getDebuggerEventPayload(settingsService, {
      uuid: REAL_USER_UUID,
      sId: providedSessionId,
      msg_t: 'API_CALLED',
      msg: 'API called',
      lt: 'debug',
      cg: 'troubleshooting',
    });

    // Both sessionId and vwoMeta.sId must keep the caller-provided value
    expect(payload.d.sessionId).toBe(providedSessionId);
    expect(payload.d.event.props.vwoMeta.sId).toBe(providedSessionId);
  });
});
