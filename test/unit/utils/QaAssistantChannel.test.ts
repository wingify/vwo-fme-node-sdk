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
 * Checks the SDK ↔ QA iframe channel: postMessage, buffers until the iframe
 * is ready, user_context, DaCDN mirrors, and clearing state when QA closes.
 */
import * as fs from 'fs';
import * as path from 'path';
import * as vm from 'vm';
import { QaEventEnum } from '../../../lib/enums/QaEventEnum';
import { ContextModel } from '../../../lib/models/user/ContextModel';
import {
  clearQaEventBuffer,
  deliverQaEventToAssistant,
  getQaAssistantOrigin,
  notifyQaDacdnEvent,
  notifyQaUserContext,
  startQaAssistantBroadcast,
} from '../../../lib/utils/QaAssistantChannel';
import { installQaPanelShortcut } from '../../../lib/utils/QaPanelUtil';
import { WingifyBuilder } from '../../../lib/WingifyBuilder';

const ASSISTANT_ORIGIN = getQaAssistantOrigin();
const QA_HOST_UI_PATH = path.join(__dirname, '../../../qa-assistant/host-ui.js');
const QA_HOST_UI_SOURCE = fs.existsSync(QA_HOST_UI_PATH) ? fs.readFileSync(QA_HOST_UI_PATH, 'utf8') : '';

function fakeFrame(postMessage: jest.Mock) {
  return { contentWindow: { postMessage } };
}

describe('startQaAssistantBroadcast', () => {
  afterEach(() => {
    clearQaEventBuffer();
  });

  it('does not post catalog logs until the iframe is ready', () => {
    const postMessage = jest.fn();
    deliverQaEventToAssistant({ type: 'info.CLIENT_INITIALIZED', timestamp: 1, data: {} });

    expect(postMessage).not.toHaveBeenCalled();
  });

  it('flushes buffered catalog logs as sdk_events when the iframe loads', () => {
    const postMessage = jest.fn();
    const payload = { type: 'info.FLAG_EVALUATION_RESULT', timestamp: 2, data: { featureKey: 'feature1' } };
    deliverQaEventToAssistant(payload);

    startQaAssistantBroadcast(fakeFrame(postMessage));

    expect(postMessage).toHaveBeenCalledWith(
      expect.objectContaining({
        type: QaEventEnum.SDK_EVENTS,
        data: [payload],
      }),
      ASSISTANT_ORIGIN,
    );
  });

  it('posts later catalog logs live as sdk_events', () => {
    const postMessage = jest.fn();
    startQaAssistantBroadcast(fakeFrame(postMessage));
    postMessage.mockClear();

    const payload = { type: 'info.FLAG_EVALUATION_RESULT', timestamp: 2, data: { featureKey: 'feature1' } };
    deliverQaEventToAssistant(payload);

    expect(postMessage).toHaveBeenCalledWith(
      expect.objectContaining({
        type: QaEventEnum.SDK_EVENTS,
        data: [payload],
      }),
      ASSISTANT_ORIGIN,
    );
  });
});

