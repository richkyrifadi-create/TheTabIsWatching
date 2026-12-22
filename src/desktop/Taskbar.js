import { icons } from './icons.js';
import { SESSION_START, formatSessionTime } from './systemClock.js';

/** Bottom bar: OS mark, open-app indicators, system status, and clock. */
export class Taskbar {
  #apps;
  #onSelect;
  #list;
  #status;
  #clock;
  #items = new Map();

  constructor({ element, apps, bus, onSelect }) {
    this.#apps = new Map(apps.map((app) => [app.id, app]));
    this.#onSelect = onSelect;
    element.innerHTML = `
      <div class="taskbar__brand">${icons.mark}<span>NEXUS OS</span></div>
      <ul class="taskbar__apps" aria-label="Open applications"></ul>
      <div class="taskbar__tray">
        <span class="taskbar__status">Starting</span>
        <time class="taskbar__clock" aria-label="System time">${SESSION_START}</time>
      </div>`;
    this.#list = element.querySelector('.taskbar__apps');
    this.#status = element.querySelector('.taskbar__status');
    this.#clock = element.querySelector('.taskbar__clock');
    bus.on('windows:changed', (windows) => this.#render(windows));
  }

  setStatus(text) {
    this.#status.textContent = text;
  }

  startClock() {
    const startedAt = performance.now();
    setInterval(() => {
      const time = formatSessionTime(performance.now() - startedAt);
      if (this.#clock.textContent !== time) this.#clock.textContent = time;
    }, 1000);
  }

  focusApp(id) {
    const button = this.#items.get(id)?.querySelector('button');
    button?.focus();
    return Boolean(button);
  }

  /** Updates items in place, so a focused button keeps keyboard focus. */
  #render(windows) {
    const openIds = new Set(windows.map((win) => win.id));
    for (const [id, item] of this.#items) {
      if (openIds.has(id)) continue;
      item.remove();
      this.#items.delete(id);
    }
    for (const win of windows) {
      if (!this.#items.has(win.id)) this.#addItem(win.id);
      const { title } = this.#apps.get(win.id);
      const button = this.#items.get(win.id).querySelector('button');
      button.classList.toggle('is-active', win.active);
      button.classList.toggle('is-minimized', win.minimized);
      button.setAttribute('aria-pressed', String(win.active));
      button.setAttribute('aria-label', win.minimized ? `${title}, minimized` : title);
    }
  }

  #addItem(id) {
    const { title, icon } = this.#apps.get(id);
    const item = document.createElement('li');
    item.innerHTML = `<button type="button" class="taskbar__app">${icons[icon]}<span></span></button>`;
    item.querySelector('span').textContent = title;
    item.querySelector('button').addEventListener('click', () => this.#onSelect(id));
    this.#items.set(id, item);
    this.#list.append(item);
  }
}
