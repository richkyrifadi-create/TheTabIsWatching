import { el } from '../../utils/dom.js';

const PROMPT = 'nexus>';
const RECALL_KEYS = { ArrowUp: 1, ArrowDown: -1 };

export function renderTerminal(context, { onDraft, onRecall, onSubmit }) {
  const output = el('div', { class: 'terminal__output', role: 'log', 'aria-label': 'Output' });
  const input = el('input', {
    type: 'text',
    'aria-label': 'Command',
    'data-autofocus': true,
    autocomplete: 'off',
    autocapitalize: 'off',
    spellcheck: 'false',
    maxlength: '120',
    on: {
      input: () => onDraft(input.value),
      keydown: (event) => {
        if (!RECALL_KEYS[event.key]) return;
        event.preventDefault();
        onRecall(RECALL_KEYS[event.key]);
      },
    },
  });
  const form = el(
    'form',
    {
      class: 'terminal__prompt',
      on: {
        submit: (event) => {
          event.preventDefault();
          onSubmit(input.value);
        },
      },
    },
    el('span', { 'aria-hidden': 'true' }, PROMPT),
    input,
  );
  const element = el('div', { class: 'app terminal' }, output, form);

  let shown = [];
  const updateLines = ({ lines }) => {
    // Appends only what is new, so that screen readers do not repeat the log.
    const isContinued = shown.length > 0 && lines[0] === shown[0];
    if (!isContinued) output.replaceChildren();
    output.append(...lines.slice(isContinued ? shown.length : 0).map(renderLine));
    shown = lines;
    element.scrollTop = element.scrollHeight;
  };
  const updateDraft = ({ draft }) => {
    // Writing an unchanged value would move the caret to the end.
    if (input.value !== draft) input.value = draft;
  };

  updateLines(context.state);
  updateDraft(context.state);
  context.onChange((state, previous) => {
    if (state.lines !== previous.lines) updateLines(state);
    updateDraft(state);
  });

  // A click anywhere returns to the prompt, unless the player is selecting text.
  element.addEventListener('click', () => {
    if (getSelection().isCollapsed) input.focus({ preventScroll: true });
  });
  return element;
}

function renderLine({ kind, text }) {
  return el('p', { class: `is-${kind}` }, kind === 'input' ? `${PROMPT} ${text}` : text);
}
