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
import { QaOverrideClient } from './QaSettingsOverrideUtil';
/** Methods on `window.__WINGIFY_FME_QA_UI__` — set by the loaded host-ui.js script. */
type QaHostUi = {
  open: () => void;
  minimize: () => void;
  expand: () => void;
  closeVisual: () => void;
  isOpen: () => boolean;
  isMinimized: () => boolean;
  hasPanel: () => boolean;
};
/** Methods we expose on `window.__WINGIFY_FME_QA_HOST__` for host-ui.js to call back into the SDK page. */
type QaHostBridge = {
  getAssistantUrl: () => string;
  getEnv: () => string;
  onFrameReady: (frame: HTMLIFrameElement) => void;
  clearAssistantFrame: () => void;
};
declare global {
  interface Window {
    __WINGIFY_FME_QA_HOST__?: QaHostBridge;
    __WINGIFY_FME_QA_UI__?: QaHostUi;
  }
}
/**
 * Whether the current page URL requests QA mode (`wingify_fme_qa_assistant=true`).
 *
 * Used before the panel exists: WingifyBuilder / WingifyClient turn on qaMode from this flag
 * so settings polling stays off on load. Returns false on Node (no window).
 */
export declare function isQaAssistantQueryEnabled(): boolean;
/**
 * Entry point from WingifyClient: attach listeners and open the panel if the URL asks for it.
 *
 * - Saves `client` for setQaMode and settings override handling.
 * - Registers shortcut, popstate, and iframe message listeners (once).
 * - Exposes `window.__WINGIFY_FME_QA_HOST__` for the injected UI.
 * - Calls `applyQaAssistantQuery()` so bookmarked `?wingify_fme_qa_assistant=true` opens QA on load.
 *
 * No-op when `window` / `document` are missing (server-side SDK).
 */
export declare function installQaPanelShortcut(client?: QaOverrideClient): void;
export {};
