import { renderPlaceholder } from '../placeholder.js';

export const mailApp = {
  id: 'mail',
  title: 'Mail',
  icon: 'mail',
  size: { width: 800, height: 520 },
  render: () =>
    renderPlaceholder({
      icon: 'mail',
      heading: 'No mailbox connected',
      text: 'Placeholder. Messages arrive in M2.',
    }),
};
