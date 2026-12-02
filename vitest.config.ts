import { fileURLToPath } from 'node:url';

import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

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
      'axe-core',
      'vitest-browser-react',
    ],
    entries: ['src/**/*.tsx'],
  },
  test: {
    include: ['src/**/*.test.tsx', 'scripts/**/*.test.mjs'],
    setupFiles: ['./src/test/setup.ts'],
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }],
      viewport: { width: 1024, height: 768 },
    },
  },
});
