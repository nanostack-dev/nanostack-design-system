// Runs in Node: node --test scripts/test/llms-links.test.mjs, after a build.
// Every relative link in the shipped Markdown docs reaches a file that ships beside them.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';

const docs = new URL('../../dist/llms/', import.meta.url).pathname;

test('links between the shipped docs resolve', () => {
  const broken = [];
  let links = 0;
  for (const file of readdirSync(docs, { recursive: true })) {
    if (!/\.(md|txt)$/.test(file)) continue;
    const path = join(docs, file);
    for (const [, target] of readFileSync(path, 'utf8').matchAll(/\]\(([^)\s#]+)[^)]*\)/g)) {
      if (/^[a-z]+:/.test(target)) continue;
      links += 1;
      if (target.startsWith('/') || !existsSync(join(dirname(path), target)))
        broken.push(`${file}: ${target}`);
    }
  }
  assert.ok(links > 0);
  assert.deepEqual(broken, []);
});
