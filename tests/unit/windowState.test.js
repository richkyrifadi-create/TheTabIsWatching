import { describe, expect, it } from 'vitest';
import { WindowState, fitRect } from '../../src/desktop/windowState.js';

const rect = { x: 100, y: 80, width: 600, height: 400 };
const area = { width: 1280, height: 700 };

function openAll(...ids) {
  const state = new WindowState();
  for (const id of ids) state.open(id, rect);
  return state;
}

const byId = (state, id) => state.snapshot().find((win) => win.id === id);

describe('fitRect', () => {
  it('leaves a window that already fits unchanged', () => {
    expect(fitRect(rect, area)).toEqual(rect);
  });

  it.each([
    ['top left', { x: -500, y: -500 }, { x: 0, y: 0 }],
    ['bottom right', { x: 5000, y: 5000 }, { x: 680, y: 300 }],
  ])('pulls a window back from the %s', (_, position, expected) => {
    expect(fitRect({ ...rect, ...position }, area)).toMatchObject(expected);
  });

  it('shrinks a window that is larger than the work area', () => {
    expect(fitRect(rect, { width: 320, height: 240 })).toEqual({
      x: 0,
      y: 0,
      width: 320,
      height: 240,
    });
  });
});

describe('WindowState', () => {
  it('activates the window that was opened last', () => {
    expect(openAll('browser', 'mail').activeId).toBe('mail');
  });

  it('keeps one instance per app and brings it to the front', () => {
    const state = openAll('browser', 'mail', 'browser');
    expect(state.snapshot()).toHaveLength(2);
    expect(state.activeId).toBe('browser');
  });

  it('gives every window its own z value, highest for the active one', () => {
    const state = openAll('browser', 'mail', 'files');
    state.focus('browser');
    expect(state.snapshot().map(({ id, z }) => [id, z])).toEqual([
      ['browser', 3],
      ['mail', 1],
      ['files', 2],
    ]);
  });

  it('activates the next window when the active one is minimized', () => {
    const state = openAll('browser', 'mail');
    state.minimize('mail');
    expect(state.activeId).toBe('browser');
    expect(byId(state, 'mail').minimized).toBe(true);
  });

  it('does not focus a minimized window until it is restored', () => {
    const state = openAll('browser', 'mail');
    state.minimize('mail');
    expect(state.focus('mail')).toBe(false);
    state.restore('mail');
    expect(state.activeId).toBe('mail');
  });

  it('restores a minimized window when its app is opened again', () => {
    const state = openAll('mail');
    state.minimize('mail');
    state.open('mail', rect);
    expect(byId(state, 'mail')).toMatchObject({ minimized: false, active: true });
  });

  it('has no active window when all are minimized or closed', () => {
    const state = openAll('browser', 'mail');
    state.minimize('browser');
    state.close('mail');
    expect(state.activeId).toBeNull();
  });

  it('keeps a moved window inside the work area', () => {
    const state = openAll('mail');
    state.move('mail', { x: 9999, y: -50 }, area);
    expect(byId(state, 'mail').rect).toMatchObject({ x: 680, y: 0 });
  });

  it('keeps the preferred size when moved in a small viewport', () => {
    const state = openAll('mail');
    state.move('mail', { x: 10, y: 10 }, { width: 320, height: 240 });
    expect(byId(state, 'mail').rect).toMatchObject({ width: 600, height: 400 });
  });

  it('ignores unknown windows', () => {
    const state = openAll('mail');
    for (const action of ['focus', 'minimize', 'restore', 'close']) {
      expect(state[action]('nope')).toBe(false);
    }
    expect(state.move('nope', { x: 0, y: 0 }, area)).toBe(false);
    expect(state.snapshot()).toHaveLength(1);
  });

  it('does not let a snapshot change the state', () => {
    const state = openAll('mail');
    state.snapshot()[0].rect.x = 999;
    expect(byId(state, 'mail').rect.x).toBe(100);
  });
});
