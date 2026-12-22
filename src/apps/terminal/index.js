import { GameEvents } from '../../game/events.js';
import { runCommand } from './commands.js';
import { initialState, recall, setDraft, submit } from './state.js';
import { renderTerminal } from './view.js';

export const terminalApp = {
  id: 'terminal',
  title: 'Terminal',
  icon: 'terminal',
  size: { width: 660, height: 420 },
  initialState,
  render: (params, context) =>
    renderTerminal(context, {
      onDraft: (text) => context.update((state) => setDraft(state, text)),
      onRecall: (step) => context.update((state) => recall(state, step)),
      onSubmit: (input) => execute(context, input),
    }),
};

function execute(context, input) {
  const result = runCommand(input);
  context.update((state) => submit(state, input, result));
  if (result.command === undefined) return;
  context.emit(GameEvents.COMMAND_RUN, { command: result.command });
  if (result.launch) {
    context.emit(GameEvents.APP_LAUNCH_REQUESTED, { appId: result.launch, params: {} });
  }
}
