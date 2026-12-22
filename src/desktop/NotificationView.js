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

  hide() {
    const hadFocus = this.#element.contains(document.activeElement);
    this.#element.replaceChildren();
    if (hadFocus) this.#onFocusLost();
  }
}
