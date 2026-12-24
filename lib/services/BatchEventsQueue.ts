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

import { Constants } from '../constants';
import { ApiEnum } from '../enums/ApiEnum';
import { EventEnum } from '../enums/EventEnum';
import { isNumber, isFunction, isBoolean, isObject, isString } from '../utils/DataTypeUtil';
import { LogManager } from '../packages/logger';
import BatchEventsDispatcher from '../utils/BatchEventsDispatcher';
import { ServiceContainer } from './ServiceContainer';
import { SDKMetaUtil } from '../utils/SDKMetaUtil';
import { notifyQaDacdnEvent } from '../utils/QaAssistantChannel';

export interface BatchConfig {
  isEdgeEnvironment?: boolean;
  requestTimeInterval?: number;
  eventsPerRequest?: number;
  flushCallback?: (error: Error | null, data: Record<string, any>) => void;
  accountId?: number;
}

export class BatchEventsQueue {
  private queue: Record<string, any>[] = [];
  private timer: NodeJS.Timeout | null = null;
  private requestTimeInterval: number;
  private eventsPerRequest: number;
  private flushCallback: (error: Error | null, data: Record<string, any>) => void;
  private accountId: number;
  private isEdgeEnvironment: boolean = false;
  private logManager: LogManager;
  private serviceContainer: ServiceContainer;

  /**
   * Constructor for the BatchEventsQueue
   * @param config - The configuration for the batch events queue
   */
  constructor(config: BatchConfig = {}, logManager: LogManager) {
    this.logManager = logManager;
    if (isBoolean(config.isEdgeEnvironment)) {
      this.isEdgeEnvironment = config.isEdgeEnvironment;
    }
    if (isNumber(config.requestTimeInterval) && config.requestTimeInterval >= 1) {
      this.requestTimeInterval = config.requestTimeInterval;
    } else {
      this.requestTimeInterval = Constants.DEFAULT_REQUEST_TIME_INTERVAL;
      if (!this.isEdgeEnvironment) {
        this.logManager.infoLog(
          'EVENT_BATCH_DEFAULTS',
          {
            parameter: 'requestTimeInterval',
            minLimit: 0,
            defaultValue: this.requestTimeInterval.toString(),
          },
          {},
        );
      }
    }

    if (
      isNumber(config.eventsPerRequest) &&
      config.eventsPerRequest > 0 &&
      config.eventsPerRequest <= Constants.MAX_EVENTS_PER_REQUEST
    ) {
      this.eventsPerRequest = config.eventsPerRequest;
    } else if (config.eventsPerRequest > Constants.MAX_EVENTS_PER_REQUEST) {
      this.eventsPerRequest = Constants.MAX_EVENTS_PER_REQUEST;
      this.logManager.infoLog(
        'EVENT_BATCH_MAX_LIMIT',
        {
          parameter: 'eventsPerRequest',
          maxLimit: Constants.MAX_EVENTS_PER_REQUEST.toString(),
        },
        {},
      );
    } else {
      this.eventsPerRequest = Constants.DEFAULT_EVENTS_PER_REQUEST;
      this.logManager.infoLog(
        'EVENT_BATCH_DEFAULTS',
        {
          parameter: 'eventsPerRequest',
          minLimit: 0,
          defaultValue: this.eventsPerRequest.toString(),
        },
        {},
      );
    }

    this.flushCallback = isFunction(config.flushCallback) ? config.flushCallback : () => {};
    this.accountId = config.accountId;
    return this;
  }

