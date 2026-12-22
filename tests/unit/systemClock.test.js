import { expect, it } from 'vitest';
import { formatSessionTime } from '../../src/desktop/systemClock.js';

const minutes = (count) => count * 60_000;

it.each([
  [0, '23:47'],
  [minutes(1) - 1, '23:47'],
  [minutes(1), '23:48'],
  [minutes(13), '00:00'],
  [minutes(25), '00:12'],
  [-5000, '23:47'],
])('shows the in-game time after %d ms as %s', (elapsed, expected) => {
  expect(formatSessionTime(elapsed)).toBe(expected);
});
