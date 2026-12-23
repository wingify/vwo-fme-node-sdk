"use strict";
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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isQaAssistantQueryEnabled = isQaAssistantQueryEnabled;
exports.installQaPanelShortcut = installQaPanelShortcut;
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
var constants_1 = require("../constants");
var BrowserReloadUtil_1 = require("./BrowserReloadUtil");
var QaAccountFlagsUtil_1 = require("./QaAccountFlagsUtil");
var QaAssistantChannel_1 = require("./QaAssistantChannel");
var QaSettingsOverrideUtil_1 = require("./QaSettingsOverrideUtil");
// Message `type` values sent from the QA iframe to this host page.
var QA_CLOSE_TYPE = 'close';
var QA_MINIMIZE_TYPE = 'minimize';
// URL query name: ?wingify_fme_qa_assistant=true means "QA session active after reload".
var QA_ASSISTANT_QUERY = 'wingify_fme_qa_assistant';
// DOM id on the <script> tag that loads the external host UI bundle.
var QA_HOST_UI_SCRIPT_ID = 'wingify-fme-qa-host-ui';
// If this element exists, VWO Web Testing QA is on the page — we must not open FME QA at the same time.
var WEB_QA_CONTAINER_ID = 'wingify-qaa-container';
var WEB_QA_ENABLED_ALERT = 'Only one QA Assistant can be open at a time. Close the Web Experimentation QA Assistant to open the Feature Management QA Assistant.';
// --- Module state (one host page, one QA session) ---
var shortcutInstalled = false;
/** WingifyClient (or test double) — used for setQaMode and reading accountId/sdkKey for storage keys. */
var qaClient = null;
/**
 * The QA assistant iframe element. We only accept postMessage from this frame's contentWindow,
 * not from every window that shares the QA origin.
 */
var qaAssistantFrame = null;
/** Tracks which physical keys are down so we can detect F+M or Q+A chords (order of keydown does not matter). */
var pressedKeys = new Set();
/** After a chord fires once, ignore key repeat until the chord is fully released. */
var chordHeld = false;
/** Shared promise so multiple open/toggle calls do not inject host-ui.js twice. */
var hostUiLoadPromise = null;
/** Appends `?timestamp=<ms>` (or `&timestamp=`) so QA assets bypass cache on each load. */
function withQaUrlTimestamp(url) {
    var separator = url.includes('?') ? '&' : '?';
    return "".concat(url).concat(separator, "timestamp=").concat(Date.now());
}
/**
 * Whether the current page URL requests QA mode (`wingify_fme_qa_assistant=true`).
 *
 * Used before the panel exists: WingifyBuilder / WingifyClient turn on qaMode from this flag
 * so settings polling stays off on load. Returns false on Node (no window).
 */
