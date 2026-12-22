import { SESSION_START } from './systemClock.js';

/** Opening notifications, in order. Copy comes from GDD section 3. */
export const openingNotifications = [
  {
    id: 'boot.system-ready',
    title: 'NEXUS OS',
    time: SESSION_START,
    body: 'SYSTEM READY',
    durationMs: 4000,
  },
  {
    id: 'boot.previous-session',
    title: 'SYSTEM NOTIFICATION',
    time: SESSION_START,
    body: 'Welcome back.\nYour previous session was not properly terminated.',
    durationMs: 14000,
  },
];
