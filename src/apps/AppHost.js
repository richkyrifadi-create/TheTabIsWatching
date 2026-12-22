import { GameEvents } from '../game/events.js';

/**
 * Application lifecycle without any DOM.
 *
 * A session lasts from opening an app's window until closing it. It owns the
 * subscriptions of that window, while the app's state stays in the store.
 */
export class AppHost {
  #apps;
  #store;
  #bus;
  #sessions = new Map();

  constructor({ apps, store, bus }) {
    this.#apps = new Map(apps.map((app) => [app.id, app]));
    this.#store = store;
    this.#bus = bus;
  }

  /**
   * Starts a session, or reuses the running one. `isNew` tells the caller
   * whether the app has to be rendered.
   */
  open(id, params = {}) {
    const app = this.#apps.get(id);
    const isNew = !this.#sessions.has(id);
    if (isNew) this.#sessions.set(id, this.#createSession(id));
    const session = this.#sessions.get(id);
    session.params = params;
    app.onOpen?.(params, session.context);
    this.#bus.emit(GameEvents.APP_OPENED, { appId: id });
    return { isNew, context: session.context };
  }

  /** Ends the session. The app's state is kept. */
  close(id) {
    const session = this.#sessions.get(id);
    if (!session) return false;
    session.unsubscribe.forEach((stop) => stop());
    this.#sessions.delete(id);
    return true;
  }

  title(id) {
    const app = this.#apps.get(id);
    const { params, context } = this.#sessions.get(id);
    return app.titleFor?.(params, context) ?? app.title;
  }

  /** What an app may use: its own state, and events to the rest of the game. */
  #createSession(id) {
    const store = this.#store;
    const unsubscribe = [];
    const context = {
      get state() {
        return store.get(id);
      },
      update: (change) => store.update(id, change),
      /** Ends by itself when the window closes. */
      onChange: (listener) => {
        unsubscribe.push(store.subscribe(id, listener));
      },
      emit: (type, payload) => this.#bus.emit(type, payload),
    };
    return { context, unsubscribe, params: {} };
  }
}
