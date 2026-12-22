import { expect, it } from 'vitest';
import { initialState, isUnread, openMessage } from '../../src/apps/mail/state.js';

const A = 'mail.session-restored';
const B = 'mail.project-discontinued';

it('marks only the opened message as read', () => {
  const state = openMessage(initialState, A);
  expect(state.selectedId).toBe(A);
  expect(isUnread(state, A)).toBe(false);
  expect(isUnread(state, B)).toBe(true);
});

it('keeps read messages read, without listing them twice', () => {
  const state = [A, B, A].reduce(openMessage, initialState);
  expect(state).toEqual({ selectedId: A, readIds: [A, B] });
});

it('ignores an unknown message', () => {
  expect(openMessage(initialState, 'nope')).toBe(initialState);
});
