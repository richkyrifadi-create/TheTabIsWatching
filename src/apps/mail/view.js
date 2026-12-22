import { mailMessages } from '../../game/content/mailMessages.js';
import { el } from '../../utils/dom.js';
import { findMessage, isUnread } from './state.js';

export function renderMail(context, { onOpenMessage }) {
  const rows = mailMessages.map((message) => {
    const unread = el('span', { class: 'visually-hidden' }, 'Unread. ');
    const button = el(
      'button',
      { type: 'button', on: { click: () => onOpenMessage(message.id) } },
      unread,
      el('span', { class: 'mail__from' }, message.from),
      el('time', {}, message.time),
      el('span', { class: 'mail__subject' }, message.subject),
    );
    return { id: message.id, button, unread };
  });
  const reader = el('section', { class: 'mail__reader', 'aria-label': 'Message' });

  const update = (state) => {
    for (const { id, button, unread } of rows) {
      unread.hidden = !isUnread(state, id);
      button.classList.toggle('is-unread', isUnread(state, id));
      if (id === state.selectedId) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    }
    reader.replaceChildren(renderMessage(findMessage(state.selectedId)));
    reader.scrollTop = 0;
  };
  update(context.state);
  context.onChange(update);

  return el(
    'div',
    { class: 'app mail' },
    el(
      'nav',
      { class: 'mail__list', 'aria-label': 'Inbox' },
      el('h2', {}, 'Inbox'),
      el('ul', {}, ...rows.map(({ button }) => el('li', {}, button))),
    ),
    reader,
  );
}

function renderMessage(message) {
  if (!message) return el('p', { class: 'empty' }, 'Select a message to read it.');
  return el(
    'article',
    {},
    el('h2', {}, message.subject),
    el('p', { class: 'mail__meta' }, `From ${message.from}, ${message.time}`),
    ...message.body.map((paragraph) => el('p', {}, paragraph)),
  );
}
