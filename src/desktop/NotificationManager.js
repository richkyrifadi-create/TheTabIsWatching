const DEFAULT_DURATION_MS = 7000;

/**
 * Shows notifications one at a time, in order, with a pause between them.
 * Drawing is left to the view, so the queue can be tested without a DOM.
 *
 * View contract: show(notification, { onDismiss, onHold, onRelease }) and hide().
 */
export class NotificationManager {
  #view;
  #gapMs;
  #queue = [];
  #current = null;
  #resting = false;
  #timer = null;

  constructor({ view, gapMs = 1500 }) {
    this.#view = view;
    this.#gapMs = gapMs;
  }

  /** @param {{ title: string, time: string, body: string, durationMs?: number }} notification */
  notify(notification) {
    this.#queue.push(notification);
    this.#showNext();
  }

  dismiss() {
    if (!this.#current) return;
    clearTimeout(this.#timer);
    this.#current = null;
    this.#resting = true;
    this.#view.hide();
    setTimeout(() => {
      this.#resting = false;
      this.#showNext();
    }, this.#gapMs);
  }

  #showNext() {
    if (this.#current || this.#resting || this.#queue.length === 0) return;
    this.#current = this.#queue.shift();
    this.#view.show(this.#current, {
      onDismiss: () => this.dismiss(),
      // Reading time does not run out while the player points at the message.
      onHold: () => clearTimeout(this.#timer),
      onRelease: () => this.#startTimer(),
    });
    this.#startTimer();
  }

  #startTimer() {
    clearTimeout(this.#timer);
    if (!this.#current) return;
    this.#timer = setTimeout(
      () => this.dismiss(),
      this.#current.durationMs ?? DEFAULT_DURATION_MS,
    );
  }
}
