// Enforces the style rules of docs/technical/component-contract.md on component CSS:
// tokens only, the ns layer, ns class names, no !important, no `transition: all`.
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('../', import.meta.url).pathname;
const tokens = JSON.parse(readFileSync(join(root, 'src/tokens/tokens.json'), 'utf8')).tokens;
const breakpoints = new Set(
  tokens.filter((token) => token.name.startsWith('breakpoint.')).map((token) => token.values.all),
);

const files = [
  join(root, 'src/styles/base.css'),
  join(root, 'src/styles/control.css'),
  join(root, 'src/styles/popup.css'),
  ...readdirSync(join(root, 'src/components'), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap((entry) => {
      const dir = join(root, 'src/components', entry.name);
      return readdirSync(dir)
        .filter((name) => name.endsWith('.css'))
        .map((name) => join(dir, name));
    }),
];

const RULES = [
  [/#[0-9a-fA-F]{3,8}\b/, 'raw hex colour; use a --ns-color-* token'],
  [
    /\b(rgb|rgba|hsl|hsla|oklch|oklab|lab|lch|color)\(/,
    'raw colour function; use a --ns-color-* token',
  ],
  [
    /\b(?!0px)(?:\d*\.)?\d+(px)\b/,
    'raw pixel value; use a token (only 0, 1px and 2px hairlines are allowed)',
  ],
  [/\b(?:\d*\.)?\d+(rem|pt)\b/, 'raw length; use a token'],
  [/\b(?!100d?v[hw])(?:\d*\.)?\d+d?v[hw]\b/, 'viewport length other than 100vw/100vh/100dvh'],
  [/\b(?:\d*\.\d+|[1-9]\d*)m?s\b/, 'raw duration; use --ns-duration-*'],
  [/cubic-bezier\(/, 'raw easing; use --ns-easing-*'],
  [/font-weight:\s*\d/, 'numeric font-weight; use --ns-font-weight-*'],
  [/z-index:\s*-?\d/, 'numeric z-index; use --ns-z-*'],
  [/!important/, '!important is not allowed'],
  [/transition:\s*all\b/, '`transition: all`; list the properties'],
  [/:global|::v-deep/, 'global escape'],
];
const ALLOWED_PX = new Set(['1px', '2px', '0px']);

const problems = [];
for (const file of files) {
  const rel = relative(root, file);
  const source = readFileSync(file, 'utf8');
  const isComponent = rel.startsWith('src/components/');
  if (isComponent && !/^\s*(\/\*[\s\S]*?\*\/\s*)?@layer ns\.components\s*\{/.test(source)) {
    problems.push(`${rel}: wrap the file in @layer ns.components { … }`);
  }
  const lines = source
    .replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' '))
    .split('\n');
  lines.forEach((line, index) => {
    const where = `${rel}:${index + 1}`;
    if (/@(media|container)\b/.test(line)) {
      for (const [, value] of line.matchAll(/(\d+px)/g)) {
        if (!breakpoints.has(value))
          problems.push(
            `${where}: ${value} in a media query is not a breakpoint token (${[...breakpoints].join(', ')})`,
          );
      }
      return;
    }
    for (const [pattern, message] of RULES) {
      const match = pattern.exec(line);
      if (!match) continue;
      if (message.startsWith('raw pixel') && ALLOWED_PX.has(match[0])) {
        const others = [...line.matchAll(/\b(?:\d*\.)?\d+px\b/g)].filter(
          (m) => !ALLOWED_PX.has(m[0]),
        );
        if (!others.length) continue;
      }
      problems.push(`${where}: ${message}\n    ${line.trim()}`);
    }
    if (/@layer\b/.test(line)) return;
    for (const [, cls] of line.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)) {
      if (/^\d/.test(cls)) continue;
      if (!cls.startsWith('ns-') && /[{,]\s*$|^\s*[.&:>+~\w[]/.test(line) && line.includes('{')) {
        problems.push(`${where}: class .${cls} is not an ns- class`);
      }
    }
  });
}

if (problems.length) {
  console.error(`check:css: ${problems.length} problems\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`check:css: ${files.length} stylesheets ok`);
