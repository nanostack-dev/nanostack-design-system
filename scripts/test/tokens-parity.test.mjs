// node --test scripts/test/tokens-parity.test.mjs
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { checkParity } from '../tokens/parity.mjs';

const tree = (...paths) => {
  const out = {};
  for (const path of paths) {
    const [group, name] = path.split('.');
    (out[group] ??= {})[name] = { $value: '1', $type: 'dimension' };
  }
  return out;
};
const ok = {
  light: tree('color.bg', 'color.fg'),
  dark: tree('color.bg', 'color.fg'),
  lightContrast: tree('color.fg'),
  darkContrast: tree('color.fg'),
  compact: tree('size.row'),
  comfortable: tree('size.row'),
};

test('matching themes and densities pass', () => {
  assert.deepEqual(checkParity(ok), []);
});

test('light and dark must define the same names', () => {
  const problems = checkParity({ ...ok, dark: tree('color.bg'), darkContrast: tree('color.bg') });
  assert.deepEqual(problems, ['parity: color.fg is in the light theme but not in dark']);
});

test('a contrast overlay may not add a name its base theme lacks', () => {
  const problems = checkParity({ ...ok, darkContrast: tree('color.fg', 'color.extra') });
  assert.equal(problems.length, 1);
  assert.match(problems[0], /dark-contrast overrides color\.extra/);
});

test('compact and comfortable must define the same names', () => {
  const problems = checkParity({ ...ok, compact: tree('size.row', 'size.gap') });
  assert.deepEqual(problems, ['parity: size.gap is in compact but not in comfortable']);
});
