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

import { BrowserStorageConnector } from '../../../../lib/packages/storage/connectors/BrowserStorageConnector';
import { LogManager } from '../../../../lib/packages/logger/core/LogManager';
import { LogLevelEnum } from '../../../../lib/packages/logger/enums/LogLevelEnum';
import { StorageService } from '../../../../lib/services/StorageService';
import { SettingsModel } from '../../../../lib/models/settings/SettingsModel';
import { ContextModel } from '../../../../lib/models/user/ContextModel';
import { sendDebugEventToWingify } from '../../../../lib/utils/DebuggerServiceUtil';
import { getUUID, resolveUserUuid } from '../../../../lib/utils/UuidUtil';

jest.mock('../../../../lib/utils/DebuggerServiceUtil', () => ({
  sendDebugEventToWingify: jest.fn(),
}));

const mockedSendDebugEventToWingify = sendDebugEventToWingify as jest.MockedFunction<typeof sendDebugEventToWingify>;

const ACCOUNT_ID = '20001895';
const SDK_KEY = 'test-sdk-key';
const FEATURE_KEY = 'checkoutFlow';
const LISTED_USER_ID = 'user1';
const OTHER_USER_ID = 'user2';
const WEB_VISITOR_ID = 'D7E2EAA667909A2DB8A6371FF0975C2A5';
const ENABLED_AT_UNIX_SECONDS = 1797398221;

/**
 * Browser storage logs must follow the troubleshooting userIds list.
 * Settings are mocked. Storage itself stays in memory.
 */
