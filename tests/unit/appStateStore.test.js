import { describe, expect, it, vi } from 'vitest';
import { AppStateStore } from '../../src/apps/AppStateStore.js';

const create = () => new AppStateStore([{ id: 'a', initialState: { list: [1] } }, { id: 'b' }]);

describe('AppStateStore', () => {
  it('starts from the initial state, or an empty one', () => {
    const store = create();
    expect(store.get('a')).toEqual({ list: [1] });
    expect(store.get('b')).toEqual({});
  });

  it('notifies with the next and the previous state', () => {
    const store = create();
    const listener = vi.fn();
    store.subscribe('a', listener);
    store.update('a', (state) => ({ ...state, extra: true }));
    expect(listener).toHaveBeenCalledExactlyOnceWith({ list: [1], extra: true }, { list: [1] });
  });

  it('stays silent when nothing changed', () => {
    const store = create();
    const listener = vi.fn();
    store.subscribe('a', listener);
    store.update('a', (state) => state);
    expect(listener).not.toHaveBeenCalled();
  });

  it('prevents changes from outside', () => {
    const store = create();
    expect(() => store.get('a').list.push(2)).toThrow(TypeError);
  });
});
