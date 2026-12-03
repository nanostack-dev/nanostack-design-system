// node --test scripts/test/check-css.test.mjs: every CSS rule has a failing sample, and the
// allowed forms pass.
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { checkStylesheet } from '../checks/css.mjs';

const breakpoints = new Set(['640px', '768px', '1024px', '1280px']);
const check = (source, layer = 'ns.components') =>
  checkStylesheet(source, 'sample.css', { breakpoints, layer });
const wrap = (body) => `@layer ns.components {\n${body}\n}`;
const fails = (body, pattern) => {
  const problems = check(wrap(body));
  assert.ok(
    problems.some((problem) => pattern.test(problem)),
    `expected ${pattern}, got ${JSON.stringify(problems)}`,
  );
};

test('accepts a tokenised component', () => {
  assert.deepEqual(
    check(
      wrap(`.ns-a { color: var(--ns-color-fg-default); border: 1px solid var(--ns-color-border);
      padding: 0; inline-size: 50%; transition: color var(--ns-duration-fast) var(--ns-easing-out);
      font-weight: var(--ns-font-weight-medium); background: transparent; margin-inline: 2em;
      --_red: 0; color: var(--ns-red-text); }
      @media (hover: hover) { .ns-a:hover { color: var(--ns-color-fg-muted); } }`),
    ),
    [],
  );
});

test('a declaration after @media on the same line is still checked', () => {
  fails('@media (min-width: 640px) { .ns-a { color: #fff; } }', /raw hex colour/);
  fails('@media (hover: hover) { .ns-a { margin: 12px } }', /raw pixel/);
});

test('breakpoints in @media and @container must be tokens', () => {
  fails('@media (min-width: 700px) { .ns-a { margin: 0 } }', /700px in a media query/);
  fails('@container (min-width: 500px) { .ns-a { margin: 0 } }', /500px in a media query/);
  assert.deepEqual(check(wrap('@media (min-width: 768px) { .ns-a { margin: 0 } }')), []);
});

test('rejects CSS named colours but not var() names', () => {
  fails('.ns-a { color: red; }', /named colour "red"/);
  fails('.ns-a { background: White; }', /named colour "White"/);
  fails('.ns-a { border: 1px solid black; }', /named colour "black"/);
  fails('.ns-a { --_c: rebeccapurple; }', /named colour/);
  assert.deepEqual(check(wrap('.ns-a { color: var(--ns-color-red-9); }')), []);
});

test('system colours only inside forced-colors', () => {
  fails('.ns-a { outline: 2px solid Highlight; }', /system colour "Highlight"/);
  assert.deepEqual(
    check(wrap('@media (forced-colors: active) { .ns-a { outline: 2px solid Highlight; } }')),
    [],
  );
});

test('rejects literal font weights', () => {
  fails('.ns-a { font-weight: bold; }', /font-weight/);
  fails('.ns-a { font-weight: normal; }', /font-weight/);
  fails('.ns-a { font-weight: 600; }', /font-weight/);
});

test('rejects rem, ch and lh lengths', () => {
  fails('.ns-a { padding: 1rem; }', /raw rem length/);
  fails('.ns-a { max-inline-size: 60ch; }', /raw ch length/);
  fails('.ns-a { block-size: 2lh; }', /raw lh length/);
});

test('rejects rules outside the layer', () => {
  const problems = check(
    `.ns-a { color: var(--ns-color-fg-default); }\n${wrap('.ns-b { margin: 0 }')}`,
  );
  assert.ok(
    problems.some((p) => /rule outside @layer ns.components/.test(p)),
    problems.join('\n'),
  );
  assert.ok(
    check(`@media (hover: hover) { .ns-a { margin: 0 } }`).some((p) => /outside @layer/.test(p)),
  );
  assert.ok(check('.ns-a { margin: 0 }').some((p) => /wrap the file/.test(p)));
});

test('accepts a layer-order statement file and layered rules inside a condition', () => {
  assert.deepEqual(check('@layer theme, base, ns.components;'), []);
  assert.deepEqual(
    check(
      '@layer ns.base { .ns-root { margin: 0 } }\n@media (prefers-reduced-motion: reduce) { @layer ns.tokens { :root { --a: 0ms } } }',
      'ns.base',
    ),
    [],
  );
});

test('keeps the older rules: classes, !important, transition all', () => {
  fails('.button { margin: 0 }', /not an ns- class/);
  fails('.ns-a { margin: 0 !important; }', /!important/);
  fails('.ns-a { transition: all 1s; }', /transition: all/);
  fails('.ns-a { transition: color 200ms; }', /raw duration/);
});

test('a size container must set its inline size in the same rule', () => {
  fails(`.ns-a { container-type: inline-size; padding: 0; }`, /size container collapses/);
  assert.deepEqual(check(wrap(`.ns-a { container-type: inline-size; inline-size: 100%; }`)), []);
  assert.deepEqual(check(wrap(`.ns-a { container-type: normal; }`)), []);
});
