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
import { LogManager } from '../packages/logger';
import { ServiceContainer } from './ServiceContainer';
export interface BatchConfig {
  isEdgeEnvironment?: boolean;
  requestTimeInterval?: number;
  eventsPerRequest?: number;
  flushCallback?: (error: Error | null, data: Record<string, any>) => void;
  accountId?: number;
}
export declare class BatchEventsQueue {
  private queue;
  private timer;
  private requestTimeInterval;
  private eventsPerRequest;
  private flushCallback;
  private accountId;
  private isEdgeEnvironment;
  private logManager;
  private serviceContainer;
  /**
   * Constructor for the BatchEventsQueue
   * @param config - The configuration for the batch events queue
   */
  constructor(config: BatchConfig, logManager: LogManager);
  injectServiceContainer(serviceContainer: ServiceContainer): void;
  /**
   * Enqueues an event
   * @param payload - The event to enqueue
   */
  enqueue(payload: Record<string, any>): void;
  /**
   * Flushes the queue
   * @param manual - Whether the flush is manual or not
   */
  flush(manual?: boolean): Promise<Record<string, any>>;
  /**
   * Creates a new batch timer
   */
  private createNewBatchTimer;
  /**
   * Clears the request timer
   */
  private clearRequestTimer;
  /**
   * Drops queued events without sending them and cancels the batch timer.
   * Called as soon as panic latches from off to on so a later flushEvents cannot
   * transmit events that were queued before panic (TTS-3132).
   *
   * @returns Number of events discarded
   */
  discardQueuedEvents(): number;
  /**
   * Reads the API name, user UUID, and session id already stored on a queued event.
   * @param payload - The event payload about to be queued.
   * @returns The real API name when the event belongs to one, plus the user fields for the log.
   */
  private getQueuedEventLogDetails;
  /**
   * Flushes the queue and clears the timer.
   * @returns The flush result from the batch dispatcher.
   */
  flushAndClearTimer(): Promise<Record<string, any>>;
}
export default BatchEventsQueue;