describe('notifyQaDacdnEvent', () => {
  const qaContainer = { isQaMode: () => true };
  const variationPayload = {
    d: {
      event: {
        name: 'vwo_variationShown',
        time: 1730000000000,
        props: { id: 2, variation: 1 },
      },
    },
  };

  afterEach(() => {
    clearQaEventBuffer();
  });

  it('does not post DaCDN events until the iframe is ready', () => {
    const postMessage = jest.fn();
    notifyQaDacdnEvent(qaContainer, 'vwo_variationShown', variationPayload);

    expect(postMessage).not.toHaveBeenCalled();
  });

  it('flushes buffered DaCDN events as network_events when the iframe loads', () => {
    const postMessage = jest.fn();
    notifyQaDacdnEvent(qaContainer, 'vwo_variationShown', variationPayload);

    startQaAssistantBroadcast(fakeFrame(postMessage));

    expect(postMessage).toHaveBeenCalledWith(
      {
        type: QaEventEnum.NETWORK_EVENTS,
        name: 'vwo_variationShown',
        time: 1730000000000,
        payload: variationPayload,
      },
      ASSISTANT_ORIGIN,
    );
  });

  it('posts later DaCDN events live as network_events after the iframe loads', () => {
    const postMessage = jest.fn();
    startQaAssistantBroadcast(fakeFrame(postMessage));
    postMessage.mockClear();

    notifyQaDacdnEvent(qaContainer, 'purchase', {
      d: { event: { name: 'purchase', time: 99, props: { value: 10 } } },
    });

    expect(postMessage).toHaveBeenCalledWith(
      {
        type: QaEventEnum.NETWORK_EVENTS,
        name: 'purchase',
        time: 99,
        payload: { d: { event: { name: 'purchase', time: 99, props: { value: 10 } } } },
      },
      ASSISTANT_ORIGIN,
    );
  });

  it('stops posting DaCDN events after the buffer is cleared', () => {
    const postMessage = jest.fn();
    startQaAssistantBroadcast(fakeFrame(postMessage));
    postMessage.mockClear();
    clearQaEventBuffer();

    notifyQaDacdnEvent(qaContainer, 'vwo_variationShown', variationPayload);

    expect(postMessage).not.toHaveBeenCalled();
  });

  it('does not buffer or post when qaMode is off', () => {
    const postMessage = jest.fn();
    notifyQaDacdnEvent({ isQaMode: () => false }, 'vwo_variationShown', variationPayload);
    startQaAssistantBroadcast(fakeFrame(postMessage));

    expect(postMessage.mock.calls.some((call) => call[0]?.name === 'vwo_variationShown')).toBe(false);
  });
});

describe('notifyQaUserContext', () => {
  const qaContainer = { isQaMode: () => true };

  afterEach(() => {
    clearQaEventBuffer();
  });

  function makeContext(): ContextModel {
    return new ContextModel().modelFromDictionary(
      {
        id: 'user_12345',
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
        ipAddress: '203.0.113.10',
        customVariables: { plan: 'pro' },
        postSegmentationVariables: ['plan'],
        sessionId: 1731484567,
        uuid: '7f3c9a2e1b4d5c6a7e8f9012',
        _wingify: {
          location: { country: 'IN', city: 'Bengaluru' },
          userAgent: { browser: 'Chrome', os: 'Mac OS X' },
        },
      },
      { accountId: 1, sdkKey: 'sdk-key' } as any,
    );
  }

  it('posts full user context when the iframe is ready', () => {
    const postMessage = jest.fn();
    startQaAssistantBroadcast(fakeFrame(postMessage));
    postMessage.mockClear();

    notifyQaUserContext(qaContainer, makeContext(), {
      api: 'getFlag',
      featureKey: 'checkout',
    });

    expect(postMessage).toHaveBeenCalledWith(
      expect.objectContaining({
        type: QaEventEnum.USER_CONTEXT,
        data: expect.objectContaining({
          api: 'getFlag',
          featureKey: 'checkout',
          id: 'user_12345',
          uuid: '7f3c9a2e1b4d5c6a7e8f9012',
          sessionId: 1731484567,
          userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
          ipAddress: '203.0.113.10',
          customVariables: { plan: 'pro' },
          postSegmentationVariables: ['plan'],
          _wingify: {
            location: { country: 'IN', city: 'Bengaluru' },
            userAgent: { browser: 'Chrome', os: 'Mac OS X' },
          },
        }),
      }),
      ASSISTANT_ORIGIN,
    );
  });

  it('flushes every buffered user context when the iframe loads', () => {
    const postMessage = jest.fn();
    notifyQaUserContext(qaContainer, makeContext(), { api: 'getFlag', featureKey: 'flag1' });
    notifyQaUserContext(qaContainer, makeContext(), { api: 'getFlag', featureKey: 'flag2' });

    startQaAssistantBroadcast(fakeFrame(postMessage));

    const userContextCalls = postMessage.mock.calls
      .map((call) => call[0])
      .filter((payload) => payload?.type === QaEventEnum.USER_CONTEXT);

    expect(userContextCalls).toHaveLength(2);
    expect(userContextCalls[0]).toEqual(
      expect.objectContaining({
        type: QaEventEnum.USER_CONTEXT,
        data: expect.objectContaining({ api: 'getFlag', featureKey: 'flag1', id: 'user_12345' }),
      }),
    );
    expect(userContextCalls[1]).toEqual(
      expect.objectContaining({
        type: QaEventEnum.USER_CONTEXT,
        data: expect.objectContaining({ api: 'getFlag', featureKey: 'flag2', id: 'user_12345' }),
      }),
    );
  });

  it('does not post when qaMode is off', () => {
    const postMessage = jest.fn();
    notifyQaUserContext({ isQaMode: () => false }, makeContext(), { api: 'getFlag' });
    startQaAssistantBroadcast(fakeFrame(postMessage));

    expect(postMessage.mock.calls.some((call) => call[0]?.type === QaEventEnum.USER_CONTEXT)).toBe(false);
  });
});

