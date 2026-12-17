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

import { SettingsModel } from '../../../lib/models/settings/SettingsModel';

describe('SettingsModel', () => {
  describe('getIsTrackingUsageEnabled', () => {
    it('should return false when isMAU is omitted from settings JSON', () => {
      const json = { accountId: 1, version: 1 } as any;
      const parsed = new SettingsModel(json);

      expect(parsed.getIsTrackingUsageEnabled()).toBeFalsy();
    });

    it('should return true when isMAU is explicitly true in settings JSON', () => {
      const enabledJson = { isMAU: true } as any;
      const enabled = new SettingsModel(enabledJson);

      expect(enabled.getIsTrackingUsageEnabled()).toBeTruthy();
    });
  });

  /**
   * Validates parsing of settings.retiredFlagKeys into:
   * - getRetiredFlagKeys(): raw mapping
   * - getRetiredFlagKeyNames(): flat list of retired flag keys
   * - getRetiredEventNames(): flattened event names (may include duplicates)
   */
  describe('retiredFlagKeys', () => {
    const retiredFlagKeys = {
      flagR1: ['retiredEvent1', 'retiredEvent2'],
      flagR2: ['retiredEvent2', 'retiredEvent3'],
      flagR3: [],
    };

    it('returns empty values when retiredFlagKeys is omitted', () => {
      const settings = new SettingsModel({ accountId: 1, version: 1 } as any);

      expect(settings.getRetiredFlagKeys()).toEqual({});
      expect(settings.getRetiredFlagKeyNames()).toEqual([]);
      expect(settings.getRetiredEventNames()).toEqual([]);
    });

    it('returns empty values when retiredFlagKeys is an empty object', () => {
      const settings = new SettingsModel({ accountId: 1, version: 1, retiredFlagKeys: {} } as any);

      expect(settings.getRetiredFlagKeys()).toEqual({});
      expect(settings.getRetiredFlagKeyNames()).toEqual([]);
      expect(settings.getRetiredEventNames()).toEqual([]);
    });

    it('parses retiredFlagKeys and exposes flag keys and event names', () => {
      const settings = new SettingsModel({
        accountId: 1,
        version: 1,
        retiredFlagKeys,
      } as any);

      expect(settings.getRetiredFlagKeys()).toEqual(retiredFlagKeys);
      expect(settings.getRetiredFlagKeyNames()).toEqual(['flagR1', 'flagR2', 'flagR3']);
      // retiredEvent2 appears under both flagR1 and flagR2, so it is listed twice
      expect(settings.getRetiredEventNames()).toEqual([
        'retiredEvent1',
        'retiredEvent2',
        'retiredEvent2',
        'retiredEvent3',
      ]);
    });

    it('skips malformed retiredFlagKeys event values instead of throwing', () => {
      const settings = new SettingsModel({
        accountId: 1,
        version: 1,
        retiredFlagKeys: {
          flagR1: ['retiredEvent1'],
          flagR2: 123,
          flagR3: null,
        },
      } as any);

      expect(settings.getRetiredFlagKeyNames()).toEqual(['flagR1', 'flagR2', 'flagR3']);
      expect(settings.getRetiredEventNames()).toEqual(['retiredEvent1']);
    });

    it('ignores non-object retiredFlagKeys payloads', () => {
      const settings = new SettingsModel({ accountId: 1, version: 1, retiredFlagKeys: [] } as any);

      expect(settings.getRetiredFlagKeys()).toEqual({});
      expect(settings.getRetiredFlagKeyNames()).toEqual([]);
    });
  });
});
