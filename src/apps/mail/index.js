import { GameEvents } from '../../game/events.js';
import { initialState, openMessage } from './state.js';
import { renderMail } from './view.js';

export const mailApp = {
  id: 'mail',
  title: 'Mail',
  icon: 'mail',
  size: { width: 800, height: 520 },
  initialState,
  render: (params, context) =>
    renderMail(context, {
      onOpenMessage: (messageId) => {
        context.update((state) => openMessage(state, messageId));
        context.emit(GameEvents.MESSAGE_OPENED, { messageId });
      },
    }),
};
