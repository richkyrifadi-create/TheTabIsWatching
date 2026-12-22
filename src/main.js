import './styles/tokens.css';
import './styles/global.css';
import './styles/desktop.css';
import './styles/windows.css';
import './styles/applications.css';
import './styles/effects.css';

import { apps, desktopShortcuts } from './apps/registry.js';
import { DesktopController } from './desktop/DesktopController.js';

new DesktopController({ root: document, apps, shortcuts: desktopShortcuts }).start();
