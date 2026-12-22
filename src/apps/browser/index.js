import { renderPlaceholder } from '../placeholder.js';

export const browserApp = {
  id: 'browser',
  title: 'Browser',
  icon: 'browser',
  size: { width: 860, height: 560 },
  render: () =>
    renderPlaceholder({
      icon: 'browser',
      heading: 'No page loaded',
      text: 'Placeholder. The NEXUS Diagnostic dashboard arrives in M2.',
    }),
};
