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

import { SettingsModel } from '../models/settings/SettingsModel';
import { isObject, isString } from './DataTypeUtil';

/**
 * Checks if a feature flag key is in the retired flags list.
 * Used to suppress FEATURE_NOT_FOUND errors for intentionally retired flags.
 *
 * @param featureKey - The feature flag key to check
 * @param settings - The settings model containing retired flags configuration
 * @returns {boolean} True if the flag is retired, false otherwise
 */
export function isFeatureFlagRetired(featureKey: string, settings: SettingsModel): boolean {
  // Reject non-string keys early
  if (!isString(featureKey)) {
    return false;
  }

  // get retired flag key names from settings (always returns an object)
  const retiredFlagKeysMapping = settings?.getRetiredFlagKeys?.() ?? {};

  // Absent or invalid mapping means nothing is retired
  if (!isObject(retiredFlagKeysMapping)) {
    return false;
  }

  // Presence of the key on the map marks the flag as intentionally retired
  const hasRetiredFlagKey = Object.prototype.hasOwnProperty.call(retiredFlagKeysMapping, featureKey);
  return hasRetiredFlagKey;
}

/**
 * Checks if an event name belongs to any retired feature flag.
 * Used to suppress EVENT_NOT_FOUND errors for events from retired flags.
 *
 * @param eventName - The event name to check
 * @param settings - The settings model containing retired flags configuration
 * @returns {boolean} True if the event belongs to a retired flag, false otherwise
 */
export function isEventFromRetiredFlag(eventName: string, settings: SettingsModel): boolean {
  // Reject non-string event names early
  if (!isString(eventName)) {
    return false;
  }

  // Flattened list of all events attached to retired flags
  const retiredEventNames: string[] = settings?.getRetiredEventNames?.() ?? [];

  // Match against events collected from valid event arrays on the mapping
  const isRetiredEvent = retiredEventNames.includes(eventName);
  return isRetiredEvent;
}
