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
 * Browser-only glue for the Feature Management QA assistant.
 *
 * This file does NOT draw the panel. It:
 * 1. Loads `host-ui.js` from the QA assistant origin (see Constants.QA_HOST_UI_URL).
 * 2. Wires keyboard shortcut (Ctrl+Shift+F+M) and URL flag `wingify_fme_qa_assistant=true`.
 * 3. Talks to the QA iframe via postMessage (close, minimize, force flag settings).
 * 4. Clears cached getFlag storage and toggles `qaClient.setQaMode` on the SDK.
 * 5. Reloads the page on first open and on close so qaMode and polling stay in sync.
 *
 * Called from WingifyClient after init (`installQaPanelShortcut`).
 * `isQaAssistantQueryEnabled` is also used earlier in WingifyBuilder so polling
 * does not start while the URL says QA is on.
 */
import { Constants } from '../constants/index.js';
import { reloadHostPage } from './BrowserReloadUtil.js';
import { getQaAccountFlags, postCurrentQaAccountFlags } from './QaAccountFlagsUtil.js';
import { getQaAssistantMessage, getQaAssistantOrigin, startQaAssistantBroadcast } from './QaAssistantChannel.js';
import { handleQaUpdateSettingsMessage, QA_RESET_SETTINGS_TYPE, QA_UPDATE_SETTINGS_TYPE, } from './QaSettingsOverrideUtil.js';
// Message `type` values sent from the QA iframe to this host page.
const QA_CLOSE_TYPE = 'close';
const QA_MINIMIZE_TYPE = 'minimize';
// URL query name: ?wingify_fme_qa_assistant=true means "QA session active after reload".
const QA_ASSISTANT_QUERY = 'wingify_fme_qa_assistant';
// DOM id on the <script> tag that loads the external host UI bundle.
const QA_HOST_UI_SCRIPT_ID = 'wingify-fme-qa-host-ui';
// If this element exists, VWO Web Testing QA is on the page — we must not open FME QA at the same time.
const WEB_QA_CONTAINER_ID = 'wingify-qaa-container';
const WEB_QA_ENABLED_ALERT = 'Only one QA Assistant can be open at a time. Close the Web Experimentation QA Assistant to open the Feature Management QA Assistant.';
// --- Module state (one host page, one QA session) ---
let shortcutInstalled = false;
/** WingifyClient (or test double) — used for setQaMode and reading accountId/sdkKey for storage keys. */
let qaClient = null;
/**
 * The QA assistant iframe element. We only accept postMessage from this frame's contentWindow,
 * not from every window that shares the QA origin.
 */