describe('Storage troubleshooting logs', () => {
  let memoryStorage: Record<string, string>;
  let logManager: LogManager;
  let storageService: StorageService;
  let settingsModel: SettingsModel;
  let consoleInfoSpy: jest.SpyInstance;

  const listedUserUuid = getUUID(LISTED_USER_ID, ACCOUNT_ID);
  const otherUserUuid = getUUID(OTHER_USER_ID, ACCOUNT_ID);

  beforeEach(() => {
    jest.clearAllMocks();
    mockedSendDebugEventToWingify.mockResolvedValue(undefined);
    memoryStorage = {};
    consoleInfoSpy = jest.spyOn(console, 'info').mockImplementation(() => undefined);
    jest.spyOn(console, 'debug').mockImplementation(() => undefined);
  });

  afterEach(() => {
    consoleInfoSpy.mockRestore();
    jest.restoreAllMocks();
  });

  /**
   * Builds settings, a browser storage connector, and a storage service.
   *
   * @param troubleshooting - Mocked troubleshooting block. Omit to leave the key absent.
   */
  function setupStorage(troubleshooting?: {
    isEnabled?: boolean;
    enabledAt?: number;
    userIds?: string[] | null;
  }): void {
    const settingsDocument: Record<string, any> = {
      accountId: ACCOUNT_ID,
      sdkKey: SDK_KEY,
      version: 1,
      features: [],
      campaigns: [],
    };

    if (troubleshooting !== undefined) {
      settingsDocument.troubleshooting = troubleshooting;
    }

    settingsModel = new SettingsModel(settingsDocument as any);
    logManager = new LogManager({
      isAlwaysNewInstance: true,
      level: LogLevelEnum.DEBUG,
    });

    const storageProvider = {
      getItem: (key: string) => memoryStorage[key] ?? null,
      setItem: (key: string, value: string) => {
        memoryStorage[key] = value;
      },
    } as Storage;

    const browserStorageConnector = new BrowserStorageConnector(
      { provider: storageProvider, key: 'test_storage_key' },
      'test_storage_key',
      logManager,
    );

    const serviceContainer = {
      getSettings: () => settingsModel,
      getSettingsService: () => ({ accountId: ACCOUNT_ID }),
      getStorageConnector: () => browserStorageConnector,
      getLogManager: () => logManager,
    };

    logManager.injectServiceContainer(serviceContainer as any);
    storageService = new StorageService(serviceContainer as any);
  }

  /**
   * Builds a context for one user id.
   *
   * @param userId - Raw context id.
   * @returns Context model used by storage reads.
   */
  function buildContext(userId: string): ContextModel {
    return new ContextModel().modelFromDictionary({ id: userId }, { accountId: ACCOUNT_ID, sdkKey: SDK_KEY } as any);
  }

  /**
   * Returns uploaded troubleshooting payloads whose message key matches.
   *
   * @param messageTemplateKey - Storage log key.
   * @returns Matching debug event payloads.
   */
  function uploadedStorageLogs(messageTemplateKey: string): Record<string, any>[] {
    return mockedSendDebugEventToWingify.mock.calls
      .map((call) => call[1] as Record<string, any>)
      .filter((payload) => payload?.msg_t === messageTemplateKey);
  }

  it('does not upload storage logs when troubleshooting is off', async () => {
    setupStorage({ isEnabled: false, enabledAt: ENABLED_AT_UNIX_SECONDS, userIds: [listedUserUuid] });

    await storageService.getDataInStorage(FEATURE_KEY, buildContext(OTHER_USER_ID));
    await storageService.setDataInStorage({ featureKey: FEATURE_KEY, userId: OTHER_USER_ID });

    expect(uploadedStorageLogs('RETRIEVED_DATA_FROM_STORAGE')).toHaveLength(0);
    expect(uploadedStorageLogs('STORED_DATA_IN_STORAGE')).toHaveLength(0);
    expect(consoleInfoSpy).toHaveBeenCalled();
  });

  it('uploads storage logs for every user when userIds is omitted', async () => {
    setupStorage({ isEnabled: true, enabledAt: ENABLED_AT_UNIX_SECONDS });

    await storageService.getDataInStorage(FEATURE_KEY, buildContext(OTHER_USER_ID));
    await storageService.setDataInStorage({ featureKey: FEATURE_KEY, userId: OTHER_USER_ID });

    expect(uploadedStorageLogs('RETRIEVED_DATA_FROM_STORAGE')).toHaveLength(1);
    expect(uploadedStorageLogs('STORED_DATA_IN_STORAGE')).toHaveLength(1);
  });

  it('uploads storage logs when the user is in userIds', async () => {
    setupStorage({
      isEnabled: true,
      enabledAt: ENABLED_AT_UNIX_SECONDS,
      userIds: [listedUserUuid],
    });

    await storageService.getDataInStorage(FEATURE_KEY, buildContext(LISTED_USER_ID));
    await storageService.setDataInStorage({ featureKey: FEATURE_KEY, userId: LISTED_USER_ID });

    const retrievedLogs = uploadedStorageLogs('RETRIEVED_DATA_FROM_STORAGE');
    const storedLogs = uploadedStorageLogs('STORED_DATA_IN_STORAGE');
    expect(retrievedLogs).toHaveLength(1);
    expect(storedLogs).toHaveLength(1);
    expect(retrievedLogs[0].uuid).toBe(listedUserUuid);
    expect(storedLogs[0].uuid).toBe(listedUserUuid);
  });

  it('does not upload storage logs when the user is not in userIds', async () => {
    setupStorage({
      isEnabled: true,
      enabledAt: ENABLED_AT_UNIX_SECONDS,
      userIds: [listedUserUuid],
    });

    await storageService.getDataInStorage(FEATURE_KEY, buildContext(OTHER_USER_ID));
    await storageService.setDataInStorage({ featureKey: FEATURE_KEY, userId: OTHER_USER_ID });

    expect(uploadedStorageLogs('RETRIEVED_DATA_FROM_STORAGE')).toHaveLength(0);
    expect(uploadedStorageLogs('STORED_DATA_IN_STORAGE')).toHaveLength(0);
    // The log still prints locally for the user who is not in the list.
    expect(consoleInfoSpy).toHaveBeenCalled();
  });

  it('still uploads an account-level log when userIds is set', async () => {
    setupStorage({
      isEnabled: true,
      enabledAt: ENABLED_AT_UNIX_SECONDS,
      userIds: [listedUserUuid],
    });

    logManager.infoLog('SETTINGS_FETCH_SUCCESS', {}, {});

    expect(mockedSendDebugEventToWingify).toHaveBeenCalled();
    expect(uploadedStorageLogs('RETRIEVED_DATA_FROM_STORAGE')).toHaveLength(0);
  });

  it('uses a web visitor id as the uuid and filters it with userIds', async () => {
    setupStorage({
      isEnabled: true,
      enabledAt: ENABLED_AT_UNIX_SECONDS,
      userIds: [WEB_VISITOR_ID],
    });

    await storageService.getDataInStorage(FEATURE_KEY, buildContext(WEB_VISITOR_ID));
    await storageService.setDataInStorage({ featureKey: FEATURE_KEY, userId: WEB_VISITOR_ID });

    const retrievedLogs = uploadedStorageLogs('RETRIEVED_DATA_FROM_STORAGE');
    expect(retrievedLogs).toHaveLength(1);
    expect(retrievedLogs[0].uuid).toBe(WEB_VISITOR_ID);

    mockedSendDebugEventToWingify.mockClear();
    await storageService.getDataInStorage(FEATURE_KEY, buildContext(OTHER_USER_ID));
    expect(uploadedStorageLogs('RETRIEVED_DATA_FROM_STORAGE')).toHaveLength(0);
  });

  it('hashes a web visitor id when web connectivity is off', async () => {
    const hashedWebVisitorUuid = getUUID(WEB_VISITOR_ID, ACCOUNT_ID);
    setupStorage({
      isEnabled: true,
      enabledAt: ENABLED_AT_UNIX_SECONDS,
      userIds: [hashedWebVisitorUuid],
    });
    // SettingsModel keeps this flag only when it is true, so force the off state the API also checks.
    jest.spyOn(settingsModel, 'getIsWebConnectivityEnabled').mockReturnValue(false);

    await storageService.getDataInStorage(FEATURE_KEY, buildContext(WEB_VISITOR_ID));

    const retrievedLogs = uploadedStorageLogs('RETRIEVED_DATA_FROM_STORAGE');
    expect(retrievedLogs).toHaveLength(1);
    expect(retrievedLogs[0].uuid).toBe(hashedWebVisitorUuid);
    expect(resolveUserUuid(WEB_VISITOR_ID, ACCOUNT_ID, false)).toBe(hashedWebVisitorUuid);
  });

  it('does not write the uuid into local storage', async () => {
    setupStorage({
      isEnabled: true,
      enabledAt: ENABLED_AT_UNIX_SECONDS,
      userIds: [listedUserUuid],
    });

    await storageService.setDataInStorage({ featureKey: FEATURE_KEY, userId: LISTED_USER_ID, rolloutId: '1' });

    const storedDocument = JSON.parse(memoryStorage.test_storage_key);
    const storedRow = storedDocument[`${FEATURE_KEY}_${LISTED_USER_ID}`];
    expect(storedRow.userId).toBe(LISTED_USER_ID);
    expect(storedRow.uuid).toBeUndefined();
    expect(otherUserUuid).not.toBe(listedUserUuid);
  });
});
