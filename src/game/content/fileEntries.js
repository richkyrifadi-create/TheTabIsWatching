/**
 * The fictional file system. Folder contents are listed in `children`.
 * IDs and copy are listed in docs/CONTENT_REGISTER.md.
 *
 * Kinds: folder, text, shortcut. `locked` entries show `requirement` instead.
 */
export const ROOT_FOLDER_ID = 'folder.workstation';
export const NEXUS_FOLDER_ID = 'folder.nexus';

export const fileEntries = [
  {
    id: ROOT_FOLDER_ID,
    kind: 'folder',
    name: 'Workstation',
    children: [NEXUS_FOLDER_ID, 'folder.logs', 'folder.exports'],
  },
  {
    id: NEXUS_FOLDER_ID,
    kind: 'folder',
    name: 'NEXUS',
    children: ['shortcut.diagnostic', 'file.readme', 'folder.archive', 'folder.admin'],
  },
  {
    id: 'shortcut.diagnostic',
    kind: 'shortcut',
    name: 'NEXUS Diagnostic',
    appId: 'browser',
    params: { url: 'nexus://diagnostic' },
  },
  {
    id: 'file.readme',
    kind: 'text',
    name: 'README.txt',
    text: `NEXUS Diagnostic

An internal system for analyzing digital behavior and producing diagnostic profiles.

The project was discontinued. This environment remains accessible.`,
  },
  {
    id: 'folder.archive',
    kind: 'folder',
    name: 'Archive',
    locked: true,
    requirement: 'A diagnostic code is required to open this folder.',
  },
  {
    id: 'folder.admin',
    kind: 'folder',
    name: 'Administrator',
    locked: true,
    requirement: 'Administrator access is required to open this folder.',
  },
  {
    id: 'folder.logs',
    kind: 'folder',
    name: 'Logs',
    children: ['file.system-log'],
  },
  {
    id: 'file.system-log',
    kind: 'text',
    name: 'system.log',
    text: `23:31  Project status notice sent
23:46  NEXUS Diagnostic available
23:47  Previous session: no sign-out recorded
23:47  Session restored`,
  },
  {
    id: 'folder.exports',
    kind: 'folder',
    name: 'Exports',
    children: [],
  },
];
