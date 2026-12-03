// Builds the package into dist/:
//   index.js + one module per source file (tree-shakeable), and .d.ts files
//   styles.css   tokens, base and every component stylesheet, compiled and minified
//   fonts.css, tailwind.css, tokens.json   copied as they are
//   llms/        Markdown docs for agents (written by scripts/docs/llms.mjs)
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import react from '@vitejs/plugin-react';
import { Features, bundle } from 'lightningcss';
import { build } from 'vite';

const root = new URL('../', import.meta.url).pathname;
const dist = join(root, 'dist');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

const external = [
  ...Object.keys(pkg.dependencies ?? {}),
  ...Object.keys(pkg.peerDependencies ?? {}),
];
const isExternal = (id) => external.some((dep) => id === dep || id.startsWith(`${dep}/`));

execFileSync('node', [join(root, 'scripts/components/sync.mjs'), '--check'], { stdio: 'inherit' });
rmSync(dist, { recursive: true, force: true });

const entries = { index: join(root, 'src/index.ts') };
if (existsSync(join(root, 'src/eslint/index.ts')))
  entries['eslint/index'] = join(root, 'src/eslint/index.ts');

await build({
  root,
  configFile: false,
  logLevel: 'warn',
  plugins: [react()],
  build: {
    outDir: dist,
    emptyOutDir: false,
    minify: false,
    sourcemap: true,
    target: 'es2022',
    lib: { entry: entries, formats: ['es'] },
    rollupOptions: {
      external: isExternal,
      output: { preserveModules: true, preserveModulesRoot: 'src', entryFileNames: '[name].js' },
    },
  },
});

execFileSync(join(root, 'node_modules/.bin/tsc'), ['-p', join(root, 'tsconfig.build.json')], {
  stdio: 'inherit',
});

const { code } = bundle({
  filename: join(root, 'src/styles/index.css'),
  minify: true,
  sourceMap: false,
  // Baseline 2024: :has(), @layer, oklch and logical properties need no fallback. Nesting is
  // compiled anyway, so products get flat selectors whatever their own CSS pipeline does.
  targets: { chrome: 120 << 16, safari: (17 << 16) | (2 << 8), firefox: 128 << 16 },
  include: Features.Nesting,
});
writeFileSync(join(dist, 'styles.css'), code);

for (const file of ['fonts.css', 'layers.css', 'tailwind.css'])
  cpSync(join(root, 'src/styles', file), join(dist, file));
cpSync(join(root, 'src/tokens/tokens.json'), join(dist, 'tokens.json'));

const llms = join(root, 'generated/llms');
if (existsSync(llms)) cpSync(llms, join(dist, 'llms'), { recursive: true });
else mkdirSync(join(dist, 'llms'), { recursive: true });

console.log(`build: dist/ written (styles.css ${(code.length / 1024).toFixed(1)} KiB)`);
