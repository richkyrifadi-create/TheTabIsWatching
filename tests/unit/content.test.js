import { describe, expect, it } from 'vitest';
import { apps } from '../../src/apps/registry.js';
import { normalizeUrl } from '../../src/apps/browser/state.js';
import { browserPages } from '../../src/game/content/browserPages.js';
import { ROOT_FOLDER_ID, fileEntries } from '../../src/game/content/fileEntries.js';
import { mailMessages } from '../../src/game/content/mailMessages.js';

describe('authored content', () => {
  it('has unique IDs', () => {
    const ids = [...browserPages, ...mailMessages, ...fileEntries].map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has pages that can be reached by typing their address', () => {
    for (const { url } of browserPages) expect(normalizeUrl(url)).toBe(url);
  });

  it('puts every file entry in exactly one folder', () => {
    const listed = fileEntries.flatMap(({ children = [] }) => children);
    const expected = fileEntries.map(({ id }) => id).filter((id) => id !== ROOT_FOLDER_ID);
    expect(listed.sort()).toEqual(expected.sort());
  });

  it('gives every restricted entry a requirement and no readable content', () => {
    for (const entry of fileEntries.filter(({ locked }) => locked)) {
      expect(entry.requirement).toBeTruthy();
      expect(entry).not.toHaveProperty('children');
      expect(entry).not.toHaveProperty('text');
    }
  });

  it('has shortcuts that lead to an existing app and page', () => {
    for (const { appId, params } of fileEntries.filter(({ kind }) => kind === 'shortcut')) {
      expect(apps.map(({ id }) => id)).toContain(appId);
      expect(browserPages.map(({ url }) => url)).toContain(params.url);
    }
  });
});
