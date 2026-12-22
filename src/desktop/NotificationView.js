import { icons } from './icons.js';

/** Draws the notification that NotificationManager is currently showing. */
export class NotificationView {
  #element;
  #onFocusLost;

  constructor({ element, onFocusLost }) {
    this.#element = element;
    this.#onFocusLost = onFocusLost;
  }

  show({ title, time, body }, { onDismiss, onHold, onRelease }) {
    const card = document.createElement('article');
    card.className = 'notification';
    card.innerHTML = `
      <p class="notification__head"><strong></strong><time></time></p>
      <p class="notification__body"></p>
      <button type="button" aria-label="Dismiss notification">${icons.close}</button>`;
    card.querySelector('strong').textContent = title;
    card.querySelector('time').textContent = time;
    card.querySelector('.notification__body').textContent = body;
    card.querySelector('button').addEventListener('click', onDismiss);
    card.addEventListener('pointerenter', onHold);
    card.addEventListener('pointerleave', onRelease);
    card.addEventListener('focusin', onHold);
    card.addEventListener('focusout', onRelease);
    this.#element.replaceChildren(card);
  }

  /** Fades the card out. It stops reacting at once and is then removed. */
  hide() {
    const card = this.#element.firstElementChild;
    if (!card) return;
    const hadFocus = card.contains(document.activeElement);
    card.inert = true;
    card.classList.add('is-leaving');
    // With reduced motion there is no animation, so this removes it right away.
    Promise.allSettled(card.getAnimations().map((animation) => animation.finished)).then(() =>
      card.remove(),
    );
    if (hadFocus) this.#onFocusLost();
  }
}
