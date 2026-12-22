/** Small synchronous publish/subscribe bus for communication between modules. */
export function createEventBus() {
  const listeners = new Map();

  return {
    /** Subscribes to an event and returns a function that unsubscribes. */
    on(type, handler) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(handler);
      return () => listeners.get(type)?.delete(handler);
    },

    emit(type, payload) {
      // Copied first, so a handler may unsubscribe while the event is delivered.
      for (const handler of [...(listeners.get(type) ?? [])]) handler(payload);
    },
  };
}
