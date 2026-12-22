import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Relative URLs, so the build works from any GitHub Pages sub-path.
  base: './',
  test: {
    environment: 'node',
    include: ['tests/**/*.test.js'],
  },
});
