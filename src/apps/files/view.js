import { icons } from '../../desktop/icons.js';
import { el } from '../../utils/dom.js';
import { findEntry, pathTo } from './state.js';

const KIND_ICONS = { folder: 'folder', text: 'files', shortcut: 'nexus' };
const KIND_LABELS = { folder: 'Folder', text: 'Text file', shortcut: 'Shortcut' };

export function renderFiles(context, { onOpenEntry }) {
  const path = el('ol', {});
  const list = el('ul', { class: 'files__list', 'aria-label': 'Folder contents', tabindex: '-1' });
  const preview = el('section', { class: 'files__preview', 'aria-label': 'Preview' });

  const updateFolder = ({ folderId }) => {
    const hadFocus = path.contains(document.activeElement) || list.contains(document.activeElement);
    path.replaceChildren(...pathTo(folderId).map((entry) => renderCrumb(entry, folderId, onOpenEntry)));
    const { children } = findEntry(folderId);
    list.replaceChildren(
      ...children.map((id) => renderEntry(findEntry(id), onOpenEntry)),
      ...(children.length === 0 ? [el('li', { class: 'empty' }, 'This folder is empty.')] : []),
    );
    if (hadFocus) (list.querySelector('button') ?? list).focus();
  };

  const updateSelection = ({ selectedId }) => {
    for (const button of list.querySelectorAll('button')) {
      if (button.dataset.entry === selectedId) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    }
    preview.hidden = selectedId === null;
    preview.replaceChildren(...(selectedId ? renderPreview(findEntry(selectedId)) : []));
    preview.scrollTop = 0;
  };

  updateFolder(context.state);
  updateSelection(context.state);
  context.onChange((state, previous) => {
    if (state.folderId !== previous.folderId) updateFolder(state);
    updateSelection(state);
  });

  return el(
    'div',
    { class: 'app files' },
    el('nav', { class: 'toolbar files__path', 'aria-label': 'Path' }, path),
    el('div', { class: 'files__panes' }, list, preview),
  );
}

function renderCrumb({ id, name }, folderId, onOpenEntry) {
  const isCurrent = id === folderId;
  return el(
    'li',
    {},
    isCurrent
      ? el('span', { 'aria-current': 'page' }, name)
      : el('button', { type: 'button', on: { click: () => onOpenEntry(id) } }, name),
  );
}

function renderEntry({ id, kind, name, locked }, onOpenEntry) {
  return el(
    'li',
    {},
    el(
      'button',
      { type: 'button', 'data-entry': id, html: icons[KIND_ICONS[kind]], on: { click: () => onOpenEntry(id) } },
      el('span', { class: 'files__name' }, name),
      el('span', { class: 'files__kind' }, locked ? 'Restricted' : KIND_LABELS[kind]),
    ),
  );
}

function renderPreview({ name, text, locked, requirement }) {
  if (locked) {
    return [
      el('span', { class: 'files__lock', html: icons.lock }),
      el('h2', {}, 'Access denied'),
      el('p', { role: 'status' }, requirement),
    ];
  }
  return [el('h2', {}, name), el('pre', {}, text)];
}
