/** The fictional time at which every NEXUS OS session begins (GDD section 3). */
export const SESSION_START = '23:47';

const MINUTES_PER_DAY = 24 * 60;

/** Returns the in-game time, "HH:MM", after the given session time. */
export function formatSessionTime(elapsedMs) {
  const [startHours, startMinutes] = SESSION_START.split(':').map(Number);
  const elapsedMinutes = Math.floor(Math.max(0, elapsedMs) / 60_000);
  const total = (startHours * 60 + startMinutes + elapsedMinutes) % MINUTES_PER_DAY;
  const pad = (value) => String(value).padStart(2, '0');
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}
