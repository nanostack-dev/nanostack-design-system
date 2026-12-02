// Scaffolds src/components/<slug>/ from templates/component/ and updates the generated
// index and stylesheet list. Usage: pnpm new:component <slug> <category>
import { execFileSync } from 'node:child_process';
import {
  cpSync,
  existsSync,
  readdirSync,
  readFileSync,
  renameSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';

const root = new URL('../', import.meta.url).pathname;
const CATEGORIES = [
  'actions',
  'forms',
  'feedback',
  'overlays',
  'navigation',
  'data-display',
  'layout',
  'typography',
  'app-structure',
];
const [slug, category] = process.argv.slice(2);

if (!slug || !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(slug) || !CATEGORIES.includes(category)) {
  console.error(`Usage: pnpm new:component <kebab-slug> <${CATEGORIES.join('|')}>`);
  process.exit(1);
}
const target = join(root, 'src/components', slug);
if (existsSync(target)) {
  console.error(`src/components/${slug} already exists`);
  process.exit(1);
}
const name = slug.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());
cpSync(join(root, 'templates/component'), target, { recursive: true });

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) {
      walk(path);
      continue;
    }
    const content = readFileSync(path, 'utf8')
      .replaceAll('__slug__', slug)
      .replaceAll('__Name__', name)
      .replaceAll('__category__', category);
    writeFileSync(path, content);
    if (entry.includes('__slug__')) renameSync(path, join(dir, entry.replaceAll('__slug__', slug)));
  }
}
walk(target);
execFileSync('node', [join(root, 'scripts/components/sync.mjs')], { stdio: 'inherit' });
console.log(
  `Created src/components/${slug}/. Next: fill the metadata, write the examples and guidance, then run pnpm check:components.`,
);
