import { GameEvents } from '../../game/events.js';
import { findEntry, initialState, openFolder, select } from './state.js';
import { renderFiles } from './view.js';

export const filesApp = {
  id: 'files',
  title: 'Files',
  icon: 'files',
  size: { width: 740, height: 480 },
  initialState,
  /** `folderId` is set when Files is opened through a folder on the desktop. */
  onOpen: ({ folderId }, context) => {
    if (folderId) context.update((state) => openFolder(state, folderId));
  },
  titleFor: (params, context) => `Files: ${findEntry(context.state.folderId).name}`,
  render: (params, context) =>
    renderFiles(context, { onOpenEntry: (id) => openEntry(context, findEntry(id)) }),
};

function openEntry(context, entry) {
  if (entry.locked) {
    context.update((state) => select(state, entry.id));
    context.emit(GameEvents.ENTRY_ACCESS_DENIED, { entryId: entry.id });
    return;
  }
  if (entry.kind === 'folder') context.update((state) => openFolder(state, entry.id));
  if (entry.kind === 'text') context.update((state) => select(state, entry.id));
  context.emit(GameEvents.ENTRY_OPENED, { entryId: entry.id });
  if (entry.kind === 'shortcut') {
    const { appId, params } = entry;
    context.emit(GameEvents.APP_LAUNCH_REQUESTED, { appId, params });
  }
}
