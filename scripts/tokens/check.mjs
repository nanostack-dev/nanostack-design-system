// Token checks:
//   1. every pair in tokens/contrast.json meets its minimum in every theme; in the two
//      higher-contrast themes, the `more` pairs meet theirs and every `more.stronger` pair
//      contrasts more than in the standard variant of the same theme;
//   2. semantic colours are aliases of primitives (no raw values in themes),
//      except documented transparent and backdrop values;
//   3. theme parity: light and dark define the same names, the contrast overlays only override
//      names their base theme defines, compact and comfortable define the same names;
//   4. the set of public token names matches tokens/names.lock (adding needs
//      `--update`, removing or renaming is a breaking change).
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { contrast } from '../lib/oklch.mjs';
import { cssVar, flatten, index, read, resolve, root } from './lib.mjs';
import { checkParity } from './parity.mjs';

const prim = index(
  read('tokens/primitives/color.tokens.json'),
  read('tokens/primitives/dimension.tokens.json'),
);
const themes = {
  light: [read('tokens/semantic/light.tokens.json')],
  dark: [read('tokens/semantic/dark.tokens.json')],
  'light-contrast': [
    read('tokens/semantic/light.tokens.json'),
    read('tokens/semantic/light-contrast.tokens.json'),
  ],
  'dark-contrast': [
    read('tokens/semantic/dark.tokens.json'),
    read('tokens/semantic/dark-contrast.tokens.json'),
  ],
};
const { pairs, more } = read('tokens/contrast.json');
let failures = 0;

/** Contrast of a token pair in a theme made of `files`. */
function ratioIn(name, files) {
  const map = index(...files);
  const lch = (path) => {
    const tok = map.get(path);
    if (!tok) throw new Error(`${name}: unknown token ${path}`);
    const v = resolve(tok.value, prim);
    return v.components;
  };
  return (fg, bg) => contrast(lch(fg), lch(bg));
}

for (const [name, files] of Object.entries(themes)) {
  const ratio = ratioIn(name, files);
  const higher = name.endsWith('-contrast');
  for (const [fg, bg, min] of higher ? [...pairs, ...more.pairs] : pairs) {
    const value = ratio(fg, bg);
    if (value + 1e-9 < min) {
      console.error(`contrast ${name}: ${fg} on ${bg} is ${value.toFixed(2)}, needs ${min}`);
      failures++;
    }
  }
  if (!higher) continue;
  const base = name.replace(/-contrast$/, '');
  const standard = ratioIn(base, themes[base]);
  for (const [fg, bg] of more.stronger) {
    const value = ratio(fg, bg);
    const before = standard(fg, bg);
    if (value <= before + 0.01) {
      console.error(
        `contrast ${name}: ${fg} on ${bg} is ${value.toFixed(2)}, no stronger than ${before.toFixed(2)} in ${base}`,
      );
      failures++;
    }
  }
}

const RAW_OK = new Set(['color.bg.backdrop', 'color.border.card']);
for (const file of ['light', 'dark', 'light-contrast', 'dark-contrast']) {
  for (const t of flatten(read(`tokens/semantic/${file}.tokens.json`))) {
    if (t.type === 'color' && typeof t.value !== 'string' && !RAW_OK.has(t.path.join('.'))) {
      console.error(
        `raw colour in tokens/semantic/${file}.tokens.json: ${t.path.join('.')} must alias a primitive`,
      );
      failures++;
    }
  }
}

for (const problem of checkParity({
  base: read('tokens/semantic/base.tokens.json'),
  light: read('tokens/semantic/light.tokens.json'),
  dark: read('tokens/semantic/dark.tokens.json'),
  lightContrast: read('tokens/semantic/light-contrast.tokens.json'),
  darkContrast: read('tokens/semantic/dark-contrast.tokens.json'),
  compact: read('tokens/semantic/compact.tokens.json'),
  comfortable: read('tokens/semantic/comfortable.tokens.json'),
})) {
  console.error(problem);
  failures++;
}

const names = [
  ...flatten(read('tokens/primitives/dimension.tokens.json')),
  ...['base', 'light', 'comfortable'].flatMap((f) =>
    flatten(read(`tokens/semantic/${f}.tokens.json`)),
  ),
]
  .map((t) => cssVar(t.path))
  .sort();
const lockFile = join(root, 'tokens/names.lock');
const next = names.join('\n') + '\n';
if (process.argv.includes('--update')) {
  writeFileSync(lockFile, next);
  console.log(`tokens/names.lock: ${names.length} names`);
} else {
  const locked = readFileSync(lockFile, 'utf8').trim().split('\n');
  const removed = locked.filter((n) => !names.includes(n));
  const added = names.filter((n) => !locked.includes(n));
  for (const n of removed)
    console.error(
      `removed token ${n}: a breaking change. Deprecate it first (the status lifecycle is in docs/technical/component-contract.md).`,
    );
  for (const n of added)
    console.error(`new token ${n}: run pnpm check:tokens --update and document it.`);
  failures += removed.length + added.length;
}

if (failures) {
  console.error(`${failures} token problem(s)`);
  process.exit(1);
}
console.log(
  `tokens ok: ${pairs.length} contrast pairs in ${Object.keys(themes).length} themes, ${more.pairs.length + more.stronger.length} more in the higher-contrast themes, ${names.length} public names`,
);
