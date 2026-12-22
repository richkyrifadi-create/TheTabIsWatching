import { GameEvents } from '../../game/events.js';
import { currentUrl, findPage, go, initialState, visit } from './state.js';
import { renderBrowser } from './view.js';

export const browserApp = {
  id: 'browser',
  title: 'Browser',
  icon: 'browser',
  size: { width: 860, height: 560 },
  initialState,
  onOpen: ({ url }, context) => {
    if (url) navigate(context, (state) => visit(state, url));
  },
  render: (params, context) =>
    renderBrowser(context, {
      onVisit: (url) => navigate(context, (state) => visit(state, url)),
      onGo: (step) => navigate(context, (state) => go(state, step)),
    }),
};

/** Changes the page and reports the visit, also when the page stays the same. */
function navigate(context, change) {
  context.update(change);
  const url = currentUrl(context.state);
  const locked = findPage(url)?.locked;
  context.emit(locked ? GameEvents.PAGE_ACCESS_DENIED : GameEvents.PAGE_VISITED, { url });
}
