import { describe, expect, it } from 'vitest';
import { apps, desktopShortcuts } from '../../src/apps/registry.js';
import { icons } from '../../src/desktop/icons.js';

describe('app registry', () => {
  it('registers the four MVP apps once each', () => {
    expect(apps.map((app) => app.id).sort()).toEqual(['browser', 'files', 'mail', 'terminal']);
  });

  it('gives every shortcut an existing app and icon', () => {
    const appIds = new Set(apps.map((app) => app.id));
    for (const { appId, icon } of desktopShortcuts) {
      expect(appIds).toContain(appId);
      expect(icons).toHaveProperty(icon);
    }
  });
});
