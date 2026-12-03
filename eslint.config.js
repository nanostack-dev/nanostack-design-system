import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// Components import other components by relative path inside the package; examples, tests and
// the website import the public entry, the same API a product gets.
const publicOnly = {
  group: ['../../components/*', '../*/*', '@/components/*'],
  message: 'Examples and tests import from @nanostackorg/design-system, like a product.',
};

export default tseslint.config(
  {
    ignores: [
      'dist',
      'generated',
      'coverage',
      'website/dist',
      'website/.astro',
      '.vitest-attachments',
      '**/__screenshots__',
      'templates/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  reactHooks.configs.flat['recommended-latest'],
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', destructuredArrayIgnorePattern: '^_' },
      ],
    },
  },
  {
    files: ['src/components/*/examples/*.tsx', 'src/components/*/*.test.tsx'],
    rules: { 'no-restricted-imports': ['error', { patterns: [publicOnly] }] },
  },
);
