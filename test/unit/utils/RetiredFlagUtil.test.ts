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
 * Unit tests for RetiredFlagUtil helpers used by getFlag / trackEvent
 * to decide whether FEATURE_NOT_FOUND / EVENT_NOT_FOUND should be sent to dacdn.
 */

import { SettingsModel } from '../../../lib/models/settings/SettingsModel';
import { isEventFromRetiredFlag, isFeatureFlagRetired } from '../../../lib/utils/RetiredFlagUtil';

/**
 * Builds a SettingsModel with the given retiredFlagKeys payload.
 *
 * @param retiredFlagKeys - Retired flags map, empty object, or undefined to omit the field
 * @returns SettingsModel instance for retired-flag util tests
 */
function createSettingsWithRetiredFlags(retiredFlagKeys?: Record<string, Array<string>>): SettingsModel {
  const settingsJson: Record<string, any> = {
    accountId: 1228469,
    sdkKey: 'test-sdk-key',
    version: 1,
    campaigns: [],
    features: [],
  };

  // Omit the field entirely when undefined so we can test backward compatibility
  if (retiredFlagKeys !== undefined) {
    settingsJson.retiredFlagKeys = retiredFlagKeys;
  }

  return new SettingsModel(settingsJson as any);
}

describe('RetiredFlagUtil', () => {
  /** Shared fixture: two retired flags with overlapping events, one with no events. */
  const retiredFlagKeys = {
    flagR1: ['retiredEvent1', 'retiredEvent2'],
    flagR2: ['retiredEvent2', 'retiredEvent3'],
    flagR3: [],
  };

  describe('isFeatureFlagRetired', () => {
    it('returns true when feature key is present in retiredFlagKeys', () => {
      const settings = createSettingsWithRetiredFlags(retiredFlagKeys);

      // flagR3 has an empty event list but is still a retired flag key
      expect(isFeatureFlagRetired('flagR1', settings)).toBe(true);
      expect(isFeatureFlagRetired('flagR3', settings)).toBe(true);
    });

    it('returns false when feature key is not present in retiredFlagKeys', () => {
      const settings = createSettingsWithRetiredFlags(retiredFlagKeys);

      expect(isFeatureFlagRetired('unknownFlag', settings)).toBe(false);
      expect(isFeatureFlagRetired('navigationChanges', settings)).toBe(false);
    });

    it('returns false when retiredFlagKeys is missing', () => {
      // Old settings payloads without the field must not suppress errors
      const settings = createSettingsWithRetiredFlags(undefined);

      expect(isFeatureFlagRetired('flagR1', settings)).toBe(false);
    });

    it('returns false when retiredFlagKeys is an empty object', () => {
      const settings = createSettingsWithRetiredFlags({});

      expect(isFeatureFlagRetired('flagR1', settings)).toBe(false);
    });

    it('returns false when feature key is not a string', () => {
      const settings = createSettingsWithRetiredFlags(retiredFlagKeys);

      expect(isFeatureFlagRetired(null as any, settings)).toBe(false);
      expect(isFeatureFlagRetired(123 as any, settings)).toBe(false);
    });
  });

  describe('isEventFromRetiredFlag', () => {
    it('returns true when event belongs to a retired flag', () => {
      const settings = createSettingsWithRetiredFlags(retiredFlagKeys);

      expect(isEventFromRetiredFlag('retiredEvent1', settings)).toBe(true);
      expect(isEventFromRetiredFlag('retiredEvent3', settings)).toBe(true);
    });

    it('returns true when event belongs to multiple retired flags', () => {
      const settings = createSettingsWithRetiredFlags(retiredFlagKeys);

      // retiredEvent2 is listed under both flagR1 and flagR2
      expect(isEventFromRetiredFlag('retiredEvent2', settings)).toBe(true);
    });

    it('returns false when event is not listed under any retired flag', () => {
      const settings = createSettingsWithRetiredFlags(retiredFlagKeys);

      expect(isEventFromRetiredFlag('unknownEvent', settings)).toBe(false);
      expect(isEventFromRetiredFlag('e1', settings)).toBe(false);
    });

    it('returns false when retiredFlagKeys is missing', () => {
      const settings = createSettingsWithRetiredFlags(undefined);

      expect(isEventFromRetiredFlag('retiredEvent1', settings)).toBe(false);
    });

    it('returns false when retiredFlagKeys is an empty object', () => {
      const settings = createSettingsWithRetiredFlags({});

      expect(isEventFromRetiredFlag('retiredEvent1', settings)).toBe(false);
    });

    it('returns false when event name is not a string', () => {
      const settings = createSettingsWithRetiredFlags(retiredFlagKeys);

      expect(isEventFromRetiredFlag(null as any, settings)).toBe(false);
      expect(isEventFromRetiredFlag(123 as any, settings)).toBe(false);
    });
  });
});
