// Enforces the style rules of docs/technical/component-contract.md on component CSS:
// tokens only (no raw or named colours, lengths, durations, easings or weights), every rule in
// the ns layer, ns class names, no !important, no `transition: all`. The rules live in
// scripts/checks/css.mjs.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

import { checkStylesheet } from './checks/css.mjs';

const root = new URL('../', import.meta.url).pathname;
const tokens = JSON.parse(readFileSync(join(root, 'src/tokens/tokens.json'), 'utf8')).tokens;
const breakpoints = new Set(
  tokens.filter((token) => token.name.startsWith('breakpoint.')).map((token) => token.values.all),
);

const STYLES = ['base', 'control', 'popup', 'forced-colors', 'layers'];
const files = [
  ...STYLES.filter((name) => existsSync(join(root, `src/styles/${name}.css`))).map((name) =>
    join(root, `src/styles/${name}.css`),
  ),
  ...readdirSync(join(root, 'src/components'), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap((entry) => {
      const dir = join(root, 'src/components', entry.name);
      return readdirSync(dir)
        .filter((name) => name.endsWith('.css'))
        .map((name) => join(dir, name));
    }),
];

const problems = [];
for (const file of files) {
  const rel = relative(root, file);
  // base.css lives in the ns.base layer; every other file in ns.components. layers.css only
  // declares the layer order, so it has no rules to place.
  const layer = rel.endsWith('/base.css') ? 'ns.base' : 'ns.components';
  problems.push(...checkStylesheet(readFileSync(file, 'utf8'), rel, { breakpoints, layer }));
}

if (problems.length) {
  console.error(`check:css: ${problems.length} problems\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`check:css: ${files.length} stylesheets ok`);
