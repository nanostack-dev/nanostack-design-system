// One place that turns the source (component metadata, MDX guidance, examples, props,
// tokens and the website's MDX pages) into Markdown. The website serves it as .md pages
// and llms.txt; scripts/docs/llms.mjs writes the same files into the package.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

export const root = new URL('../../', import.meta.url).pathname;
const componentsDir = join(root, 'src/components');
export const docsDir = join(root, 'website/src/content/docs');
export const SITE = 'https://design.nanostack.dev';

export const SECTIONS = [
  { id: 'get-started', title: 'Get started' },
  { id: 'foundations', title: 'Foundations' },
  { id: 'patterns', title: 'Patterns' },
];

export const CATEGORY_TITLES = {
  layout: 'Layout',
  typography: 'Typography',
  actions: 'Actions',
  forms: 'Forms',
  feedback: 'Feedback',
  overlays: 'Overlays',
  navigation: 'Navigation',
  'data-display': 'Data display',
  'app-structure': 'App structure',
};

export function componentSlugs() {
  return readdirSync(componentsDir, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isDirectory() && existsSync(join(componentsDir, entry.name, `${entry.name}.meta.ts`)),
    )
    .map((entry) => entry.name)
    .sort();
}

export async function loadMeta(slug) {
  const module = await import(join(componentsDir, slug, `${slug}.meta.ts`));
  return module.default;
}

export function loadApi(slug) {
  const file = join(root, 'generated/api', `${slug}.json`);
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { slug, components: [] };
}

export function exampleSource(slug, name) {
  return readFileSync(join(componentsDir, slug, 'examples', `${name}.tsx`), 'utf8').trimEnd();
}

function guidanceSource(slug) {
  const file = join(componentsDir, slug, `${slug}.mdx`);
  return existsSync(file) ? readFileSync(file, 'utf8') : '';
}

function tokens() {
  return JSON.parse(readFileSync(join(root, 'src/tokens/tokens.json'), 'utf8')).tokens;
}

function attr(tag, name) {
  const match = new RegExp(`${name}=(?:"([^"]*)"|\\{\\s*"([^"]*)"\\s*\\}|'([^']*)')`).exec(tag);
  return match ? (match[1] ?? match[2] ?? match[3]) : undefined;
}

/** One token value for a column: by theme, by density, or the single value. */
function tokenValue(token, mode) {
  const values = token.values;
  if (values.all !== undefined) return values.all;
  if (mode && values[mode] !== undefined) return values[mode];
  if (values.comfortable !== undefined)
    return `${values.comfortable} comfortable, ${values.compact} compact`;
  return values.light;
}

export function tokenTable(prefix) {
  const rows = tokens().filter(
    (token) => token.name === prefix || token.name.startsWith(`${prefix}.`),
  );
  const themed = rows.some((token) => token.values.light);
  const head = themed
    ? '| Token | CSS variable | Light | Dark | Use |\n| --- | --- | --- | --- | --- |'
    : '| Token | CSS variable | Value | Use |\n| --- | --- | --- | --- |';
  const body = rows
    .map((token) =>
      themed
        ? `| ${token.name} | \`${token.cssVar}\` | \`${tokenValue(token, 'light')}\` | \`${tokenValue(token, 'dark')}\` | ${token.description ?? ''} |`
        : `| ${token.name} | \`${token.cssVar}\` | \`${tokenValue(token)}\` | ${token.description ?? ''} |`,
    )
    .join('\n');
  return `${head}\n${body}`;
}

