import { icons } from './icons.js';

/** The launch icons on the desktop surface. */
export class DesktopIcons {
  #buttons = [];

  constructor({ element, shortcuts, onLaunch }) {
    for (const shortcut of shortcuts) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'desktop-icon';
      button.dataset.shortcut = shortcut.id;
      button.innerHTML = `${icons[shortcut.icon]}<span></span>`;
      button.querySelector('span').textContent = shortcut.label;
      button.addEventListener('click', () => onLaunch(shortcut));
      element.append(button);
      this.#buttons.push({ button, shortcut });
    }
  }

  /** Focuses the app's own icon, or the first icon when it has none. */
  focus(appId) {
    const own = this.#buttons.find(({ shortcut }) => shortcut.id === appId);
    (own ?? this.#buttons[0])?.button.focus();
  }
}
