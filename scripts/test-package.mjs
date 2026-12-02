// Checks the built package the way a consumer sees it: packs it, then checks that every
// export resolves, the CSS holds every component, the docs ship, and the ESLint plugin works.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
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

  const index = await import(join(root, 'dist/index.js'));
  for (const name of ['DesignSystemProvider', 'Button', 'Dialog', 'DataTable', 'useToast']) {
    if (typeof index[name] !== 'function') problems.push(`index does not export ${name}`);
  }
  for (const name of ['className', 'Toaster', 'ToastProvider']) {
    if (name in index) problems.push(`index exports internal ${name}`);
  }
  if (!existsSync(join(packed, 'dist/index.d.ts'))) problems.push('dist/index.d.ts is missing');
} finally {
  rmSync(work, { recursive: true, force: true });
}

try {
  execFileSync('node', ['--test', join(root, 'scripts/test/eslint-plugin.test.mjs')], {
    stdio: 'pipe',
  });
} catch (error) {
  problems.push(`ESLint plugin tests failed:\n${error.stdout}`);
}

if (problems.length) {
  console.error(`test:package: ${problems.length} problems\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log('test:package: the packed package is complete');
