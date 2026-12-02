// node --test scripts/test/check-components.test.mjs: the contract checks that use the
// TypeScript compiler API, each with a failing and a passing sample.
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { moduleSpecifiers, openProps, portalsWithoutContainer, ts } from '../checks/components.mjs';

const root = new URL('../../', import.meta.url).pathname;
const fixture = `${root}scripts/test/fixtures/components.tsx`;
const program = ts.createProgram([fixture], {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  jsx: ts.JsxEmit.ReactJSX,
  strict: true,
  noEmit: true,
  skipLibCheck: true,
  allowImportingTsExtensions: true,
});

test('closed props: className and style must be absent or never', () => {
  assert.deepEqual(openProps(program, fixture, ['Closed', 'ClosedOwn', 'useThing']), []);
  const open = openProps(program, fixture, ['OpenClass', 'OpenStyle', 'OpenNative']);
  assert.ok(
    open.some((m) => m.startsWith('OpenClass accepts `className`')),
    open.join('\n'),
  );
  assert.ok(
    open.some((m) => m.startsWith('OpenStyle accepts `style`')),
    open.join('\n'),
  );
  assert.ok(
    open.some((m) => m.startsWith('OpenNative accepts `className`')),
    open.join('\n'),
  );
});

test('example imports: double quotes, side effects, dynamic imports, re-exports, require', () => {
  assert.deepEqual(moduleSpecifiers(`import { A } from 'react';`), ['react']);
  assert.deepEqual(moduleSpecifiers(`import { A } from "lodash";`), ['lodash']);
  assert.deepEqual(moduleSpecifiers(`import "./side-effect.css";`), ['./side-effect.css']);
  assert.deepEqual(moduleSpecifiers(`const m = await import('./x');`), ['./x']);
  assert.deepEqual(moduleSpecifiers(`const m = import(name);`), ['<dynamic expression>']);
  assert.deepEqual(moduleSpecifiers(`export { a } from "./a";`), ['./a']);
  assert.deepEqual(moduleSpecifiers(`const r = require('fs');`), ['fs']);
  assert.deepEqual(moduleSpecifiers(`import type { T } from '@phosphor-icons/react';`), [
    '@phosphor-icons/react',
  ]);
});

test('every Base UI Portal needs a container prop', () => {
  assert.deepEqual(
    portalsWithoutContainer(
      `const a = <BaseDialog.Portal container={c}><X /></BaseDialog.Portal>;`,
    ),
    [],
  );
  const missing = portalsWithoutContainer(
    `const a = <BaseMenu.Portal><X /></BaseMenu.Portal>;\nconst b = <BaseTooltip.Portal />;`,
  );
  assert.equal(missing.length, 2);
  assert.match(missing[0], /<BaseMenu\.Portal> at line 1/);
  assert.match(missing[1], /<BaseTooltip\.Portal> at line 2/);
});
