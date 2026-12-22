import { HOME_URL, browserPages } from '../../game/content/browserPages.js';

const MAX_HISTORY = 50;

/** The browser's own history. It never touches the real browser's history. */
export const initialState = { history: [HOME_URL], index: 0 };

export const currentUrl = ({ history, index }) => history[index];

export const canGo = ({ history, index }, step) => history[index + step] !== undefined;

export const findPage = (url) => browserPages.find((page) => page.url === url) ?? null;

/** Accepts harmless variations: case, spaces, a missing scheme, a final slash. */
export function normalizeUrl(input) {
  const path = input
    .trim()
    .toLowerCase()
    .replace(/^nexus:\/*/, '')
    .replace(/\/+$/, '');
  return path ? `nexus://${path}` : HOME_URL;
}

/** Visiting a page drops the pages that "forward" would have led to. */
export function visit(state, url) {
  if (url === currentUrl(state)) return state;
  const history = [...state.history.slice(0, state.index + 1), url].slice(-MAX_HISTORY);
  return { history, index: history.length - 1 };
}

export function go(state, step) {
  return canGo(state, step) ? { ...state, index: state.index + step } : state;
}
