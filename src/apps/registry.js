import { browserApp } from './browser/index.js';
import { filesApp } from './files/index.js';
import { mailApp } from './mail/index.js';
import { terminalApp } from './terminal/index.js';
import { NEXUS_FOLDER_ID } from '../game/content/fileEntries.js';

/**
 * App contract:
 *   id, title, icon, size       static description
 *   render(params, context)     returns the content element, once per window
 *   titleFor(params, context)   optional window title, re-read on state changes
 *   initialState                optional serializable state, kept when the window closes
 *   onOpen(params, context)     optional, runs on every open, also of an open window
 *
 * See AppHost for the context.
 */
export const apps = [browserApp, mailApp, filesApp, terminalApp];

/** Desktop icons. NEXUS is a folder, so it opens in Files, not in an app of its own. */
export const desktopShortcuts = [
  { id: 'nexus', label: 'NEXUS', icon: 'nexus', appId: 'files', params: { folderId: NEXUS_FOLDER_ID } },
  { id: 'browser', label: 'Browser', icon: 'browser', appId: 'browser' },
  { id: 'mail', label: 'Mail', icon: 'mail', appId: 'mail' },
  { id: 'files', label: 'Files', icon: 'files', appId: 'files' },
  { id: 'terminal', label: 'Terminal', icon: 'terminal', appId: 'terminal' },
];
