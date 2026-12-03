// Enforces the component contract (docs/technical/component-contract.md): every folder has
// all its parts, the metadata is valid and matches the files, the guidance uses the agreed
// headings, examples import like a product, and the implementation follows the rules.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  createProgram,
  moduleSpecifiers,
  openProps,
  portalsWithoutContainer,
} from './checks/components.mjs';

const root = new URL('../', import.meta.url).pathname;
const dir = join(root, 'src/components');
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
const STATUSES = ['alpha', 'beta', 'stable', 'deprecated'];
const HEADINGS = ['Variants', 'States', 'Behaviour', 'Composition', 'Best practices'];
const NEEDS_WORST_CASE = new Set(['forms', 'data-display', 'navigation', 'app-structure']);
const EXAMPLE_IMPORTS = new Set(['@nanostackorg/design-system', '@phosphor-icons/react', 'react']);

const program = createProgram(root);
const slugs = readdirSync(dir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();
const problems = new Set();
const fail = (slug, message) => problems.add(`${slug}: ${message}`);
const pascal = (slug) => slug.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());

for (const slug of slugs) {
  const folder = join(dir, slug);
  const read = (name) => readFileSync(join(folder, name), 'utf8');
  if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(slug)) fail(slug, 'folder name must be kebab-case');

  for (const part of [
    `${slug}.tsx`,
    `${slug}.meta.ts`,
    `${slug}.mdx`,
    `${slug}.test.tsx`,
    'index.ts',
    'examples/default.tsx',
  ]) {
    if (!existsSync(join(folder, part))) fail(slug, `missing ${part}`);
  }
  // Stack and Inline share one stylesheet; every other folder owns its CSS.
  const sharesCss = slug === 'inline';
  if (!sharesCss && !existsSync(join(folder, `${slug}.css`))) fail(slug, `missing ${slug}.css`);
  if (!existsSync(join(folder, `${slug}.meta.ts`))) continue;

  // Metadata
  const meta = (await import(join(folder, `${slug}.meta.ts`))).default;
  if (meta.slug !== slug) fail(slug, `meta.slug is "${meta.slug}"`);
  if (meta.name !== pascal(slug) && !meta.exports?.includes(pascal(slug)))
    fail(slug, `meta.name "${meta.name}" does not match the folder`);
  if (!CATEGORIES.includes(meta.category)) fail(slug, `unknown category "${meta.category}"`);
  if (!STATUSES.includes(meta.status)) fail(slug, `unknown status "${meta.status}"`);
  if (!meta.description?.endsWith('.'))
    fail(slug, 'description must be one sentence ending with a full stop');
  for (const key of ['whenToUse', 'whenNotToUse', 'exports', 'examples', 'accessibility']) {
    if (!Array.isArray(meta[key]) || meta[key].length === 0)
      fail(slug, `meta.${key} must be a non-empty list`);
  }
  if (meta.status === 'deprecated' && !meta.deprecated)
    fail(slug, 'deprecated components need meta.deprecated');
  for (const target of [
    ...(meta.related ?? []),
    ...(meta.whenNotToUse ?? []).map((item) => item.use).filter(Boolean),
    meta.deprecated?.use,
  ].filter(Boolean)) {
    if (!slugs.includes(target)) fail(slug, `refers to "${target}", which is not a component`);
  }

  // Exports in index.ts match meta.exports
  const index = read('index.ts');
  const valueExports = [...index.matchAll(/export\s*\{([^}]*)\}\s*from/g)].flatMap((m) =>
    m[1]
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
  );
  for (const name of meta.exports ?? [])
    if (!valueExports.includes(name)) fail(slug, `index.ts does not export ${name}`);
  for (const name of valueExports)
    if (!(meta.exports ?? []).includes(name))
      fail(slug, `index.ts exports ${name}, which meta.exports does not list`);
  if (/export \*/.test(index)) fail(slug, 'index.ts must name its exports');
  if (!/export type \{/.test(index)) fail(slug, 'index.ts must export the prop types');

  // Examples
  const exampleFiles = existsSync(join(folder, 'examples'))
    ? readdirSync(join(folder, 'examples'))
        .filter((name) => name.endsWith('.tsx'))
        .map((name) => name.replace(/\.tsx$/, ''))
    : [];
  const listed = (meta.examples ?? []).map((example) => example.file);
  if (listed[0] !== 'default') fail(slug, 'the first example in meta.examples must be "default"');
  for (const name of listed)
    if (!exampleFiles.includes(name))
      fail(slug, `meta lists examples/${name}.tsx, which does not exist`);
  for (const name of exampleFiles)
    if (!listed.includes(name)) fail(slug, `examples/${name}.tsx is not listed in meta.examples`);
  if (NEEDS_WORST_CASE.has(meta.category) && !exampleFiles.includes('worst-case'))
    fail(slug, `${meta.category} components need examples/worst-case.tsx`);
  for (const name of exampleFiles) {
    const source = read(`examples/${name}.tsx`);
    for (const from of moduleSpecifiers(source, `${slug}/examples/${name}.tsx`)) {
      if (!EXAMPLE_IMPORTS.has(from))
        fail(
          slug,
          `examples/${name}.tsx loads "${from}"; examples import only ${[...EXAMPLE_IMPORTS].join(', ')}`,
        );
    }
    if (!/export default function Example\(\)/.test(source))
      fail(slug, `examples/${name}.tsx must export default function Example()`);
    if (/\b(className|style)=/.test(source) && slug !== 'box')
      fail(slug, `examples/${name}.tsx sets className or style; examples use props only`);
    if (/lorem ipsum|\bfoo\b|\bbar\b/i.test(source))
      fail(slug, `examples/${name}.tsx uses placeholder text; use real product content`);
  }

  // Guidance
  if (existsSync(join(folder, `${slug}.mdx`))) {
    const mdx = read(`${slug}.mdx`);
    const headings = [...mdx.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim());
    let last = -1;
    for (const heading of headings) {
      const position = HEADINGS.indexOf(heading);
      if (position === -1)
        fail(slug, `${slug}.mdx: heading "${heading}" is not one of ${HEADINGS.join(', ')}`);
      else if (position < last)
        fail(slug, `${slug}.mdx: "${heading}" is out of order (${HEADINGS.join(' → ')})`);
      else last = position;
    }
    if (/^#\s/m.test(mdx))
      fail(slug, `${slug}.mdx: no level-1 heading; the page renders the title`);
    for (const [, name] of mdx.matchAll(/<Example\s+name="([^"]+)"/g)) {
      if (!exampleFiles.includes(name))
        fail(slug, `${slug}.mdx embeds examples/${name}.tsx, which does not exist`);
    }
  }

  // Implementation
  if (existsSync(join(folder, `${slug}.tsx`))) {
    const tsx = read(`${slug}.tsx`);
    if (/forwardRef/.test(tsx)) fail(slug, 'React 19: ref is a prop; do not use forwardRef');
    if (/asChild/.test(tsx)) fail(slug, 'compose Base UI with the render prop, not asChild');
    if (!new RegExp(`['"\` ]ns-${slug}['"\` ]`).test(tsx) && slug !== 'inline')
      fail(slug, `the root element needs className "ns-${slug}"`);
    if (/from '(react-router|next\/|@tanstack\/react-router)/.test(tsx))
      fail(slug, 'never import a router; use the provider linkComponent');
    if (/\bstyle=\{\{/.test(tsx) && !/--_/.test(tsx))
      fail(slug, 'inline styles only for private custom properties (--_name)');
    if (/@base-ui\/react['"]/.test(tsx))
      fail(slug, "import Base UI parts by path: '@base-ui/react/dialog'");
    for (const problem of portalsWithoutContainer(tsx, `${slug}.tsx`))
      fail(slug, `${problem}; portal into container={usePortalContainer()}`);
    if (slug !== 'box') {
      for (const problem of openProps(program, join(folder, 'index.ts'), meta.exports ?? []))
        fail(slug, problem);
    }
  }
  if (existsSync(join(folder, `${slug}.test.tsx`)) && !/\btest\(/.test(read(`${slug}.test.tsx`)))
    fail(slug, 'the test file has no test');
}

if (problems.size) {
  console.error(`check:components: ${problems.size} problems\n  ${[...problems].join('\n  ')}`);
  process.exit(1);
}
console.log(`check:components: ${slugs.length} components follow the contract`);
