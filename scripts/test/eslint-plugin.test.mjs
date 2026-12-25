// Runs in Node (not the browser project): node --test scripts/test/eslint-plugin.test.mjs
// Tests the built plugin (what ships). NS_ESLINT_PLUGIN overrides the module path: test-package.mjs
// points it at the plugin inside the installed tarball; `NS_ESLINT_PLUGIN=src/eslint/index.ts`
// runs the source on a Node that strips types.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { Linter } from 'eslint';

import { pathToFileURL } from 'node:url';

const pluginPath = process.env.NS_ESLINT_PLUGIN
  ? pathToFileURL(new URL(process.env.NS_ESLINT_PLUGIN, `file://${process.cwd()}/`).pathname).href
  : new URL('../../dist/eslint/index.js', import.meta.url).href;
const plugin = (await import(pluginPath)).default;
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

test('allows every file the package exports', () => {
  const { exports } = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url)));
  const code = Object.keys(exports)
    .map((path) => `import '@nanostackorg/design-system${path.slice(1).replace('*', 'llms.txt')}';`)
    .join('\n');
  assert.deepEqual(
    lint(code).map((m) => m.message),
    [],
  );
});

const rules = (code) => lint(code).map((m) => m.ruleId);

test('flags className and style through a namespace import', () => {
  assert.deepEqual(
    rules(`import * as DS from '@nanostackorg/design-system';
    const a = <DS.Button className="x">Save</DS.Button>;
    const b = <DS.Stack style={{ gap: 1 }} />;
    const c = <DS.Box className="x" />;
    const d = <Other.Button className="x" />;`),
    ['nanostack/no-style-props', 'nanostack/no-style-props'],
  );
});

test('flags className and style inside a spread object literal', () => {
  assert.deepEqual(
    rules(`import { Button, Box } from '@nanostackorg/design-system';
    const a = <Button {...{ className: 'x' }}>Save</Button>;
    const b = <Button {...{ 'style': {} }}>Save</Button>;
    const c = <Button {...{ variant: 'solid' }}>Save</Button>;
    const d = <Box {...{ className: 'x' }} />;`),
    ['nanostack/no-style-props', 'nanostack/no-style-props'],
  );
});

test('internal classes are flagged in class attributes, class helpers and selectors', () => {
  assert.deepEqual(
    rules(`const a = <div className="ns-button" />;
    const b = <div className={cond ? 'ns-card' : 'x'} />;
    const c = <div class={\`ns-card \${x}\`} />;
    const d = cx('a', 'ns-field');
    const e = clsx({ 'ns-input': true });
    const f = classnames('ns-tabs');
    const g = el.closest('.ns-dialog');
    const h = el.matches('.ns-popup');
    const i = document.querySelectorAll('div.ns-tab');`),
    Array(9).fill('nanostack/no-internal-classes'),
  );
});

test('ns- text elsewhere is not flagged', () => {
  assert.deepEqual(
    rules(`const host = 'ns-prod-1.example.com';
    const a = <div data-testid="ns-card-list" title="ns-button" />;
    const b = { id: 'ns-widget' };
    const c = other('ns-button');
    const d = el.getAttribute('ns-button');
    const e = <div className="card" />;`),
    [],
  );
});

test('private custom properties are flagged in style attributes', () => {
  assert.deepEqual(rules(`const a = <div style={{ '--_bg': 'red' }} />;`), [
    'nanostack/no-internal-classes',
  ]);
});
