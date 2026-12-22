import { renderPlaceholder } from '../placeholder.js';

export const terminalApp = {
  id: 'terminal',
  title: 'Terminal',
  icon: 'terminal',
  size: { width: 660, height: 420 },
  render: () =>
    renderPlaceholder({
      icon: 'terminal',
      heading: 'No session attached',
      text: 'Placeholder. Commands arrive in M2.',
    }),
};