function isQaAssistantQueryEnabled() {
    var _a;
    try {
        if (typeof window === 'undefined') {
            return false;
        }
        return ((_a = new URLSearchParams(window.location.search).get(QA_ASSISTANT_QUERY)) === null || _a === void 0 ? void 0 : _a.toLowerCase()) === 'true';
    }
    catch (_b) {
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
function installQaPanelShortcut(client) {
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
        catch (_a) {
            return;
        }
    }
    try {
        applyQaAssistantQuery();
    }
    catch (_b) {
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
        getAssistantUrl: function () { return withQaUrlTimestamp(constants_1.Constants.QA_ASSISTANT_URL); },
        getEnv: function () { var _a; return ((_a = (0, QaAccountFlagsUtil_1.getQaAccountFlags)()) === null || _a === void 0 ? void 0 : _a.env) || 'Prod'; },
        onFrameReady: function (frame) {
            qaAssistantFrame = frame;
            try {
                (0, QaAssistantChannel_1.startQaAssistantBroadcast)(frame);
                (0, QaAccountFlagsUtil_1.postCurrentQaAccountFlags)();
            }
            catch (_a) {
                // Panel should still render even if the first data push fails.
            }
        },
        clearAssistantFrame: function () {
            qaAssistantFrame = null;
        },
    };
}
/** Returns host-ui API if the script already ran; otherwise null. */
function getInstalledQaHostUi() {
    try {
        return typeof window !== 'undefined' ? window.__WINGIFY_FME_QA_UI__ || null : null;
    }
    catch (_a) {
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
    var installed = getInstalledQaHostUi();
    if (installed) {
        return Promise.resolve(installed);
    }
    if (hostUiLoadPromise) {
        return hostUiLoadPromise;
    }
    hostUiLoadPromise = new Promise(function (resolve) {
        try {
            if (typeof document === 'undefined') {
                resolve(null);
                return;
            }
            var existingScript = document.getElementById(QA_HOST_UI_SCRIPT_ID);
            if (existingScript) {
                var already = getInstalledQaHostUi();
                if (already) {
                    resolve(already);
                    return;
                }
                // Script tag present but UI never registered — likely a failed load; remove and try again.
                try {
                    existingScript.remove();
                }
                catch (_a) {
                    hostUiLoadPromise = null;
                    resolve(null);
                    return;
                }
            }
            var script_1 = document.createElement('script');
            script_1.id = QA_HOST_UI_SCRIPT_ID;
            script_1.async = true;
            script_1.src = withQaUrlTimestamp(constants_1.Constants.QA_HOST_UI_URL);
            script_1.onload = function () {
                resolve(getInstalledQaHostUi());
            };
            script_1.onerror = function () {
                try {
                    script_1.remove();
                }
                catch (_a) {
                    // Ignore remove errors; still resolve null below.
                }
                hostUiLoadPromise = null;
                resolve(null);
            };
            var parent_1 = document.head || document.documentElement || document.body;
            if (!parent_1) {
                hostUiLoadPromise = null;
                resolve(null);
                return;
            }
            parent_1.appendChild(script_1);
        }
        catch (_b) {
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
    var installed = getInstalledQaHostUi();
    if (installed) {
        run(installed);
        return;
    }
    void ensureQaHostUi()
        .then(function (ui) {
        if (ui) {
            run(ui);
            return;
        }
        onMissing === null || onMissing === void 0 ? void 0 : onMissing();
    })
        .catch(function () {
        onMissing === null || onMissing === void 0 ? void 0 : onMissing();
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
        if ((event === null || event === void 0 ? void 0 : event.origin) !== (0, QaAssistantChannel_1.getQaAssistantOrigin)()) {
            return null;
        }
        var expectedSource = qaAssistantFrame === null || qaAssistantFrame === void 0 ? void 0 : qaAssistantFrame.contentWindow;
        if (!expectedSource || event.source !== expectedSource) {
            return null;
        }
        return (0, QaAssistantChannel_1.getQaAssistantMessage)(event.data);
    }
    catch (_a) {
        return null;
    }
}
/** Routes trusted iframe messages to close, minimize, or settings override handlers. */
function onQaAssistantMessage(event) {
    try {
        var message = getTrustedQaMessage(event);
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
            case QaSettingsOverrideUtil_1.QA_UPDATE_SETTINGS_TYPE:
            case QaSettingsOverrideUtil_1.QA_RESET_SETTINGS_TYPE:
                (0, QaSettingsOverrideUtil_1.handleQaUpdateSettingsMessage)(message, qaClient);
                return;
            default:
                return;
        }
    }
    catch (_a) {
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
    catch (_a) {
        return false;
    }
}
/** True if FME QA is requested by URL or the host UI reports open/minimized/mounted. */
function isFmeQaEnabled() {
    try {
        if (isQaAssistantQueryEnabled()) {
            return true;
        }
        var ui = getInstalledQaHostUi();
        return Boolean((ui === null || ui === void 0 ? void 0 : ui.isOpen()) || (ui === null || ui === void 0 ? void 0 : ui.isMinimized()) || (ui === null || ui === void 0 ? void 0 : ui.hasPanel()));
    }
    catch (_a) {
        return false;
    }
}
function alertWebQaEnabled() {
    try {
        window.alert(WEB_QA_ENABLED_ALERT);
    }
    catch (_a) {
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
    var _a;
    var value = (_a = new URLSearchParams(window.location.search).get(QA_ASSISTANT_QUERY)) === null || _a === void 0 ? void 0 : _a.toLowerCase();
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
    var installed = getInstalledQaHostUi();
    if (installed === null || installed === void 0 ? void 0 : installed.isOpen()) {
        closeQaPanel();
        return;
    }
    if (isWebQaAssistantEnabled()) {
        alertWebQaEnabled();
        return;
    }
    withQaHostUi(function (ui) {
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
        (0, BrowserReloadUtil_1.reloadHostPage)();
    });
}
/**
 * Fallback when close triggers reload but the user cancels navigation (beforeunload).
 *
 * closeQaPanel does not call setQaMode(false) before reload (avoids racing in-flight getFlag).
 * If reload never happens, turn qaMode off after 250ms so polling and network are not stuck off.
 * Timer is cleared on pagehide when reload succeeds.
 */
var qaCloseReloadWatchTimer = null;
function watchQaCloseReload() {
    var _a;
    try {
        if (qaCloseReloadWatchTimer != null) {
            window.clearTimeout(qaCloseReloadWatchTimer);
            qaCloseReloadWatchTimer = null;
        }
        var onPageHide = function () {
            if (qaCloseReloadWatchTimer != null) {
                window.clearTimeout(qaCloseReloadWatchTimer);
                qaCloseReloadWatchTimer = null;
            }
        };
        window.addEventListener('pagehide', onPageHide, { once: true });
        qaCloseReloadWatchTimer = window.setTimeout(function () {
            var _a;
            qaCloseReloadWatchTimer = null;
            (_a = qaClient === null || qaClient === void 0 ? void 0 : qaClient.setQaMode) === null || _a === void 0 ? void 0 : _a.call(qaClient, false);
        }, 250);
    }
    catch (_b) {
        (_a = qaClient === null || qaClient === void 0 ? void 0 : qaClient.setQaMode) === null || _a === void 0 ? void 0 : _a.call(qaClient, false);
    }
}
/**
 * localStorage/sessionStorage keys where the SDK stores per-user getFlag decisions.
 * Default key shape matches BrowserStorageConnector: fme_{accountId}_{base64(sdkKey)}.
 */
function getQaDecisionStorageKeys() {
    var _a, _b, _c, _d, _e, _f;
    var keys = [];
    var options = qaClient === null || qaClient === void 0 ? void 0 : qaClient.options;
    var accountId = (_a = options === null || options === void 0 ? void 0 : options.accountId) !== null && _a !== void 0 ? _a : (_b = qaClient === null || qaClient === void 0 ? void 0 : qaClient.originalSettings) === null || _b === void 0 ? void 0 : _b.accountId;
    var sdkKey = options === null || options === void 0 ? void 0 : options.sdkKey;
    if (accountId != null && sdkKey) {
        try {
            keys.push("".concat(constants_1.Constants.PRODUCT_NAME, "_").concat(accountId, "_").concat(btoa(String(sdkKey))));
        }
        catch (_g) {
            // Invalid sdkKey for btoa — skip default key only.
        }
    }
    var customKey = (_e = (_d = (_c = options === null || options === void 0 ? void 0 : options.browserConfig) === null || _c === void 0 ? void 0 : _c.clientStorage) === null || _d === void 0 ? void 0 : _d.key) !== null && _e !== void 0 ? _e : (_f = options === null || options === void 0 ? void 0 : options.clientStorage) === null || _f === void 0 ? void 0 : _f.key;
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
function clearQaLocalStorage(preserveOverride) {
    if (preserveOverride === void 0) { preserveOverride = false; }
    try {
        var keys = __spreadArray([], getQaDecisionStorageKeys(), true);
        if (!preserveOverride) {
            keys.push(constants_1.Constants.QA_SETTINGS_OVERRIDE_STORAGE_KEY);
        }
        for (var _i = 0, keys_1 = keys; _i < keys_1.length; _i++) {
            var key = keys_1[_i];
            removeBrowserStorageItem(key);
        }
    }
    catch (_a) {
        // Storage APIs can throw in private mode; open/close must still proceed.
    }
}
function minimizeQaPanel() {
    withQaHostUi(function (ui) {
        ui.minimize();
    });
}
function expandQaPanel() {
    withQaHostUi(function (ui) {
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
    var ui = getInstalledQaHostUi();
    if (ui) {
        ui.closeVisual();
    }
    else {
        qaAssistantFrame = null;
    }
    setQaAssistantQuery(false);
    clearQaLocalStorage();
    watchQaCloseReload();
    (0, BrowserReloadUtil_1.reloadHostPage)();
}
/** Update `?wingify_fme_qa_assistant=` in the address bar without navigating (history.replaceState). */
function setQaAssistantQuery(open) {
    try {
        var url = new URL(window.location.href);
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
    catch (_a) {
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
    withQaHostUi(function (ui) {
        var _a;
        if (!ui.hasPanel()) {
            clearQaLocalStorage(true);
            (_a = qaClient === null || qaClient === void 0 ? void 0 : qaClient.setQaMode) === null || _a === void 0 ? void 0 : _a.call(qaClient, true);
        }
        setQaAssistantQuery(true);
        ui.open();
    }, function () {
        var _a;
        if (isQaAssistantQueryEnabled()) {
            (_a = qaClient === null || qaClient === void 0 ? void 0 : qaClient.setQaMode) === null || _a === void 0 ? void 0 : _a.call(qaClient, false);
        }
    });
}
//# sourceMappingURL=QaPanelUtil.js.map