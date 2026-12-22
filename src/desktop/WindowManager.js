import { icons } from './icons.js';
import { WindowState, fitRect } from './windowState.js';

const CASCADE_STEP = 34;
const KEYBOARD_MOVE_STEP = 24;

const MOVE_KEYS = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

/**
 * Creates, positions, and removes window elements.
 *
 * Emits `windows:changed` with a snapshot after every lifecycle or focus change.
 * `onFocusLost(id)` is called when the window that held keyboard focus goes
 * away and no other window can take the focus.
 */
export class WindowManager {
  #layer;
  #apps;
  #host;
  #bus;
  #onFocusLost;
  #state = new WindowState();
  #views = new Map();

  constructor({ layer, apps, host, bus, onFocusLost }) {
    this.#layer = layer;
    this.#apps = new Map(apps.map((app) => [app.id, app]));
    this.#host = host;
    this.#bus = bus;
    this.#onFocusLost = onFocusLost;
    new ResizeObserver(() => this.#layout()).observe(layer);
  }

  /**
   * Opens an app, or brings its existing window to the front. Content is
   * rendered once per window; after that, the app updates itself from its state.
   */
  open(id, params = {}) {
    const app = this.#apps.get(id);
    if (!app) {
      if (import.meta.env.DEV) console.warn(`WindowManager: unknown app "${id}"`);
      return false;
    }
    const { isNew, context } = this.#host.open(id, params);
    if (isNew) {
      this.#state.open(id, this.#initialRect(app));
      const view = this.#createView(app);
      this.#views.set(id, view);
      view.content.append(app.render(params, context));
      context.onChange(() => this.#updateTitle(id));
    } else {
      this.#state.restore(id);
    }
    this.#updateTitle(id);
    this.#update();
    this.#focusElement(id);
    return true;
  }

  focus(id) {
    if (!this.#state.focus(id)) return false;
    this.#update();
    this.#focusElement(id);
    return true;
  }

  minimize(id) {
    return this.#dismiss(id, () => this.#state.minimize(id));
  }

  restore(id) {
    if (!this.#state.restore(id)) return false;
    this.#update();
    this.#focusElement(id);
    return true;
  }

  close(id) {
    return this.#dismiss(id, () => {
      if (!this.#state.close(id)) return false;
      this.#host.close(id);
      this.#views.get(id).element.remove();
      this.#views.delete(id);
      return true;
    });
  }

  /** Taskbar behavior: minimize the active window, otherwise bring it back. */
  toggle(id) {
    return this.#state.activeId === id ? this.minimize(id) : this.restore(id);
  }

  /** Moves keyboard focus to the active window. Returns false if there is none. */
  focusActive() {
    const id = this.#state.activeId;
    if (id) this.#focusElement(id);
    return id !== null;
  }

  /** Hides or removes a window and hands keyboard focus to the next one. */
  #dismiss(id, change) {
    const hadFocus = this.#views.get(id)?.element.contains(document.activeElement);
    if (!change()) return false;
    this.#update();
    if (hadFocus && !this.focusActive()) this.#onFocusLost(id);
    return true;
  }

  #workArea() {
    return { width: this.#layer.clientWidth, height: this.#layer.clientHeight };
  }

  /** Centered, with a fixed offset per app so that windows never fully overlap. */
  #initialRect({ id, size }) {
    const area = this.#workArea();
    const index = [...this.#apps.keys()].indexOf(id);
    const offset = (index - (this.#apps.size - 1) / 2) * CASCADE_STEP;
    return fitRectPosition(
      {
        x: Math.round((area.width - size.width) / 2 + offset),
        y: Math.round((area.height - size.height) / 2 + offset),
        ...size,
      },
      area,
    );
  }

  #createView(app) {
    const titleId = `window-title-${app.id}`;
    const element = document.createElement('section');
    element.className = 'window';
    element.dataset.app = app.id;
    element.tabIndex = -1;
    element.setAttribute('role', 'dialog');
    element.setAttribute('aria-labelledby', titleId);
    element.innerHTML = `
      <header class="window__bar">
        <button type="button" class="window__tab" aria-describedby="window-move-hint">
          ${icons[app.icon]}<span class="window__title" id="${titleId}"></span>
        </button>
        <div class="window__controls">
          <button type="button" data-action="minimize">${icons.minimize}</button>
          <button type="button" data-action="close">${icons.close}</button>
        </div>
      </header>
      <div class="window__content"></div>`;

    const minimize = element.querySelector('[data-action="minimize"]');
    const close = element.querySelector('[data-action="close"]');
    minimize.setAttribute('aria-label', `Minimize ${app.title}`);
    close.setAttribute('aria-label', `Close ${app.title}`);
    minimize.addEventListener('click', () => this.minimize(app.id));
    close.addEventListener('click', () => this.close(app.id));

    // Covers both the pointer and Tab moving into a window at the back.
    const raise = () => {
      if (this.#state.activeId !== app.id && this.#state.focus(app.id)) this.#update();
    };
    element.addEventListener('pointerdown', raise);
    element.addEventListener('focusin', raise);

    this.#enableMoving(app.id, element);
    this.#layer.append(element);
    return {
      element,
      title: element.querySelector('.window__title'),
      content: element.querySelector('.window__content'),
    };
  }

  #enableMoving(id, element) {
    const bar = element.querySelector('.window__bar');
    let grab = null;

    bar.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 || event.target.closest('.window__controls')) return;
      const { x, y } = this.#fittedRect(id);
      grab = { x: event.clientX - x, y: event.clientY - y };
      bar.setPointerCapture(event.pointerId);
    });
    bar.addEventListener('pointermove', (event) => {
      if (grab) this.#moveTo(id, event.clientX - grab.x, event.clientY - grab.y);
    });
    bar.addEventListener('lostpointercapture', () => {
      grab = null;
    });

    element.querySelector('.window__tab').addEventListener('keydown', (event) => {
      const direction = MOVE_KEYS[event.key];
      if (!direction || event.altKey || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      const { x, y } = this.#fittedRect(id);
      this.#moveTo(
        id,
        x + direction[0] * KEYBOARD_MOVE_STEP,
        y + direction[1] * KEYBOARD_MOVE_STEP,
      );
    });
  }

  #moveTo(id, x, y) {
    if (this.#state.move(id, { x, y }, this.#workArea())) this.#layout();
  }

  #fittedRect(id) {
    const { rect } = this.#state.snapshot().find((win) => win.id === id);
    return fitRect(rect, this.#workArea());
  }

  /** Focuses the element an app marked with `data-autofocus`, or the window. */
  #focusElement(id) {
    const { element } = this.#views.get(id);
    const target = element.querySelector('[data-autofocus]') ?? element;
    target.focus({ preventScroll: true });
  }

  #updateTitle(id) {
    this.#views.get(id).title.textContent = this.#host.title(id);
  }

  #update() {
    this.#layout();
    this.#bus.emit('windows:changed', this.#state.snapshot());
  }

  #layout() {
    const area = this.#workArea();
    for (const { id, rect, minimized, active, z } of this.#state.snapshot()) {
      const { element } = this.#views.get(id);
      const { x, y, width, height } = fitRect(rect, area);
      element.hidden = minimized;
      element.classList.toggle('is-active', active);
      Object.assign(element.style, {
        zIndex: z,
        left: `${x}px`,
        top: `${y}px`,
        width: `${width}px`,
        height: `${height}px`,
      });
    }
  }
}

/** Clamps the position but keeps the preferred size, for when space returns. */
function fitRectPosition(rect, area) {
  const { x, y } = fitRect(rect, area);
  return { ...rect, x, y };
}
