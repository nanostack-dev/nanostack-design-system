// Checks the package the way a consumer sees it: packs it (`prepack` builds it), installs the tarball into a
// temporary project, then checks that every export resolves, the CSS holds every component,
// the docs ship, Node imports the installed package, a TypeScript consumer type-checks against
// its published types, and the ESLint plugin (from the install) passes its tests, with the
// other script tests.
import { execFileSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = new URL('../', import.meta.url).pathname;
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const problems = [];

const work = mkdtempSync(join(tmpdir(), 'ns-pack-'));
try {
  const tarball = execFileSync('pnpm', ['pack', '--pack-destination', work], {
    cwd: root,
    encoding: 'utf8',
  })
    .trim()
    .split('\n')
    .pop();
  execFileSync('tar', ['-xzf', tarball, '-C', work]);
  const packed = join(work, 'package');
  const files = execFileSync('find', ['.', '-type', 'f'], { cwd: packed, encoding: 'utf8' })
    .split('\n')
    .filter(Boolean);

  for (const [entry, target] of Object.entries(pkg.exports)) {
    const paths = typeof target === 'string' ? [target] : Object.values(target);
    for (const path of paths) {
      if (path.includes('*')) {
        const dir = path.slice(0, path.indexOf('*'));
        if (!files.some((file) => file.startsWith(dir)))
          problems.push(`export ${entry}: nothing under ${dir}`);
      } else if (!existsSync(join(packed, path))) {
        problems.push(`export ${entry}: ${path} is missing from the tarball`);
      }
    }
  }
  if (files.some((file) => /\.(test|meta)\.|\/examples\/|\.mdx$|__screenshots__/.test(file))) {
    problems.push('the tarball contains tests, metadata, examples or MDX');
  }

  const css = readFileSync(join(packed, 'dist/styles.css'), 'utf8');
  const slugs = readdirSync(join(root, 'src/components'), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  for (const slug of slugs) {
    if (slug === 'inline') continue;
    if (!css.includes(`.ns-${slug}`)) problems.push(`styles.css has no .ns-${slug} rules`);
  }
  if (/@import|&\s*[.[:]/.test(css)) problems.push('styles.css still contains @import or nesting');
  for (const slug of slugs) {
    if (!existsSync(join(packed, 'dist/llms/components', `${slug}.md`)))
      problems.push(`llms/components/${slug}.md is missing`);
  }
  if (!existsSync(join(packed, 'dist/llms/llms.txt'))) problems.push('llms/llms.txt is missing');

  if (!existsSync(join(packed, 'dist/index.d.ts'))) problems.push('dist/index.d.ts is missing');

  // Install the tarball into an empty project, the way a product does.
  const consumer = join(work, 'consumer');
  mkdirSync(consumer);
  const dev = pkg.devDependencies ?? {};
  const peer = (name) => `${name}@${dev[name] ?? pkg.peerDependencies?.[name] ?? 'latest'}`;
  writeFileSync(
    join(consumer, 'package.json'),
    JSON.stringify({ name: 'ns-consumer', private: true, type: 'module' }),
  );
  execFileSync(
    'npm',
    [
      'install',
      '--no-audit',
      '--no-fund',
      '--loglevel=error',
      tarball,
      ...['react', 'react-dom', '@types/react', '@types/react-dom'].map(peer),
    ],
    { cwd: consumer, encoding: 'utf8', stdio: 'pipe' },
  );
  const installed = join(consumer, 'node_modules', pkg.name);

  // Node imports the installed package.
  writeFileSync(
    join(consumer, 'check.mjs'),
    `import * as index from '${pkg.name}';
console.log(JSON.stringify({
  functions: Object.entries(index).filter(([, value]) => typeof value === 'function').map(([name]) => name),
  names: Object.keys(index),
}));
`,
  );
  const exported = JSON.parse(
    execFileSync('node', ['check.mjs'], { cwd: consumer, encoding: 'utf8' })
      .trim()
      .split('\n')
      .pop(),
  );
  for (const name of ['DesignSystemProvider', 'Button', 'Dialog', 'DataTable', 'useToast']) {
    if (!exported.functions.includes(name)) problems.push(`index does not export ${name}`);
  }
  for (const name of ['className', 'Toaster', 'ToastProvider']) {
    if (exported.names.includes(name)) problems.push(`index exports internal ${name}`);
  }

  // A tiny TypeScript consumer proves the published types resolve and stay closed.
  writeFileSync(
    join(consumer, 'tsconfig.json'),
    JSON.stringify({
      compilerOptions: {
        target: 'ES2022',
        module: 'ESNext',
        moduleResolution: 'bundler',
        jsx: 'react-jsx',
        strict: true,
        noEmit: true,
        types: [],
      },
      include: ['consumer.tsx'],
    }),
  );
  writeFileSync(
    join(consumer, 'consumer.tsx'),
    `import { Button, DesignSystemProvider, Stack, type ButtonProps } from '${pkg.name}';

export const props: ButtonProps = { variant: 'solid', tone: 'accent', children: 'Save' };

export function App() {
  return (
    <DesignSystemProvider theme="light">
      <Stack gap={4}>
        <Button {...props} />
        {/* @ts-expect-error closed API: className is typed never */}
        <Button className="x">Save</Button>
      </Stack>
    </DesignSystemProvider>
  );
}
`,
  );
  try {
    execFileSync(
      'node',
      [join(root, 'node_modules/typescript/bin/tsc'), '-p', join(consumer, 'tsconfig.json')],
      { cwd: consumer, encoding: 'utf8', stdio: 'pipe' },
    );
  } catch (error) {
    problems.push(
      `a TypeScript consumer does not type-check against the package:\n${error.stdout}`,
    );
  }

  // Script tests: the ESLint plugin from the install, the contract and CSS checks from source.
  const tests = readdirSync(join(root, 'scripts/test'))
    .filter((name) => name.endsWith('.test.mjs'))
    .map((name) => join(root, 'scripts/test', name));
  try {
    execFileSync('node', ['--test', ...tests], {
      cwd: root,
      stdio: 'pipe',
      env: {
        ...process.env,
        NS_ESLINT_PLUGIN: join(installed, 'dist/eslint/index.js'),
      },
    });
  } catch (error) {
    problems.push(`script tests failed:\n${error.stdout}`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}

if (problems.length) {
  console.error(`test:package: ${problems.length} problems\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log('test:package: the packed package is complete');