/** Replaces the MDX components used in guidance and pages with plain Markdown. */
export function mdxToMarkdown(source, { slug } = {}) {
  const body = source.replace(/^---\n[\s\S]*?\n---\n/, '');
  // Code fences are copied as they are: only the prose between them is rewritten.
  return body
    .split(/(^```[\s\S]*?^```$)/m)
    .map((part) => (part.startsWith('```') ? part : proseToMarkdown(part, slug)))
    .join('')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function proseToMarkdown(source, slug) {
  const KNOWN = /^<(Example|DoDont|TokenTable)\b/;
  return (
    source
      .replace(/^import .*$/gm, '')
      .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
      // Drop site-only components first, so the code inserted below is never touched.
      .replace(/<[A-Z][A-Za-z]*\b[^>]*\/>/g, (tag) => (KNOWN.test(tag) ? tag : ''))
      .replace(
        /<Callout[^>]*>([\s\S]*?)<\/Callout>/g,
        (_, text) => `> ${text.trim().replace(/\n/g, '\n> ')}`,
      )
      .replace(
        /<DoDont\s[^>]*\/>/g,
        (tag) => `- **Do:** ${attr(tag, 'do')}\n- **Don't:** ${attr(tag, 'dont')}`,
      )
      .replace(/<TokenTable\s[^>]*\/>/g, (tag) => tokenTable(attr(tag, 'prefix')))
      .replace(/<Example\s[^>]*\/>/g, (tag) => {
        const name = attr(tag, 'name');
        const from = attr(tag, 'component') ?? slug;
        return from && name ? '```tsx\n' + exampleSource(from, name) + '\n```' : '';
      })
  );
}

function propsMarkdown(api) {
  return api.components
    .map((component) => {
      const rows = component.props
        .map((prop) => {
          const type = (prop.values?.length ? prop.values.join(' \\| ') : prop.type)
            .replace(/\|/g, '\\|')
            .replace(/\\\\\|/g, '\\|');
          return `| \`${prop.name}\`${prop.required ? ' (required)' : ''} | \`${type}\` | ${prop.default ? `\`${prop.default}\`` : ''} | ${prop.description.replace(/\n+/g, ' ')} |`;
        })
        .join('\n');
      const inherited = component.inheritedCount
        ? `\n\nAlso accepts the native attributes of its element (${component.inheritedCount}), except \`className\` and \`style\`.`
        : '';
      const intro = `### ${component.name}\n\n${component.description ? `${component.description}\n\n` : ''}`;
      // A hook or a prop-less part gets its description, not an empty table.
      if (!rows) return `${intro}${inherited}`.trim();
      return `${intro}| Prop | Type | Default | Description |\n| --- | --- | --- | --- |\n${rows}${inherited}`;
    })
    .join('\n\n');
}

export async function componentMarkdown(slug) {
  const meta = await loadMeta(slug);
  const api = loadApi(slug);
  const parts = [
    `# ${meta.name}`,
    `> ${meta.description}`,
    `Status: ${meta.status}. Import: \`import { ${meta.exports.join(', ')} } from '@nanostackorg/design-system';\``,
    '```tsx\n' + exampleSource(slug, meta.examples[0]?.file ?? 'default') + '\n```',
    '## When to use\n\n' + meta.whenToUse.map((line) => `- ${line}`).join('\n'),
    '## When not to use\n\n' +
      meta.whenNotToUse
        .map(
          (item) =>
            `- ${item.text}${item.use ? ` Use [${item.use}](${item.use}.md) instead.` : ''}`,
        )
        .join('\n'),
  ];
  const guidance = mdxToMarkdown(guidanceSource(slug), { slug });
  if (guidance) parts.push(guidance);
  const shown = new Set([
    meta.examples[0]?.file,
    ...[...guidanceSource(slug).matchAll(/<Example\s+name="([^"]+)"/g)].map((m) => m[1]),
  ]);
  const rest = meta.examples.filter((example) => !shown.has(example.file));
  if (rest.length) {
    parts.push(
      '## Examples\n\n' +
        rest
          .map(
            (example) =>
              `### ${example.title}\n\n${example.description ? `${example.description}\n\n` : ''}\`\`\`tsx\n${exampleSource(slug, example.file)}\n\`\`\``,
          )
          .join('\n\n'),
    );
  }
  if (meta.content?.length)
    parts.push('## Content\n\n' + meta.content.map((line) => `- ${line}`).join('\n'));
  parts.push('## Accessibility\n\n' + meta.accessibility.map((line) => `- ${line}`).join('\n'));
  parts.push('## Props\n\n' + propsMarkdown(api));
  if (meta.related?.length)
    parts.push(
      '## Related\n\n' + meta.related.map((related) => `- [${related}](${related}.md)`).join('\n'),
    );
  return parts.join('\n\n') + '\n';
}

export function docPages() {
  const pages = [];
  for (const section of SECTIONS) {
    const dir = join(docsDir, section.id);
    if (!existsSync(dir)) continue;
    for (const file of readdirSync(dir).filter(
      (name) => name.endsWith('.mdx') || name.endsWith('.md'),
    )) {
      const source = readFileSync(join(dir, file), 'utf8');
      const front = /^---\n([\s\S]*?)\n---/.exec(source)?.[1] ?? '';
      const field = (name) =>
        new RegExp(`^${name}:\\s*(.*)$`, 'm').exec(front)?.[1]?.replace(/^['"]|['"]$/g, '');
      pages.push({
        section: section.id,
        slug: file.replace(/\.mdx?$/, ''),
        path: `${section.id}/${file.replace(/\.mdx?$/, '')}`,
        title: field('title') ?? file,
        description: field('description') ?? '',
        order: Number(field('order') ?? 100),
        file: relative(root, join(dir, file)),
        source,
      });
    }
  }
  return pages.sort((a, b) => a.section.localeCompare(b.section) || a.order - b.order);
}

/**
 * Site links become relative Markdown links, so the copy in node_modules works offline:
 * /patterns/forms#x -> ../patterns/forms.md#x from a page one folder deep.
 */
export function relativeLinks(markdown, depth = 1) {
  const up = depth === 0 ? './' : '../'.repeat(depth);
  return markdown.replace(
    /\]\(\/([a-z0-9-]+(?:\/[a-z0-9-]+)*)(#[^)]*)?\)/g,
    (match, path, hash = '') => {
      if (path === 'components') return `](${up}llms.txt${hash})`;
      return `](${up}${path}.md${hash})`;
    },
  );
}

export function docMarkdown(page, depth = 1) {
  return relativeLinks(
    `# ${page.title}\n\n> ${page.description}\n\n${mdxToMarkdown(page.source)}\n`,
    depth,
  );
}

export async function llmsIndex() {
  const lines = [
    '# Nanostack Field',
    '',
    '> The Nanostack design system: React components on Base UI, styled by design tokens, with a closed API. Every product screen is built from these components, the layout primitives and the page patterns below.',
    '',
    'Rules for agents: import from `@nanostackorg/design-system` only; never pass `className` or `style` to a component (Box is the one exception); use `Stack`, `Inline` and `Grid` for spacing; pick a page pattern before building a screen; one primary button per view.',
    '',
  ];
  const pages = docPages();
  for (const section of SECTIONS) {
    const inSection = pages.filter((page) => page.section === section.id);
    if (!inSection.length) continue;
    lines.push(`## ${section.title}`, '');
    for (const page of inSection)
      lines.push(`- [${page.title}](./${page.path}.md): ${page.description}`);
    lines.push('');
  }
  const metas = await Promise.all(componentSlugs().map(loadMeta));
  for (const [category, title] of Object.entries(CATEGORY_TITLES)) {
    const inCategory = metas.filter((meta) => meta.category === category);
    if (!inCategory.length) continue;
    lines.push(`## Components: ${title}`, '');
    for (const meta of inCategory)
      lines.push(`- [${meta.name}](./components/${meta.slug}.md): ${meta.description}`);
    lines.push('');
  }
  lines.push(
    '## Optional',
    '',
    `- [Design tokens](./tokens.md): every public token with its light and dark value`,
    `- [Full documentation in one file](./llms-full.txt)`,
    '',
  );
  return lines.join('\n');
}

export function tokensMarkdown() {
  const groups = [
    'color.bg',
    'color.fg',
    'color.border',
    'color.accent',
    'color.critical',
    'color.success',
    'color.warning',
    'color.info',
    'color.data',
    'shadow',
    'space',
    'radius',
    'font',
    'size',
    'duration',
    'easing',
    'layout',
    'focus',
    'z',
    'breakpoint',
  ];
  return `# Design tokens\n\n> Every public token. Components read semantic tokens; products should too.\n\n${groups.map((group) => `## ${group}\n\n${tokenTable(group)}`).join('\n\n')}\n`;
}

export async function llmsFull() {
  // The file sits beside llms.txt, so every link starts from the root of the docs.
  const parts = [await llmsIndex()];
  for (const page of docPages()) parts.push(docMarkdown(page, 0));
  for (const slug of componentSlugs())
    parts.push(
      (await componentMarkdown(slug)).replace(/\]\((?=[a-z0-9-]+\.md\))/g, '](./components/'),
    );
  parts.push(tokensMarkdown());
  return parts.join('\n\n---\n\n');
}
