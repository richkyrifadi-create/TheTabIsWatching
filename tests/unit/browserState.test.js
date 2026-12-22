import { describe, expect, it } from 'vitest';
import {
  canGo,
  currentUrl,
  go,
  initialState,
  normalizeUrl,
  visit,
} from '../../src/apps/browser/state.js';

const HOME = 'nexus://diagnostic';
const after = (...urls) => urls.reduce(visit, initialState);

describe('browser history', () => {
  it('goes back and forward', () => {
    const state = go(after('nexus://a', 'nexus://b'), -1);
    expect(currentUrl(state)).toBe('nexus://a');
    expect(currentUrl(go(state, 1))).toBe('nexus://b');
  });

  it('stops at both ends', () => {
    expect(canGo(initialState, -1)).toBe(false);
    expect(canGo(initialState, 1)).toBe(false);
    expect(go(initialState, -1)).toBe(initialState);
  });

  it('drops the forward pages after a new visit', () => {
    const state = visit(go(after('nexus://a', 'nexus://b'), -1), 'nexus://c');
    expect(state.history).toEqual([HOME, 'nexus://a', 'nexus://c']);
    expect(canGo(state, 1)).toBe(false);
  });

  it('does not record the current page twice', () => {
    expect(visit(initialState, HOME)).toBe(initialState);
  });

  it('limits the history and stays on the newest page', () => {
    const state = after(...Array.from({ length: 80 }, (_, i) => `nexus://${i}`));
    expect(state.history).toHaveLength(50);
    expect(currentUrl(state)).toBe('nexus://79');
  });
});

it.each([
  ['nexus://archive', 'nexus://archive'],
  ['  NEXUS://Archive/ ', 'nexus://archive'],
  ['diagnostic/session', 'nexus://diagnostic/session'],
  ['', HOME],
  ['nexus://', HOME],
])('reads the address %j as %s', (input, expected) => {
  expect(normalizeUrl(input)).toBe(expected);
});
