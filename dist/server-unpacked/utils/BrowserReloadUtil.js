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
Object.defineProperty(exports, "__esModule", { value: true });
exports.reloadHostPage = reloadHostPage;
/**
 * Reloads the host page after QA open, close, force, or reset.
 *
 * Reload is how qaMode, polling, and getFlag storage stay in sync.
 * Safe on Node (no window): does nothing. Never throws.
 */
function reloadHostPage() {
    var _a;
    try {
        if (typeof window !== 'undefined' && typeof ((_a = window.location) === null || _a === void 0 ? void 0 : _a.reload) === 'function') {
            window.location.reload();
            return;
        }
        if (typeof location !== 'undefined' && typeof location.reload === 'function') {
            location.reload();
        }
    }
    catch (_b) {
        // A failed reload must not break the caller.
    }
}
//# sourceMappingURL=BrowserReloadUtil.js.map