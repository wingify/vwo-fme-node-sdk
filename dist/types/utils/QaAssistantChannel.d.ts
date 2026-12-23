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
import { ContextModel } from '../models/user/ContextModel';
export type QaDacdnEvent = {
  type: string;
  name: string;
  time: number;
  payload: Record<string, any>;
};
export type QaUserContextMeta = {
  api: string;
  featureKey?: string;
  featureKeys?: string[];
};
type QaAssistantTarget = {
  postMessage?: (...args: any[]) => void;
};
type QaDacdnServiceContainer = {
  isQaMode?: () => boolean;
};
/**
 * Reads a message sent by the QA panel and returns it with its `type`,
 * so the SDK can decide what the message asks for.
 *
 * The message can contain `type` directly, such as `{ type: "close" }`,
 * or inside `payload`, such as `{ payload: { type: "close" } }`.
 * Returns null if `type` is missing.
 * Before calling this, QaPanelUtil checks that the message came from the QA panel.
 */
export declare function getQaAssistantMessage(data: unknown): Record<string, any> | null;
/** Returns the origin of the QA panel address. Messages are sent only to this origin. */
export declare function getQaAssistantOrigin(): string;
/**
 * Sends one SDK evaluation or log message to the QA panel as `sdk_events`.
 *
 * If the QA panel is not ready, the message is saved in `qaEventBuffer`.
 * The saved messages are sent together later.
 * Errors are ignored so getFlag can continue.
 */
export declare function deliverQaEventToAssistant(payload: Record<string, any>): void;
/**
 * Clears the saved messages and forgets the QA panel window.
 *
 * This runs when QA mode turns off, and in tests,
 * so the next QA session does not show old events.
 */
export declare function clearQaEventBuffer(): void;
/**
 * Sends details of the user from a getFlag or getFlags call to the QA panel.
 *
 * Nothing is sent when QA mode is off. If the QA panel is not ready,
 * each call is saved separately, so the panel can show every evaluation.
 */
export declare function notifyQaUserContext(
  serviceContainer: QaDacdnServiceContainer | null | undefined,
  context: ContextModel | null | undefined,
  meta: QaUserContextMeta,
): void;
/**
 * Sends one message to the QA panel.
 *
 * Returns false when the QA panel is not ready yet, so the caller can save the message.
 * Returns false if sending fails.
 */
export declare function postQaAssistantMessage(data: Record<string, any>): boolean;
/**
 * Shows an outgoing network event in the QA panel as `network_events`.
 *
 * During QA mode, the network request itself is not sent to DaCDN.
 * This function only shows the event in the QA panel.
 * Nothing is sent when QA mode is off.
 */
export declare function notifyQaDacdnEvent(
  serviceContainer: QaDacdnServiceContainer | null | undefined,
  name: string | undefined,
  payload: unknown,
): void;
/**
 * Runs when the QA panel reports that it is ready.
 *
 * Saves the QA panel window, then sends the SDK logs, network events,
 * and user details that were saved while the QA panel was loading.
 */
export declare function startQaAssistantBroadcast(
  frame: {
    contentWindow?: QaAssistantTarget | null;
  } | null,
): void;
export {};
