import { fileURLToPath } from 'node:url';

import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import { defineConfig } from 'astro/config';

import { codeTheme } from './src/lib/code-theme.mjs';

const repo = fileURLToPath(new URL('..', import.meta.url));

// GitHub Pages serves the site under the repository name.
const base = '/nanostack-design-system';

export default defineConfig({
  site: 'https://nanostack-dev.github.io',
  base,
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [react(), mdx()],
  markdown: {
    shikiConfig: { theme: codeTheme },
  },
  vite: {
    resolve: {
      alias: {
        // The site renders the package from source, so examples and docs always match it.
        '@nanostackorg/design-system': `${repo}src/index.ts`,
        '@repo': repo,
      },
    },
    server: { fs: { allow: [repo] } },
  },
});
