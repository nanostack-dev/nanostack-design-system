// Runs in Node (not the browser project): node --test scripts/test/eslint-plugin.test.mjs
// Uses the built plugin so it tests what ships.
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { Linter } from 'eslint';

const plugin = (await import('../../dist/eslint/index.js')).default;
const linter = new Linter({ configType: 'flat' });
const lint = (code) =>
  linter.verify(code, [
    {
      languageOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        parserOptions: { ecmaFeatures: { jsx: true } },
      },
    },
    plugin.configs.recommended,
  ]);

test('flags className and style on components, not on Box or plain elements', () => {
  const messages = lint(`import { Button, Box } from '@nanostackorg/design-system';
    const a = <Button className="x">Save</Button>;
    const b = <Box className="x" />;
    const c = <div style={{}} />;`);
  assert.deepEqual(
    messages.map((m) => m.ruleId),
    ['nanostack/no-style-props'],
  );
});

test('flags internal classes and deep imports', () => {
  const messages =
    lint(`import { x } from '@nanostackorg/design-system/dist/components/button/button.js';
    import '@nanostackorg/design-system/styles.css';
    const a = document.querySelector('.ns-button');`);
  assert.deepEqual(messages.map((m) => m.ruleId).sort(), [
    'nanostack/no-deep-imports',
    'nanostack/no-internal-classes',
  ]);
});
