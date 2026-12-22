import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AppHost } from '../../src/apps/AppHost.js';
import { AppStateStore } from '../../src/apps/AppStateStore.js';
import { apps } from '../../src/apps/registry.js';
import { visit } from '../../src/apps/browser/state.js';
import { openMessage } from '../../src/apps/mail/state.js';
import { openFolder } from '../../src/apps/files/state.js';
import { setDraft, submit } from '../../src/apps/terminal/state.js';
import { NEXUS_FOLDER_ID } from '../../src/game/content/fileEntries.js';
import { GameEvents } from '../../src/game/events.js';
import { createEventBus } from '../../src/utils/eventBus.js';

/** One change per app that a player could make. */
const changes = {
  browser: (state) => visit(state, 'nexus://archive'),
  mail: (state) => openMessage(state, 'mail.session-restored'),
  files: (state) => openFolder(state, NEXUS_FOLDER_ID),
  terminal: (state) => setDraft(submit(state, 'help', { output: ['x'] }), 'half typed'),
};

describe.each(apps.map((app) => app.id))('%s lifecycle', (id) => {
  let host;
  let store;
  let bus;

  beforeEach(() => {
    bus = createEventBus();
    store = new AppStateStore(apps);
    host = new AppHost({ apps, store, bus });
  });

  it('keeps its state when the window closes and opens again', () => {
    const { context } = host.open(id);
    const before = context.state;
    context.update(changes[id]);
    const changed = context.state;
    expect(changed).not.toEqual(before);

    host.close(id);
    const reopened = host.open(id);
    expect(reopened.isNew).toBe(true);
    expect(reopened.context.state).toBe(changed);
  });

  it('reuses the session and the state when it is already open', () => {
    const first = host.open(id);
    first.context.update(changes[id]);
    const changed = first.context.state;
    const second = host.open(id);
    expect(second.isNew).toBe(false);
    expect(second.context).toBe(first.context);
    expect(second.context.state).toBe(changed);
  });

  it('does not change the state of any other app', () => {
    const others = apps.filter((app) => app.id !== id).map((app) => app.id);
    const before = others.map((other) => store.get(other));
    host.open(id).context.update(changes[id]);
    expect(others.map((other) => store.get(other))).toEqual(before);
  });

  it('stops updating a closed window', () => {
    const { context } = host.open(id);
    const listener = vi.fn();
    context.onChange(listener);
    host.close(id);
    store.update(id, changes[id]);
    expect(listener).not.toHaveBeenCalled();
  });

  it('has state that survives JSON, as a save file needs', () => {
    host.open(id).context.update(changes[id]);
    const state = store.get(id);
    expect(JSON.parse(JSON.stringify(state))).toEqual(state);
  });

  it('reports each opening to the game', () => {
    const listener = vi.fn();
    bus.on(GameEvents.APP_OPENED, listener);
    host.open(id);
    host.open(id);
    expect(listener.mock.calls).toEqual([[{ appId: id }], [{ appId: id }]]);
  });
});

describe('opening with a target', () => {
  let host;
  let bus;

  beforeEach(() => {
    bus = createEventBus();
    host = new AppHost({ apps, bus, store: new AppStateStore(apps) });
  });

  it('shows the NEXUS folder, also when Files is already open elsewhere', () => {
    host.open('files');
    expect(host.title('files')).toBe('Files: Workstation');
    host.open('files', { folderId: NEXUS_FOLDER_ID });
    expect(host.title('files')).toBe('Files: NEXUS');
  });

  it('stays in the current folder when Files is opened without a target', () => {
    host.open('files', { folderId: NEXUS_FOLDER_ID });
    host.open('files');
    expect(host.title('files')).toBe('Files: NEXUS');
  });

  it('opens Browser at the requested page and keeps its history', () => {
    const { context } = host.open('browser');
    context.update(changes.browser);
    host.open('browser', { url: 'nexus://diagnostic' });
    expect(context.state).toEqual({
      history: ['nexus://diagnostic', 'nexus://archive', 'nexus://diagnostic'],
      index: 2,
    });
  });

  it('reports a restricted page as denied, every time it is requested', () => {
    const denied = vi.fn();
    const visited = vi.fn();
    bus.on(GameEvents.PAGE_ACCESS_DENIED, denied);
    bus.on(GameEvents.PAGE_VISITED, visited);
    host.open('browser', { url: 'nexus://admin' });
    host.open('browser', { url: 'nexus://admin' });
    expect(denied).toHaveBeenCalledTimes(2);
    expect(visited).not.toHaveBeenCalled();
  });
});
