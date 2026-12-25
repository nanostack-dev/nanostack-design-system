import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';

import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

import baseUi from '@base-ui/react/package.json' with { type: 'json' };

// Every Base UI entry point, so a component importing a new part never triggers a re-optimisation.
const baseUiEntries = Object.keys(baseUi.exports)
  .filter((key) => key.startsWith('./') && !key.includes('*') && !key.endsWith('.json'))
  .map((key) => `@base-ui/react/${key.slice(2)}`);

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@nanostackorg/design-system': fileURLToPath(new URL('./src/index.ts', import.meta.url)),
    },
  },
  // Pre-bundle everything up front: a re-optimisation during a run reloads the page and
  // loads a second copy of React.
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-dom/client',
      'react/jsx-runtime',
      'react/jsx-dev-runtime',
      '@phosphor-icons/react',
      ...baseUiEntries,
      'axe-core',
      'vitest-browser-react',
    ],
    entries: ['src/**/*.tsx'],
  },
  test: {
    include: ['src/**/*.test.tsx'],
    setupFiles: ['./src/test/setup.ts'],
    // Each worker is a Chromium page of up to 700 MB: past 4, memory grows and the run is
    // about as long.
    maxWorkers: Math.min(4, Math.max(1, availableParallelism() - 1)),
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }],
      viewport: { width: 1024, height: 768 },
    },
  },
});
