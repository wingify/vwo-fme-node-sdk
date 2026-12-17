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
/**
 * Checks if a feature flag key is in the retired flags list.
 * Used to suppress FEATURE_NOT_FOUND errors for intentionally retired flags.
 *
 * @param featureKey - The feature flag key to check
 * @param settings - The settings model containing retired flags configuration
 * @returns {boolean} True if the flag is retired, false otherwise
 */
export declare function isFeatureFlagRetired(featureKey: string, settings: SettingsModel): boolean;
/**
 * Checks if an event name belongs to any retired feature flag.
 * Used to suppress EVENT_NOT_FOUND errors for events from retired flags.
 *
 * @param eventName - The event name to check
 * @param settings - The settings model containing retired flags configuration
 * @returns {boolean} True if the event belongs to a retired flag, false otherwise
 */
export declare function isEventFromRetiredFlag(eventName: string, settings: SettingsModel): boolean;
