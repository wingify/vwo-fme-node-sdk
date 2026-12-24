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

import { SdkStatusCodeEnum } from '../enums/SdkStatusCodeEnum';

/** Callback from init() options. It receives init and shutdown lifecycle updates. */
export type SdkStatusCallback = (status: SdkStatusCodeEnum) => void;

/**
 * Call onStatus with this status.
 * Do nothing if there is no callback, or if this status is unknown.
 * If the callback throws, init and shutdown still continue.
 */
export function notifySdkStatus(onStatus: SdkStatusCallback | undefined, statusCode: SdkStatusCodeEnum): void {
  if (typeof onStatus !== 'function') {
    return;
  }
  if (!Object.values(SdkStatusCodeEnum).includes(statusCode)) {
    return;
  }
  try {
    onStatus(statusCode);
  } catch {
    // If the callback throws, init and shutdown still continue.
  }
}
