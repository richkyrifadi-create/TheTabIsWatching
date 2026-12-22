import { expect, it } from 'vitest';
import { initialState, openFolder, pathTo, select } from '../../src/apps/files/state.js';

it('opens a folder and clears the selection', () => {
  const state = openFolder(select(initialState, 'file.readme'), 'folder.nexus');
  expect(state).toEqual({ folderId: 'folder.nexus', selectedId: null });
});

it.each(['folder.archive', 'folder.admin', 'file.readme', 'nope'])('does not enter %s', (id) => {
  expect(openFolder(initialState, id)).toBe(initialState);
});

it('builds the path from the root folder', () => {
  expect(pathTo('folder.archive').map((entry) => entry.name)).toEqual([
    'Workstation',
    'NEXUS',
    'Archive',
  ]);
});