let qaAssistantFrame = null;
/** Tracks which physical keys are down so we can detect F+M or Q+A chords (order of keydown does not matter). */
const pressedKeys = new Set();
/** After a chord fires once, ignore key repeat until the chord is fully released. */
let chordHeld = false;
/** Shared promise so multiple open/toggle calls do not inject host-ui.js twice. */
let hostUiLoadPromise = null;
/** Appends `?timestamp=<ms>` (or `&timestamp=`) so QA assets bypass cache on each load. */
function withQaUrlTimestamp(url) {
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}timestamp=${Date.now()}`;
}
/**
 * Whether the current page URL requests QA mode (`wingify_fme_qa_assistant=true`).
 *
 * Used before the panel exists: WingifyBuilder / WingifyClient turn on qaMode from this flag
 * so settings polling stays off on load. Returns false on Node (no window).
 */
export function isQaAssistantQueryEnabled() {
    try {
        if (typeof window === 'undefined') {
            return false;
        }
        return new URLSearchParams(window.location.search).get(QA_ASSISTANT_QUERY)?.toLowerCase() === 'true';
    }
    catch {
        return false;
    }
}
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
export function installQaPanelShortcut(client) {
    if (client) {
        qaClient = client;
    }
    if (typeof window === 'undefined' || typeof document === 'undefined') {
        return;
    }
    exposeQaHostBridge();
    if (!shortcutInstalled) {
        try {
            window.addEventListener('keydown', onQaShortcut, true);
            window.addEventListener('keyup', onQaShortcutKeyup, true);
            window.addEventListener('blur', resetQaChord);
            window.addEventListener('popstate', applyQaAssistantQuery);
            window.addEventListener('message', onQaAssistantMessage);
            shortcutInstalled = true;
        }
        catch {
            return;
        }
    }
    try {
        applyQaAssistantQuery();
    }
    catch {
        // URL open failed; listeners above remain active.
    }
}
/**
 * Publishes the host bridge object that host-ui.js reads when it mounts the panel/iframe.
 *
 * Flow when the iframe finishes loading:
 * - Remember `frame` for postMessage verification.
 * - `startQaAssistantBroadcast`: flush buffered SDK/network events into the iframe.
 * - `postCurrentQaAccountFlags`: send the flag catalog built while qaMode was on.
 */
function exposeQaHostBridge() {
    if (typeof window === 'undefined') {
        return;
    }
    window.__WINGIFY_FME_QA_HOST__ = {
        getAssistantUrl: () => withQaUrlTimestamp(Constants.QA_ASSISTANT_URL),
        getEnv: () => getQaAccountFlags()?.env || 'Prod',
        onFrameReady: (frame) => {
            qaAssistantFrame = frame;
            try {
                startQaAssistantBroadcast(frame);
                postCurrentQaAccountFlags();
            }
            catch {
                // Panel should still render even if the first data push fails.
            }
        },
        clearAssistantFrame: () => {
            qaAssistantFrame = null;
        },
    };
}
/** Returns host-ui API if the script already ran; otherwise null. */
function getInstalledQaHostUi() {
    try {
        return typeof window !== 'undefined' ? window.__WINGIFY_FME_QA_UI__ || null : null;
    }
    catch {
        return null;
    }
}
/**
 * Ensures host-ui.js is on the page and `__WINGIFY_FME_QA_UI__` exists.
 *
 * - If UI already installed (preload/tests), resolves immediately.
 * - Otherwise appends one async <script src={QA_HOST_UI_URL}>.
 * - Reuses the same in-flight promise for concurrent callers.
 * - On load error, removes the script tag and resolves null so the caller can turn qaMode off.
 */
function ensureQaHostUi() {
    const installed = getInstalledQaHostUi();
    if (installed) {
        return Promise.resolve(installed);
    }
    if (hostUiLoadPromise) {
        return hostUiLoadPromise;
    }
    hostUiLoadPromise = new Promise((resolve) => {
        try {
            if (typeof document === 'undefined') {
                resolve(null);
                return;
            }
            const existingScript = document.getElementById(QA_HOST_UI_SCRIPT_ID);
            if (existingScript) {
                const already = getInstalledQaHostUi();
                if (already) {
                    resolve(already);
                    return;
                }
                // Script tag present but UI never registered — likely a failed load; remove and try again.
                try {
                    existingScript.remove();
                }
                catch {
                    hostUiLoadPromise = null;
                    resolve(null);
                    return;
                }
            }
            const script = document.createElement('script');
            script.id = QA_HOST_UI_SCRIPT_ID;
            script.async = true;
            script.src = withQaUrlTimestamp(Constants.QA_HOST_UI_URL);
            script.onload = () => {
                resolve(getInstalledQaHostUi());
            };
            script.onerror = () => {
                try {
                    script.remove();
                }
                catch {
                    // Ignore remove errors; still resolve null below.
                }
                hostUiLoadPromise = null;
                resolve(null);
            };
            const parent = document.head || document.documentElement || document.body;
            if (!parent) {
                hostUiLoadPromise = null;
                resolve(null);
                return;
            }
            parent.appendChild(script);
        }
        catch {
            hostUiLoadPromise = null;
            resolve(null);
        }
    });
    return hostUiLoadPromise;
}
/**
 * Run `run(ui)` when host UI is ready. If UI is already on the page, runs synchronously.
 * If script load fails, calls `onMissing` (e.g. revert qaMode).
 */
function withQaHostUi(run, onMissing) {
    const installed = getInstalledQaHostUi();
    if (installed) {
        run(installed);
        return;
    }
    void ensureQaHostUi()
        .then((ui) => {
        if (ui) {
            run(ui);
            return;
        }
        onMissing?.();
    })
        .catch(() => {
        onMissing?.();
    });
}
/**
 * Validates an incoming `message` event from the QA iframe.
 *
 * Rejects unless:
 * 1. `event.origin` matches the QA assistant URL origin, and
 * 2. `event.source` is exactly our saved iframe's contentWindow.
 *
 * Then parses `event.data` into a `{ type, ... }` object via QaAssistantChannel.
 */
function getTrustedQaMessage(event) {
    try {
        if (event?.origin !== getQaAssistantOrigin()) {
            return null;
        }
        const expectedSource = qaAssistantFrame?.contentWindow;
        if (!expectedSource || event.source !== expectedSource) {
            return null;
        }
        return getQaAssistantMessage(event.data);
    }
    catch {
        return null;
    }
}
/** Routes trusted iframe messages to close, minimize, or settings override handlers. */
function onQaAssistantMessage(event) {
    try {
        const message = getTrustedQaMessage(event);
        if (!message) {
            return;
        }
        switch (message.type) {
            case QA_CLOSE_TYPE:
                closeQaPanel();
                return;
            case QA_MINIMIZE_TYPE:
                minimizeQaPanel();
                return;
            case QA_UPDATE_SETTINGS_TYPE:
            case QA_RESET_SETTINGS_TYPE:
                handleQaUpdateSettingsMessage(message, qaClient);
                return;
            default:
                return;
        }
    }
    catch {
        // Malformed messages from the iframe must not break the host app.
    }
}
/**
 * Keyboard handler (capture phase) for QA shortcuts.
 *
 * FME QA: Ctrl+Shift+F+M → toggle FME panel (preventDefault so the browser does not handle F/M).
 * Web QA: Ctrl/Cmd+Shift+Q+A → if FME QA is on, close it (do not preventDefault — Web QA needs Q+A).
 */
function onQaShortcut(event) {
    pressedKeys.add(event.code);
    if (event.repeat || chordHeld) {
        return;
    }
    if (isFmeQaShortcut(event)) {
        chordHeld = true;
        event.preventDefault();
        event.stopPropagation();
        toggleQaPanel();
        return;
    }
    if (isWebQaShortcut(event)) {
        chordHeld = true;
        closeFmeQaIfEnabled();
    }
}
/** Drop released keys; allow the next chord once F+M or Q+A is no longer held. */
function onQaShortcutKeyup(event) {
    pressedKeys.delete(event.code);
    if (!isFmeQaShortcut(event) && !isWebQaShortcut(event)) {
        chordHeld = false;
    }
}
/** User switched tabs/windows — forget partial chords. */
function resetQaChord() {
    pressedKeys.clear();
    chordHeld = false;
}
/** Feature Management QA chord: F and M held together with Ctrl+Shift (not Cmd/Alt). */
function isFmeQaShortcut(event) {
    return (pressedKeys.has('KeyF') &&
        pressedKeys.has('KeyM') &&
        event.shiftKey &&
        event.ctrlKey &&
        !event.metaKey &&
        !event.altKey);
}
/** Web Testing QA chord: Q and A with Shift and Ctrl or Cmd. */
function isWebQaShortcut(event) {
    return (pressedKeys.has('KeyQ') &&
        pressedKeys.has('KeyA') &&
        event.shiftKey &&
        (event.ctrlKey || event.metaKey) &&
        !event.altKey);
}
function isWebQaAssistantEnabled() {
    try {
        return typeof document !== 'undefined' && !!document.getElementById(WEB_QA_CONTAINER_ID);
    }
    catch {
        return false;
    }
}
/** True if FME QA is requested by URL or the host UI reports open/minimized/mounted. */
function isFmeQaEnabled() {
    try {
        if (isQaAssistantQueryEnabled()) {
            return true;
        }
        const ui = getInstalledQaHostUi();
        return Boolean(ui?.isOpen() || ui?.isMinimized() || ui?.hasPanel());
    }
    catch {
        return false;
    }
}
function alertWebQaEnabled() {
    try {
        window.alert(WEB_QA_ENABLED_ALERT);
    }
    catch {
        // Ignore if alert is blocked.
    }
}
/** Web QA shortcut while FME QA is active → run the same close path as the panel close button. */
function closeFmeQaIfEnabled() {
    if (!isFmeQaEnabled()) {
        return;
    }
    closeQaPanel();
}
/**
 * Sync panel open/close with the URL query (also run on browser back/forward via popstate).
 *
 * `true` → open panel (skipped if Web QA container is on the page).
 * `false` → full close flow (storage clear + reload without query).
 */
function applyQaAssistantQuery() {
    const value = new URLSearchParams(window.location.search).get(QA_ASSISTANT_QUERY)?.toLowerCase();
    if (value === 'true') {
        if (isWebQaAssistantEnabled()) {
            return;
        }
        openQaPanel();
    }
    else if (value === 'false') {
        closeQaPanel();
    }
}
/**
 * Ctrl+Shift+F+M toggle logic:
 *
 * - Panel open → close (clear storage, drop URL flag, reload).
 * - Panel minimized → expand only (no reload).
 * - Panel not built yet → set URL flag, open, reload so the next page load enables qaMode
 *   in WingifyBuilder before polling starts, and sticky getFlag cache is cleared on first open.
 *
 * Blocked with alert if Web Testing QA is already on the page.
 */
function toggleQaPanel() {
    const installed = getInstalledQaHostUi();
    if (installed?.isOpen()) {
        closeQaPanel();
        return;
    }
    if (isWebQaAssistantEnabled()) {
        alertWebQaEnabled();
        return;
    }
    withQaHostUi((ui) => {
        if (ui.isOpen()) {
            closeQaPanel();
            return;
        }
        if (ui.isMinimized()) {
            expandQaPanel();
            return;
        }
        setQaAssistantQuery(true);
        openQaPanel();
        reloadHostPage();
    });
}
/**
 * Fallback when close triggers reload but the user cancels navigation (beforeunload).
 *
 * closeQaPanel does not call setQaMode(false) before reload (avoids racing in-flight getFlag).
 * If reload never happens, turn qaMode off after 250ms so polling and network are not stuck off.
 * Timer is cleared on pagehide when reload succeeds.
 */
let qaCloseReloadWatchTimer = null;
function watchQaCloseReload() {
    try {
        if (qaCloseReloadWatchTimer != null) {
            window.clearTimeout(qaCloseReloadWatchTimer);
            qaCloseReloadWatchTimer = null;
        }
        const onPageHide = () => {
            if (qaCloseReloadWatchTimer != null) {
                window.clearTimeout(qaCloseReloadWatchTimer);
                qaCloseReloadWatchTimer = null;
            }
        };
        window.addEventListener('pagehide', onPageHide, { once: true });
        qaCloseReloadWatchTimer = window.setTimeout(() => {
            qaCloseReloadWatchTimer = null;
            qaClient?.setQaMode?.(false);
        }, 250);
    }
    catch {
        qaClient?.setQaMode?.(false);
    }
}
/**
 * localStorage/sessionStorage keys where the SDK stores per-user getFlag decisions.
 * Default key shape matches BrowserStorageConnector: fme_{accountId}_{base64(sdkKey)}.
 */
function getQaDecisionStorageKeys() {
    const keys = [];
    const options = qaClient?.options;
    const accountId = options?.accountId ?? qaClient?.originalSettings?.accountId;
    const sdkKey = options?.sdkKey;
    if (accountId != null && sdkKey) {
        try {
            keys.push(`${Constants.PRODUCT_NAME}_${accountId}_${btoa(String(sdkKey))}`);
        }
        catch {
            // Invalid sdkKey for btoa — skip default key only.
        }
    }
    const customKey = options?.browserConfig?.clientStorage?.key ?? options?.clientStorage?.key;
    if (customKey) {
        keys.push(customKey);
    }
    return keys;
}
function removeBrowserStorageItem(key) {
    if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(key);
    }
    if (typeof sessionStorage !== 'undefined') {
        sessionStorage.removeItem(key);
    }
}
/**
 * Remove cached getFlag decisions so QA re-runs the full evaluation pipeline.
 *
 * - Always clears decision keys from getQaDecisionStorageKeys().
 * - Also clears QA force override key unless `preserveOverride` is true (first open / reload
 *   while keeping a forced flag from localStorage).
 * - Does not delete settings cache (vwo_fme_settings) or unrelated app keys.
 */
function clearQaLocalStorage(preserveOverride = false) {
    try {
        const keys = [...getQaDecisionStorageKeys()];
        if (!preserveOverride) {
            keys.push(Constants.QA_SETTINGS_OVERRIDE_STORAGE_KEY);
        }
        for (const key of keys) {
            removeBrowserStorageItem(key);
        }
    }
    catch {
        // Storage APIs can throw in private mode; open/close must still proceed.
    }
}
function minimizeQaPanel() {
    withQaHostUi((ui) => {
        ui.minimize();
    });
}
function expandQaPanel() {
    withQaHostUi((ui) => {
        setQaAssistantQuery(true);
        ui.expand();
    });
}
/**
 * User closed QA: hide UI, drop URL flag, wipe decision + override storage, reload.
 *
 * WingifyClient.setQaMode(false) runs after reload (or via watchQaCloseReload if reload is blocked),
 * not here — calling it before reload could restore server settings while getFlag is still running.
 */
function closeQaPanel() {
    const ui = getInstalledQaHostUi();
    if (ui) {
        ui.closeVisual();
    }
    else {
        qaAssistantFrame = null;
    }
    setQaAssistantQuery(false);
    clearQaLocalStorage();
    watchQaCloseReload();
    reloadHostPage();
}
/** Update `?wingify_fme_qa_assistant=` in the address bar without navigating (history.replaceState). */
function setQaAssistantQuery(open) {
    try {
        const url = new URL(window.location.href);
        if (open) {
            url.searchParams.set(QA_ASSISTANT_QUERY, 'true');
        }
        else {
            url.searchParams.delete(QA_ASSISTANT_QUERY);
        }
        if (url.href !== window.location.href) {
            window.history.replaceState(window.history.state, '', url.toString());
        }
    }
    catch {
        // Invalid base URL — skip silently.
    }
}
/**
 * Show the QA panel (load host UI if needed).
 *
 * First time (`!ui.hasPanel()`):
 * - Clear sticky getFlag cache but keep saved force override (`preserveOverride`).
 * - `setQaMode(true)` on the client → stop polling, mirror network to panel, skip storage in getFlag.
 *
 * Repeat calls (e.g. after minimize): only `ui.open()` — qaMode already on.
 *
 * If host-ui.js fails to load but the URL flag is set, call `setQaMode(false)` so the SDK is not
 * left with polling off and no panel (Builder may have turned qaMode on from the URL alone).
 */
function openQaPanel() {
    withQaHostUi((ui) => {
        if (!ui.hasPanel()) {
            clearQaLocalStorage(true);
            qaClient?.setQaMode?.(true);
        }
        setQaAssistantQuery(true);
        ui.open();
    }, () => {
        if (isQaAssistantQueryEnabled()) {
            qaClient?.setQaMode?.(false);
        }
    });
}
//# sourceMappingURL=QaPanelUtil.js.map