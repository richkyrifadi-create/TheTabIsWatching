import { AppHost } from '../apps/AppHost.js';
import { AppStateStore } from '../apps/AppStateStore.js';
import { GameEvents } from '../game/events.js';
import { createEventBus } from '../utils/eventBus.js';
import { DesktopIcons } from './DesktopIcons.js';
import { NotificationManager } from './NotificationManager.js';
import { NotificationView } from './NotificationView.js';
import { openingNotifications } from './openingContent.js';
import { Taskbar } from './Taskbar.js';
import { WindowManager } from './WindowManager.js';

const BOOT_MS = 2400;
const BOOT_REDUCED_MOTION_MS = 900;
const BOOT_FADE_MS = 600;
const QUIET_DESKTOP_MS = 1600;

/** Wires the desktop shell together and runs the boot sequence. */
export class DesktopController {
  #boot;
  #desktop;
  #windows;
  #taskbar;
  #icons;
  #notifications;

  constructor({ root, apps, shortcuts }) {
    const bus = createEventBus();
    this.#boot = root.querySelector('#boot');
    this.#desktop = root.querySelector('#desktop');

    this.#windows = new WindowManager({
      layer: root.querySelector('#window-layer'),
      apps,
      host: new AppHost({ apps, bus, store: new AppStateStore(apps) }),
      bus,
      // A minimized app is still on the taskbar; a closed one only has its icon.
      onFocusLost: (id) => this.#taskbar.focusApp(id) || this.#icons.focus(id),
    });
    this.#taskbar = new Taskbar({
      element: root.querySelector('#taskbar'),
      apps,
      bus,
      onSelect: (id) => this.#windows.toggle(id),
    });
    this.#icons = new DesktopIcons({
      element: root.querySelector('#desktop-icons'),
      shortcuts,
      onLaunch: ({ appId, params }) => this.#windows.open(appId, params),
    });
    this.#notifications = new NotificationManager({
      view: new NotificationView({
        element: root.querySelector('#notifications'),
        onFocusLost: () => this.#windows.focusActive() || this.#icons.focus(),
      }),
    });
    bus.on(GameEvents.APP_LAUNCH_REQUESTED, ({ appId, params }) => {
      this.#windows.open(appId, params);
    });
  }

  start() {
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(
      () => finish(),
      reducedMotion ? BOOT_REDUCED_MOTION_MS : BOOT_MS,
    );
    const finish = () => {
      clearTimeout(timer);
      removeEventListener('pointerdown', finish);
      removeEventListener('keydown', finish);
      this.#showDesktop();
    };
    // Any press skips the boot animation.
    addEventListener('pointerdown', finish);
    addEventListener('keydown', finish);
  }

  #showDesktop() {
    this.#desktop.inert = false;
    this.#boot.classList.add('is-done');
    setTimeout(() => this.#boot.remove(), BOOT_FADE_MS);
    this.#taskbar.setStatus('Ready');
    this.#taskbar.startClock();
    setTimeout(() => {
      for (const notification of openingNotifications) {
        this.#notifications.notify(notification);
      }
    }, QUIET_DESKTOP_MS);
  }
}
