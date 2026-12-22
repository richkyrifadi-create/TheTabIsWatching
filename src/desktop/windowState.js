/**
 * Window rules without any DOM: lifecycle, z-order, and viewport bounds.
 * WindowManager owns one instance and draws whatever this says.
 */

/**
 * Fits a window into the work area. The size shrinks before the position is
 * clamped, so the whole window, controls included, always stays reachable.
 */
export function fitRect(rect, area) {
  const width = Math.min(rect.width, area.width);
  const height = Math.min(rect.height, area.height);
  return {
    x: clamp(rect.x, 0, area.width - width),
    y: clamp(rect.y, 0, area.height - height),
    width,
    height,
  };
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export class WindowState {
  /** id -> { id, rect, minimized }, in the order the windows were opened. */
  #windows = new Map();
  /** Window ids from back to front. */
  #order = [];

  has(id) {
    return this.#windows.has(id);
  }

  /** The frontmost window that is not minimized, or null. */
  get activeId() {
    return this.#order.findLast((id) => !this.#windows.get(id).minimized) ?? null;
  }

  /** Opens a window. An app that is already open is brought back instead. */
  open(id, rect) {
    if (this.has(id)) return this.restore(id);
    this.#windows.set(id, { id, rect: { ...rect }, minimized: false });
    this.#order.push(id);
    return true;
  }

  /** Brings a visible window to the front. */
  focus(id) {
    const win = this.#windows.get(id);
    if (!win || win.minimized) return false;
    this.#raise(id);
    return true;
  }

  minimize(id) {
    const win = this.#windows.get(id);
    if (!win || win.minimized) return false;
    win.minimized = true;
    return true;
  }

  /** Shows a window, if it was minimized, and brings it to the front. */
  restore(id) {
    const win = this.#windows.get(id);
    if (!win) return false;
    win.minimized = false;
    this.#raise(id);
    return true;
  }

  close(id) {
    if (!this.#windows.delete(id)) return false;
    this.#order = this.#order.filter((other) => other !== id);
    return true;
  }

  /** Moves a window, keeping it inside the work area. */
  move(id, { x, y }, area) {
    const win = this.#windows.get(id);
    if (!win) return false;
    const fitted = fitRect({ ...win.rect, x, y }, area);
    // Only the position is stored: a small viewport must not shrink the
    // window for good.
    win.rect = { ...win.rect, x: fitted.x, y: fitted.y };
    return true;
  }

  /** Read-only view of every window, in the order they were opened. */
  snapshot() {
    const activeId = this.activeId;
    return [...this.#windows.values()].map(({ id, rect, minimized }) => ({
      id,
      rect: { ...rect },
      minimized,
      active: id === activeId,
      z: this.#order.indexOf(id) + 1,
    }));
  }

  #raise(id) {
    this.#order = [...this.#order.filter((other) => other !== id), id];
  }
}
