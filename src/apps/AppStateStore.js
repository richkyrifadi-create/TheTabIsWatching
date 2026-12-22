/**
 * In-session state of every application, independent of its window.
 *
 * Holds plain serializable data. State objects are replaced, never mutated,
 * and are frozen so that a view cannot change them by accident.
 */
export class AppStateStore {
  #states = new Map();
  #listeners = new Map();

  constructor(apps) {
    for (const { id, initialState = {} } of apps) {
      this.#states.set(id, deepFreeze(structuredClone(initialState)));
      this.#listeners.set(id, new Set());
    }
  }

  get(id) {
    return this.#states.get(id);
  }

  /** `change` receives the current state and returns the next one. */
  update(id, change) {
    const previous = this.#states.get(id);
    const next = change(previous);
    if (next === previous) return;
    this.#states.set(id, deepFreeze(next));
    for (const listener of [...this.#listeners.get(id)]) listener(next, previous);
  }

  /** Returns a function that unsubscribes. */
  subscribe(id, listener) {
    this.#listeners.get(id).add(listener);
    return () => this.#listeners.get(id).delete(listener);
  }
}

function deepFreeze(value) {
  if (typeof value !== 'object' || value === null || Object.isFrozen(value)) return value;
  Object.values(value).forEach(deepFreeze);
  return Object.freeze(value);
}
