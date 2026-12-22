import { icons } from '../../desktop/icons.js';
import { HOME_URL, browserPages } from '../../game/content/browserPages.js';
import { el } from '../../utils/dom.js';
import { canGo, currentUrl, findPage, normalizeUrl } from './state.js';

export function renderBrowser(context, { onVisit, onGo }) {
  const tool = (label, icon, onClick) =>
    el('button', {
      type: 'button',
      class: 'tool-button',
      'aria-label': label,
      html: icons[icon],
      on: { click: onClick },
    });

  const back = tool('Back', 'back', () => onGo(-1));
  const forward = tool('Forward', 'forward', () => onGo(1));
  const home = tool('Dashboard', 'home', () => onVisit(HOME_URL));
  const address = el('input', {
    type: 'text',
    class: 'browser__address',
    'aria-label': 'Address',
    autocomplete: 'off',
    autocapitalize: 'off',
    spellcheck: 'false',
  });
  const form = el(
    'form',
    {
      class: 'toolbar',
      on: {
        submit: (event) => {
          event.preventDefault();
          const url = normalizeUrl(address.value);
          address.value = url;
          onVisit(url);
        },
      },
    },
    back,
    forward,
    home,
    address,
  );
  const viewport = el('div', { class: 'browser__viewport', tabindex: '-1' });

  const update = (state) => {
    const hadFocus = viewport.contains(document.activeElement);
    const url = currentUrl(state);
    address.value = url;
    viewport.replaceChildren(renderPage(url, onVisit));
    viewport.scrollTop = 0;
    // The link that was used is gone now, so its focus moves to the new page.
    if (hadFocus) viewport.focus();
    setEnabled(back, canGo(state, -1), address);
    setEnabled(forward, canGo(state, 1), address);
  };
  update(context.state);
  context.onChange(update);

  return el('div', { class: 'app browser' }, form, viewport);
}

/** A disabled button loses keyboard focus, so hand it over first. */
function setEnabled(button, enabled, fallback) {
  if (!enabled && button === document.activeElement) fallback.focus();
  button.disabled = !enabled;
}

function renderPage(url, onVisit) {
  const page = findPage(url);
  if (!page) {
    return el(
      'article',
      { class: 'page page--message' },
      el('h2', {}, 'Page not found'),
      el('p', {}, `There is no page at ${url}.`),
      el(
        'button',
        { type: 'button', class: 'button', on: { click: () => onVisit(HOME_URL) } },
        'Go to the dashboard',
      ),
    );
  }

  return el(
    'article',
    { class: 'page' },
    el(
      'header',
      { class: 'page__header' },
      el('p', { class: 'page__brand', html: icons.mark }, 'NEXUS Diagnostic'),
      el(
        'nav',
        { 'aria-label': 'NEXUS Diagnostic' },
        ...browserPages.map((target) =>
          el(
            'button',
            {
              type: 'button',
              'aria-current': target === page && 'page',
              on: { click: () => onVisit(target.url) },
            },
            target.title,
            target.locked && el('span', { class: 'lock', html: icons.lock }),
            target.locked && el('span', { class: 'visually-hidden' }, ' (restricted)'),
          ),
        ),
      ),
    ),
    el(
      'div',
      { class: page.locked ? 'page__body page__body--locked' : 'page__body' },
      page.locked && el('span', { class: 'page__lock', html: icons.lock }),
      el('h2', {}, page.title),
      el('p', {}, page.intro),
      page.facts &&
        el(
          'dl',
          { class: 'facts' },
          ...page.facts.map(([term, value]) =>
            el('div', {}, el('dt', {}, term), el('dd', {}, value)),
          ),
        ),
    ),
  );
}
