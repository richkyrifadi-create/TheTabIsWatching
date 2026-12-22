import { browserApp } from './browser/index.js';
import { filesApp } from './files/index.js';
import { mailApp } from './mail/index.js';
import { terminalApp } from './terminal/index.js';

/**
 * App contract:
 *   id, title, icon, size   static description
 *   render(params)          returns the content element
 *   titleFor(params)        optional window title that depends on the params
 */
export const apps = [browserApp, mailApp, filesApp, terminalApp];

/** Desktop icons. NEXUS is a folder, so it opens in Files, not in an app of its own. */
export const desktopShortcuts = [
  { id: 'nexus', label: 'NEXUS', icon: 'nexus', appId: 'files', params: { folder: 'NEXUS' } },
  { id: 'browser', label: 'Browser', icon: 'browser', appId: 'browser' },
  { id: 'mail', label: 'Mail', icon: 'mail', appId: 'mail' },
  { id: 'files', label: 'Files', icon: 'files', appId: 'files' },
  { id: 'terminal', label: 'Terminal', icon: 'terminal', appId: 'terminal' },
];