  injectServiceContainer(serviceContainer: ServiceContainer): void {
    this.serviceContainer = serviceContainer;
  }
  /**
   * Enqueues an event
   * @param payload - The event to enqueue
   */
  public enqueue(payload: Record<string, any>): void {
    // Block enqueue while panic mode is active — the event must not be queued or dispatched.
    const queuedEventDetails = this.getQueuedEventLogDetails(payload);

    if (this.serviceContainer?.getPanicModeForcedRefreshControlService()?.isPanicModeActivated()) {
      this.logManager.infoLog(
        'API_BLOCKED_BY_PANIC_MODE',
        { apiName: queuedEventDetails.apiName },
        queuedEventDetails.eventMetadata,
      );
      return;
    }

    // In QA mode, show the event in the QA panel.
    // Do not add it to the queue, so it is not sent to DaCDN later.
    if (this.serviceContainer?.isQaMode?.()) {
      notifyQaDacdnEvent(this.serviceContainer, (payload?.d as Record<string, any>)?.event?.name, payload);
      return;
    }

    // Enqueue the event in the queue
    this.queue.push(payload);
    this.logManager.infoLog(
      'EVENT_QUEUE',
      {
        queueType: 'batch',
        event: JSON.stringify(payload),
      },
      { uuid: queuedEventDetails.userUuid, sId: queuedEventDetails.sessionId },
    );

    // In edge environments, automatic batching/timer is skipped; flushing is expected to be triggered manually
    if (!this.isEdgeEnvironment && !this.timer) {
      // Create a new batch timer if it is not already created during the enqueue operation
      this.createNewBatchTimer();
    }

    // If the queue length is equal to or exceeds the events per request, flush the queue
    if (this.queue.length >= this.eventsPerRequest) {
      this.flush();
    }
  }

  /**
   * Flushes the queue
   * @param manual - Whether the flush is manual or not
   */
  public async flush(manual: boolean = false): Promise<Record<string, any>> {
    if (this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) {
      this.logManager.infoLog(
        'API_BLOCKED_BY_PANIC_MODE',
        { apiName: ApiEnum.FLUSH_EVENTS },
        { an: ApiEnum.FLUSH_EVENTS },
      );
      const discardedCount = this.discardQueuedEvents();
      if (discardedCount > 0) {
        this.logManager.infoLog('EVENTS_DISCARDED_DUE_TO_PANIC_MODE', { count: discardedCount }, {});
      }
      return new Promise((resolve) => {
        resolve({ status: 'success', events: [] });
      });
    }

    // If the queue is not empty, flush the queue
    if (this.queue.length) {
      this.logManager.debugLog(
        'EVENT_BATCH_BEFORE_FLUSHING',
        {
          manually: manual ? 'manually' : '',
          length: this.queue.length,
          accountId: this.accountId,
          timer: manual ? 'Timer will be cleared and registered again' : '',
        },
        {},
      );

      const tempQueue = manual
        ? this.queue.splice(0, this.queue.length) // drain everything if manual flush
        : this.queue.splice(0, this.eventsPerRequest); // drain only events per request if automatic flush

      // Panic can latch after flush started (TTS-3132). Do not send events already drained.
      if (this.serviceContainer.getPanicModeForcedRefreshControlService().isPanicModeActivated()) {
        this.logManager.infoLog(
          'API_BLOCKED_BY_PANIC_MODE',
          { apiName: ApiEnum.FLUSH_EVENTS },
          { an: ApiEnum.FLUSH_EVENTS },
        );
        const discardedCount = this.discardQueuedEvents();
        if (discardedCount > 0) {
          this.logManager.infoLog('EVENTS_DISCARDED_DUE_TO_PANIC_MODE', { count: discardedCount }, {});
        }
        return { status: 'success', events: [] };
      }

      return await BatchEventsDispatcher.dispatch(
        this.serviceContainer,
        {
          ev: tempQueue,
        },
        this.flushCallback,
        Object.assign(
          {},
          {
            a: this.accountId,
            env: this.serviceContainer.getSettingsService().sdkKey,
            sn: SDKMetaUtil.getInstance().getSdkName(),
            sv: SDKMetaUtil.getInstance().getVersion(),
          },
        ),
      )
        .then((result) => {
          if (result.status === 'success') {
            this.logManager.infoLog(
              'EVENT_BATCH_After_FLUSHING',
              {
                manually: manual ? 'manually' : '',
                length: tempQueue.length,
              },
              {},
            );
            return result;
          } else {
            // Preserve ordering: failed events should be retried before newer enqueued events
            this.queue = tempQueue.concat(this.queue);
            return result;
          }
        })
        .catch(() => {
          // Preserve ordering: failed events should be retried before newer enqueued events
          this.queue = tempQueue.concat(this.queue);
          return { status: 'error', events: tempQueue };
        });
    } else {
      this.logManager.debugLog('BATCH_QUEUE_EMPTY', {}, {});

      return new Promise((resolve) => {
        resolve({ status: 'success', events: [] });
      });
    }
  }