describe('qa assistant shortcut reload', () => {
  const reload = jest.fn();
  const alert = jest.fn();
  const windowListeners: Record<string, Array<(event: any) => void>> = {};
  let href = 'https://app.example/page';
  const created: Array<Record<string, any>> = [];
  const elements = new Map<string, Record<string, any>>();
  const storage = new Map<string, string>();
  const iframeWindow = { id: 'qa-iframe' };

  function postAssistantMessage(data: unknown, source: unknown = iframeWindow): void {
    (windowListeners.message || []).forEach((fn) =>
      fn({
        origin: ASSISTANT_ORIGIN,
        source,
        data,
      }),
    );
  }

  function pressChord(firstCode: string, secondCode: string, modifiers: { ctrlKey?: boolean; metaKey?: boolean } = {}) {
    const keydown = windowListeners.keydown || [];
    const mods = {
      shiftKey: true,
      ctrlKey: modifiers.ctrlKey ?? true,
      metaKey: modifiers.metaKey ?? false,
      altKey: false,
      repeat: false,
    };
    const first = {
      code: firstCode,
      ...mods,
      preventDefault: jest.fn(),
      stopPropagation: jest.fn(),
    };
    const second = {
      code: secondCode,
      ...mods,
      preventDefault: jest.fn(),
      stopPropagation: jest.fn(),
    };
    keydown.forEach((fn) => fn(first));
    keydown.forEach((fn) => fn(second));
    return { first, second };
  }

  function pressQaShortcut() {
    return pressChord('KeyF', 'KeyM');
  }

  function pressWebQaShortcut() {
    return pressChord('KeyQ', 'KeyA');
  }

  /** Used when qa-assistant/host-ui.js is not checked into this repo. */
  function installStubQaHostUi(): void {
    let panel: Record<string, any> | null = null;
    let fab: Record<string, any> | null = null;
    let open = false;
    let minimized = false;
    let dragging = false;

    function removeFab(): void {
      if (fab) {
        fab.remove();
        fab = null;
      }
    }

    (global as any).window.__WINGIFY_FME_QA_UI__ = {
      open: () => {
        if (!panel) {
          panel = document.createElement('div') as any;
          panel.id = 'wingify-fme-qa-panel';
          panel.style.display = 'flex';
          const iframe = document.createElement('iframe') as any;
          iframe.title = 'QA assistant';
          panel.appendChild(iframe);
          document.body.appendChild(panel);
          (global as any).window.__WINGIFY_FME_QA_HOST__?.onFrameReady?.(iframe);
        } else {
          panel.style.display = 'flex';
        }
        open = true;
        minimized = false;
        removeFab();
      },
      minimize: () => {
        if (!panel) {
          return;
        }
        panel.style.display = 'none';
        open = false;
        minimized = true;
        if (fab) {
          return;
        }
        fab = document.createElement('div') as any;
        fab.id = 'wingify-fme-qa-fab';
        fab.style.display = 'block';
        fab.addEventListener('pointerdown', (event: any) => {
          dragging = true;
          event.preventDefault?.();
          event.stopPropagation?.();
          (global as any).window.addEventListener('pointermove', () => undefined);
          (global as any).window.addEventListener('pointerup', () => {
            dragging = false;
          });
        });
        fab.addEventListener('click', () => {
          if (!dragging) {
            (global as any).window.__WINGIFY_FME_QA_UI__.expand();
          }
        });
        document.body.appendChild(fab);
      },
      expand: () => {
        (global as any).window.__WINGIFY_FME_QA_UI__.open();
      },
      closeVisual: () => {
        open = false;
        minimized = false;
        dragging = false;
        if (panel) {
          panel.remove();
          panel = null;
        }
        removeFab();
        (global as any).window.__WINGIFY_FME_QA_HOST__?.clearAssistantFrame?.();
      },
      isOpen: () => open,
      isMinimized: () => minimized,
      hasPanel: () => !!panel,
    };
  }

  function createElement(): Record<string, any> {
    const children: Record<string, any>[] = [];
    const el: Record<string, any> = {
      id: '',
      style: { cssText: '', display: '', height: '', pointerEvents: '', left: '', top: '', right: '', bottom: '' },
      dataset: {} as Record<string, string>,
      setAttribute: jest.fn(),
      addEventListener: jest.fn(),
      appendChild: (child: Record<string, any>) => {
        children.push(child);
        if (child?.id) {
          elements.set(child.id, child);
        }
        return child;
      },
      querySelector: (selector: string) => {
        if (selector === 'iframe') {
          return children.find((child) => child.title === 'QA assistant') || null;
        }
        return null;
      },
      get firstElementChild() {
        return children[0] || null;
      },
      textContent: '',
      type: '',
      src: '',
      title: '',
      rel: '',
      href: '',
      contentWindow: iframeWindow,
      offsetWidth: 160,
      offsetHeight: 200,
      getBoundingClientRect: () => ({ left: 100, top: 100, width: 160, height: 44 }),
      setPointerCapture: jest.fn(),
      releasePointerCapture: jest.fn(),
      remove: () => {
        if (el.id) {
          elements.delete(el.id);
        }
      },
    };
    created.push(el);
    return el;
  }

  beforeAll(() => {
    const body = {
      style: { paddingBottom: '', cursor: '' },
      hasAttribute: () => false,
      setAttribute: jest.fn(),
      getAttribute: () => '',
      removeAttribute: jest.fn(),
      appendChild: (el: Record<string, any>) => {
        if (el.id) {
          elements.set(el.id, el);
        }
      },
      removeChild: (el: Record<string, any>) => {
        if (el?.id) {
          elements.delete(el.id);
        }
      },
    };
    const head = {
      appendChild: (el: Record<string, any>) => {
        if (el.id) {
          elements.set(el.id, el);
        }
        return el;
      },
    };
    Object.defineProperty(global, 'document', {
      configurable: true,
      value: {
        body,
        head,
        documentElement: head,
        readyState: 'complete',
        getElementById: (id: string) => elements.get(id) || null,
        createElement,
        addEventListener: jest.fn(),
      },
    });
    Object.defineProperty(global, 'localStorage', {
      configurable: true,
      value: {
        getItem: (key: string) => storage.get(key) ?? null,
        setItem: (key: string, value: string) => {
          storage.set(key, value);
        },
        removeItem: (key: string) => {
          storage.delete(key);
        },
        clear: () => {
          storage.clear();
        },
      },
    });
    Object.defineProperty(global, 'window', {
      configurable: true,
      value: {
        innerWidth: 1200,
        innerHeight: 800,
        addEventListener: (type: string, fn: (event: any) => void) => {
          windowListeners[type] = windowListeners[type] || [];
          windowListeners[type].push(fn);
        },
        removeEventListener: (type: string, fn: (event: any) => void) => {
          windowListeners[type] = (windowListeners[type] || []).filter((listener) => listener !== fn);
        },
        setTimeout: (fn: (...args: any[]) => void) => {
          windowListeners.timeout = windowListeners.timeout || [];
          windowListeners.timeout.push(fn);
          return 1;
        },
        clearTimeout: () => {
          windowListeners.timeout = [];
        },
        location: {
          get href() {
            return href;
          },
          get search() {
            return new URL(href).search;
          },
          reload,
        },
        history: {
          state: null,
          replaceState: (_state: unknown, _title: string, url: string) => {
            href = url;
          },
        },
        alert,
      },
    });
    // Load the QA-hosted UI script against the mock window (same API as script injection).
    if (QA_HOST_UI_SOURCE) {
      vm.runInNewContext(QA_HOST_UI_SOURCE, {
        window: (global as any).window,
        document: (global as any).document,
        globalThis: (global as any).window,
      });
    } else {
      installStubQaHostUi();
    }
  });

  afterAll(() => {
    delete (global as { window?: Window }).window;
    delete (global as { document?: Document }).document;
    delete (global as { localStorage?: Storage }).localStorage;
  });

  afterEach(() => {
    try {
      (window as any).__WINGIFY_FME_QA_UI__?.closeVisual?.();
    } catch {
      // Host UI may already be gone after a close/reload path.
    }
    reload.mockClear();
    alert.mockClear();
    created.length = 0;
    elements.clear();
    storage.clear();
    href = 'https://app.example/page';
    windowListeners.timeout = [];
    windowListeners.pointermove = [];
    windowListeners.pointerup = [];
    (windowListeners.blur || []).forEach((fn) => fn({}));
  });

  it('opens the assistant then reloads when the shortcut is pressed', () => {
    storage.set('vwo_fme_settings', '{"accountId":1}');
    storage.set('host_app_token', 'keep-me');
    installQaPanelShortcut();
    pressQaShortcut();

    expect(document.getElementById('wingify-fme-qa-panel')).toBeTruthy();
    expect(href).toContain('wingify_fme_qa_assistant=true');
    // Cached settings stay; only getFlag decision keys / force override are cleared.
    expect(storage.get('vwo_fme_settings')).toBe('{"accountId":1}');
    expect(storage.get('host_app_token')).toBe('keep-me');
    expect(reload).toHaveBeenCalled();
  });

  it('does not open the assistant on Cmd+Shift+F+M', () => {
    installQaPanelShortcut();
    pressChord('KeyF', 'KeyM', { ctrlKey: false, metaKey: true });

    expect(document.getElementById('wingify-fme-qa-panel')).toBeNull();
    expect(href).not.toContain('wingify_fme_qa_assistant');
    expect(reload).not.toHaveBeenCalled();
  });

  it('alerts and does not open when the web QA assistant is already on the page', () => {
    elements.set('wingify-qaa-container', { id: 'wingify-qaa-container' });
    installQaPanelShortcut();
    pressQaShortcut();

    expect(alert).toHaveBeenCalledWith(
      'Only one QA Assistant can be open at a time. Close the Web Experimentation QA Assistant to open the Feature Management QA Assistant.',
    );
    expect(document.getElementById('wingify-fme-qa-panel')).toBeNull();
    expect(href).not.toContain('wingify_fme_qa_assistant');
    expect(reload).not.toHaveBeenCalled();
  });

  it('closes the FME assistant on the web QA shortcut without swallowing the event', () => {
    href = 'https://app.example/page?wingify_fme_qa_assistant=true';
    installQaPanelShortcut();
    expect(document.getElementById('wingify-fme-qa-panel')).toBeTruthy();
    reload.mockClear();

    const { second } = pressWebQaShortcut();

    expect(href).not.toContain('wingify_fme_qa_assistant');
    expect(reload).toHaveBeenCalled();
    expect(second.preventDefault).not.toHaveBeenCalled();
    expect(second.stopPropagation).not.toHaveBeenCalled();
  });

  it('ignores the web QA shortcut when the FME assistant is closed', () => {
    installQaPanelShortcut();
    const { second } = pressWebQaShortcut();

    expect(document.getElementById('wingify-fme-qa-panel')).toBeNull();
    expect(href).not.toContain('wingify_fme_qa_assistant');
    expect(reload).not.toHaveBeenCalled();
    expect(second.preventDefault).not.toHaveBeenCalled();
    expect(second.stopPropagation).not.toHaveBeenCalled();
  });

  it('does not reload when the page already has wingify_fme_qa_assistant=true', () => {
    storage.set('vwo_fme_settings', '{"accountId":1}');
    storage.set('host_app_token', 'keep-me');
    href = 'https://app.example/page?wingify_fme_qa_assistant=true';
    installQaPanelShortcut();
    expect(document.getElementById('wingify-fme-qa-panel')).toBeTruthy();
    expect(storage.get('vwo_fme_settings')).toBe('{"accountId":1}');
    expect(storage.get('host_app_token')).toBe('keep-me');
    expect(reload).not.toHaveBeenCalled();
  });

  it('clears SDK localStorage keys and reloads when the assistant closes', () => {
    href = 'https://app.example/page?wingify_fme_qa_assistant=true';
    installQaPanelShortcut();
    storage.set('vwo_fme_settings', '{"accountId":1}');
    storage.set('host_app_token', 'keep-me');
    (windowListeners.blur || []).forEach((fn) => fn({}));
    reload.mockClear();

    pressQaShortcut();

    expect(href).not.toContain('wingify_fme_qa_assistant');
    expect(storage.get('vwo_fme_settings')).toBe('{"accountId":1}');
    expect(storage.get('host_app_token')).toBe('keep-me');
    expect(reload).toHaveBeenCalled();
  });

  it('closes the assistant when it posts close', () => {
    href = 'https://app.example/page?wingify_fme_qa_assistant=true';
    installQaPanelShortcut();
    storage.set('vwo_fme_settings', '{"accountId":1}');
    storage.set('host_app_token', 'keep-me');
    reload.mockClear();

    postAssistantMessage({ type: 'close' });

    expect(href).not.toContain('wingify_fme_qa_assistant');
    expect(storage.get('vwo_fme_settings')).toBe('{"accountId":1}');
    expect(storage.get('host_app_token')).toBe('keep-me');
    expect(reload).toHaveBeenCalled();
  });

  it('closes the assistant when close is wrapped in payload', () => {
    href = 'https://app.example/page?wingify_fme_qa_assistant=true';
    installQaPanelShortcut();
    storage.set('vwo_fme_settings', '{"accountId":1}');
    storage.set('host_app_token', 'keep-me');
    reload.mockClear();

    postAssistantMessage({
      origin: ASSISTANT_ORIGIN,
      payload: { type: 'close' },
    });

    expect(href).not.toContain('wingify_fme_qa_assistant');
    expect(storage.get('vwo_fme_settings')).toBe('{"accountId":1}');
    expect(storage.get('host_app_token')).toBe('keep-me');
    expect(reload).toHaveBeenCalled();
  });

  it('ignores close from a different origin', () => {
    href = 'https://app.example/page?wingify_fme_qa_assistant=true';
    installQaPanelShortcut();
    reload.mockClear();

    (windowListeners.message || []).forEach((fn) =>
      fn({
        origin: 'https://evil.example',
        data: { type: 'close' },
      }),
    );

    expect(href).toContain('wingify_fme_qa_assistant=true');
    expect(reload).not.toHaveBeenCalled();
  });

  it('minimizes the assistant and shows a floating icon without reloading', () => {
    href = 'https://app.example/page?wingify_fme_qa_assistant=true';
    installQaPanelShortcut();
    storage.set('vwo_fme_settings', '{"accountId":1}');
    storage.set('host_app_token', 'keep-me');
    reload.mockClear();

    postAssistantMessage({ type: 'minimize' });

    const panel = document.getElementById('wingify-fme-qa-panel') as any;
    const fab = document.getElementById('wingify-fme-qa-fab') as any;
    expect(panel).toBeTruthy();
    expect(panel.style.display).toBe('none');
    expect(fab).toBeTruthy();
    expect(fab.style.display).not.toBe('none');
    expect(href).toContain('wingify_fme_qa_assistant=true');
    expect(storage.get('vwo_fme_settings')).toBe('{"accountId":1}');
    expect(storage.get('host_app_token')).toBe('keep-me');
    expect(reload).not.toHaveBeenCalled();
  });

  it('minimizes when minimize is wrapped in payload', () => {
    href = 'https://app.example/page?wingify_fme_qa_assistant=true';
    installQaPanelShortcut();
    reload.mockClear();

    postAssistantMessage({
      origin: ASSISTANT_ORIGIN,
      payload: { type: 'minimize' },
    });

    expect((document.getElementById('wingify-fme-qa-panel') as any).style.display).toBe('none');
    expect(document.getElementById('wingify-fme-qa-fab')).toBeTruthy();
    expect(href).toContain('wingify_fme_qa_assistant=true');
    expect(reload).not.toHaveBeenCalled();
  });

  it('ignores minimize from a different origin', () => {
    href = 'https://app.example/page?wingify_fme_qa_assistant=true';
    installQaPanelShortcut();
    reload.mockClear();

    (windowListeners.message || []).forEach((fn) =>
      fn({
        origin: 'https://evil.example',
        data: { type: 'minimize' },
      }),
    );

    expect((document.getElementById('wingify-fme-qa-panel') as any).style.display).not.toBe('none');
    expect(document.getElementById('wingify-fme-qa-fab')).toBeNull();
    expect(reload).not.toHaveBeenCalled();
  });

  it('restores the panel when the floating icon is clicked', () => {
    href = 'https://app.example/page?wingify_fme_qa_assistant=true';
    installQaPanelShortcut();
    storage.set('vwo_fme_settings', '{"accountId":1}');
    reload.mockClear();

    postAssistantMessage({ type: 'minimize' });

    const fab = document.getElementById('wingify-fme-qa-fab') as any;
    const clickHandler = fab.addEventListener.mock.calls.find((call: any[]) => call[0] === 'click')?.[1];
    expect(typeof clickHandler).toBe('function');
    clickHandler();

    expect((document.getElementById('wingify-fme-qa-panel') as any).style.display).toBe('flex');
    expect(document.getElementById('wingify-fme-qa-fab')).toBeNull();
    expect(storage.get('vwo_fme_settings')).toBe('{"accountId":1}');
    expect(href).toContain('wingify_fme_qa_assistant=true');
    expect(reload).not.toHaveBeenCalled();
  });

  it('ignores assistant messages before the iframe window is ready', () => {
    href = 'https://app.example/page?wingify_fme_qa_assistant=true';
    installQaPanelShortcut();
    const frame = created.find((el) => el.title === 'QA assistant');
    frame.contentWindow = null;
    reload.mockClear();

    postAssistantMessage({ type: 'close' }, iframeWindow);

    expect(href).toContain('wingify_fme_qa_assistant=true');
    expect(reload).not.toHaveBeenCalled();
  });

  it('turns QA mode off if reload does not unload the page', () => {
    const setQaMode = jest.fn();
    href = 'https://app.example/page?wingify_fme_qa_assistant=true';
    installQaPanelShortcut({
      applyQaMutatedSettings: () => undefined,
      setQaMode,
      isQaMode: () => true,
    } as any);
    reload.mockClear();
    setQaMode.mockClear();

    pressQaShortcut();

    expect(reload).toHaveBeenCalled();
    expect(setQaMode).not.toHaveBeenCalled();
    (windowListeners.timeout || []).forEach((fn) => fn({}));
    expect(setQaMode).toHaveBeenCalledWith(false);
  });

  it('ignores close from a different window on the assistant origin', () => {
    href = 'https://app.example/page?wingify_fme_qa_assistant=true';
    installQaPanelShortcut();
    const frame = created.find((el) => el.title === 'QA assistant');
    frame.contentWindow = { id: 'qa-iframe' };
    reload.mockClear();

    (windowListeners.message || []).forEach((fn) =>
      fn({
        origin: ASSISTANT_ORIGIN,
        source: { id: 'other-window' },
        data: { type: 'close' },
      }),
    );

    expect(href).toContain('wingify_fme_qa_assistant=true');
    expect(reload).not.toHaveBeenCalled();
  });

  it('closes the assistant when close comes from the iframe window', () => {
    href = 'https://app.example/page?wingify_fme_qa_assistant=true';
    installQaPanelShortcut();
    const frame = created.find((el) => el.title === 'QA assistant');
    const iframeWindow = { id: 'qa-iframe' };
    frame.contentWindow = iframeWindow;
    reload.mockClear();

    (windowListeners.message || []).forEach((fn) =>
      fn({
        origin: ASSISTANT_ORIGIN,
        source: iframeWindow,
        data: { type: 'close' },
      }),
    );

    expect(href).not.toContain('wingify_fme_qa_assistant');
    expect(reload).toHaveBeenCalled();
  });

  it('clears the getFlag decision storage key when the assistant closes', () => {
    const decisionKey = `fme_12345_${btoa('sdk-key')}`;
    href = 'https://app.example/page?wingify_fme_qa_assistant=true';
    installQaPanelShortcut({
      applyQaMutatedSettings: () => undefined,
      options: { accountId: '12345', sdkKey: 'sdk-key' },
    } as any);
    storage.set(decisionKey, '{"feature1":{}}');
    storage.set('host_app_token', 'keep-me');
    reload.mockClear();

    pressQaShortcut();

    expect(storage.get(decisionKey)).toBeUndefined();
    expect(storage.get('host_app_token')).toBe('keep-me');
    expect(reload).toHaveBeenCalled();
  });

  it('expands on click after drag release clears dragging', () => {
    href = 'https://app.example/page?wingify_fme_qa_assistant=true';
    installQaPanelShortcut();
    reload.mockClear();

    postAssistantMessage({ type: 'minimize' });

    const fab = document.getElementById('wingify-fme-qa-fab') as any;
    const dragHandle = created.find((el) =>
      el.addEventListener.mock.calls.some((call: any[]) => call[0] === 'pointerdown'),
    );
    const pointerDown = dragHandle?.addEventListener.mock.calls.find((call: any[]) => call[0] === 'pointerdown')?.[1];
    const clickHandler = fab.addEventListener.mock.calls.find((call: any[]) => call[0] === 'click')?.[1];
    expect(typeof pointerDown).toBe('function');
    expect(typeof clickHandler).toBe('function');

    pointerDown({
      clientX: 100,
      clientY: 100,
      pointerId: 1,
      preventDefault: jest.fn(),
      stopPropagation: jest.fn(),
    });
    // While held, click must not expand.
    clickHandler();
    expect((document.getElementById('wingify-fme-qa-panel') as any).style.display).toBe('none');

    (windowListeners.pointermove || []).forEach((fn) => fn({ clientX: 140, clientY: 100 }));
    (windowListeners.pointerup || []).forEach((fn) => fn({ pointerId: 1 }));

    // After release, dragging is false — click opens the panel.
    clickHandler();
    expect((document.getElementById('wingify-fme-qa-panel') as any).style.display).toBe('flex');
    expect(document.getElementById('wingify-fme-qa-fab')).toBeNull();
    expect(reload).not.toHaveBeenCalled();
  });

  it('removes the floating icon when the assistant closes after minimize', () => {
    href = 'https://app.example/page?wingify_fme_qa_assistant=true';
    installQaPanelShortcut();
    reload.mockClear();

    postAssistantMessage({ type: 'minimize' });
    expect(document.getElementById('wingify-fme-qa-fab')).toBeTruthy();

    postAssistantMessage({ type: 'close' });

    expect(document.getElementById('wingify-fme-qa-fab')).toBeNull();
    expect(href).not.toContain('wingify_fme_qa_assistant');
    expect(reload).toHaveBeenCalled();
  });
});

describe('qaMode from assistant query', () => {
  afterAll(() => {
    delete (global as { window?: Window }).window;
  });

  it('turns qaMode on from the URL so polling does not start after reload', () => {
    Object.defineProperty(global, 'window', {
      configurable: true,
      value: {
        location: { search: '?wingify_fme_qa_assistant=true' },
      },
    });
    const builder = new WingifyBuilder({
      accountId: '12345',
      sdkKey: 'sdk-key',
      pollInterval: 1000,
    });
    expect(builder.defaultServiceContainer.isQaMode()).toBe(true);
    const spy = jest.spyOn(builder, 'checkAndPoll');
    builder.initPolling();
    expect(spy).not.toHaveBeenCalled();
  });
});
