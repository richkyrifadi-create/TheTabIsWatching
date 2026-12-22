import { ROOT_FOLDER_ID, fileEntries } from '../../game/content/fileEntries.js';

/** `selectedId` is the text file, or the locked entry, shown in the preview. */
export const initialState = { folderId: ROOT_FOLDER_ID, selectedId: null };

export const findEntry = (id) => fileEntries.find((entry) => entry.id === id) ?? null;

const parentOf = (id) => fileEntries.find((entry) => entry.children?.includes(id)) ?? null;

/** Entries from the root folder down to the given one. */
export function pathTo(id) {
  const path = [];
  for (let entry = findEntry(id); entry; entry = parentOf(entry.id)) path.unshift(entry);
  return path;
}

export function openFolder(state, id) {
  const entry = findEntry(id);
  if (entry?.kind !== 'folder' || entry.locked || state.folderId === id) return state;
  return { folderId: id, selectedId: null };
}

export function select(state, id) {
  return state.selectedId === id ? state : { ...state, selectedId: id };
}