  /**
   * Creates a new batch timer
   */
  private createNewBatchTimer(): void {
    // Use a one-shot timer to avoid waking up when the queue is empty.
    this.timer = setTimeout(async () => {
      this.timer = null;
      await this.flush();
      // Create a new batch timer if there are still events in the queue after the flush
      if (this.queue.length) {
        this.createNewBatchTimer();
      }
    }, this.requestTimeInterval * 1000);
  }

  /**
   * Clears the request timer
   */
  private clearRequestTimer(): void {
    clearTimeout(this.timer);
    this.timer = null;
  }

  /**
   * Drops queued events without sending them and cancels the batch timer.
   * Called as soon as panic latches from off to on so a later flushEvents cannot
   * transmit events that were queued before panic (TTS-3132).
   *
   * @returns Number of events discarded
   */
  public discardQueuedEvents(): number {
    const discardedCount = this.queue.length;
    this.queue = [];
    if (!this.isEdgeEnvironment) {
      this.clearRequestTimer();
    }
    return discardedCount;
  }

  /**
   * Reads the API name, user UUID, and session id already stored on a queued event.
   * @param payload - The event payload about to be queued.
   * @returns The real API name when the event belongs to one, plus the user fields for the log.
   */
  private getQueuedEventLogDetails(payload: Record<string, any>): {
    apiName?: string;
    userUuid?: string;
    sessionId?: number;
    eventMetadata: Record<string, any>;
  } {
    const eventBody = isObject(payload?.d) ? (payload.d as Record<string, any>) : {};
    const eventRecord = isObject(eventBody.event) ? (eventBody.event as Record<string, any>) : {};
    const eventName = isString(eventRecord.name) ? eventRecord.name : undefined;

    // Map only events that belong to a real client API. Internal events omit an.
    let apiName: string | undefined;
    if (
      eventName === EventEnum.VARIATION_SHOWN ||
      eventName === EventEnum.HOLDOUT ||
      eventName === EventEnum.USER_EVALUATED
    ) {
      apiName = ApiEnum.GET_FLAG;
    } else if (eventName === EventEnum.SYNC_VISITOR_PROP) {
      apiName = ApiEnum.SET_ATTRIBUTE;
    } else if (eventName === EventEnum.INIT_CALLED) {
      apiName = ApiEnum.INIT;
    } else if (
      isString(eventName) &&
      eventName !== EventEnum.DEBUGGER_EVENT &&
      eventName !== EventEnum.LOG_EVENT &&
      eventName !== EventEnum.COLLECT_CONTROL_PING &&
      eventName !== EventEnum.USAGE_STATS
    ) {
      apiName = ApiEnum.TRACK_EVENT;
    }

    const userUuid = isString(eventBody.visId) ? eventBody.visId : undefined;
    const sessionId = isNumber(eventBody.sessionId) ? eventBody.sessionId : undefined;
    const eventMetadata: Record<string, any> = { uuid: userUuid, sId: sessionId };

    // an is sent only when this event maps to a real API name
    if (isString(apiName)) {
      eventMetadata.an = apiName;
    }

    return { apiName, userUuid, sessionId, eventMetadata };
  }

  /**
   * Flushes the queue and clears the timer.
   * @returns The flush result from the batch dispatcher.
   */
  public async flushAndClearTimer(): Promise<Record<string, any>> {
    if (!this.isEdgeEnvironment) {
      this.clearRequestTimer();
    }
    const flushResult = await this.flush(true);
    return flushResult;
  }
}

export default BatchEventsQueue;
