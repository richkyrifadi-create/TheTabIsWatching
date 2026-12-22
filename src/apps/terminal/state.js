import { terminalText } from '../../game/content/terminalText.js';

const MAX_LINES = 200;
const MAX_HISTORY = 50;

/** `draft` is the text in the prompt. `historyIndex` counts back from the newest entry. */
export const initialState = {
  lines: terminalText.greeting.map((text) => ({ kind: 'output', text })),
  history: [],
  historyIndex: 0,
  draft: '',
};

export function submit(state, input, { output, clear }) {
  const lines = clear
    ? []
    : [
        ...state.lines,
        { kind: 'input', text: input },
        ...output.map((text) => ({ kind: 'output', text })),
      ];
  return {
    lines: lines.slice(-MAX_LINES),
    history: input.trim() ? [...state.history, input].slice(-MAX_HISTORY) : state.history,
    historyIndex: 0,
    draft: '',
  };
}

export function setDraft(state, draft) {
  return state.draft === draft ? state : { ...state, draft };
}

/** Moves through earlier input: 1 is older, -1 is newer. */
export function recall(state, step) {
  const historyIndex = Math.min(Math.max(state.historyIndex + step, 0), state.history.length);
  if (historyIndex === state.historyIndex) return state;
  const draft = historyIndex === 0 ? '' : state.history.at(-historyIndex);
  return { ...state, historyIndex, draft };
}
