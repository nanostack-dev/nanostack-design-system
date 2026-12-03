// Extracts the props of every exported component from the TypeScript source into
// generated/api/<slug>.json, for the website props table and llms/.
// Only props declared in this package are listed; native HTML attributes and Base UI
// props are summarised as "also accepts". Fails when an own prop has no JSDoc.
// `--check` validates without writing.
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

import docgen from 'react-docgen-typescript';

const root = new URL('../../', import.meta.url).pathname;
const check = process.argv.includes('--check');
const componentsDir = join(root, 'src/components');
const outDir = join(root, 'generated/api');

const parser = docgen.withCustomConfig(join(root, 'tsconfig.json'), {
  savePropValueAsString: true,
  shouldExtractLiteralValuesFromEnum: true,
  shouldRemoveUndefinedFromOptional: true,
  propFilter: () => true,
});

const slugs = readdirSync(componentsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

const problems = [];
const isOwn = (prop) =>
  (prop.declarations ?? [prop.parent]).some(
    (declaration) => declaration?.fileName && !declaration.fileName.includes('node_modules'),
  );

// className and style exist only to be refused; they are documented once on the website.
const HIDDEN = new Set(['className', 'style', 'ref', 'key']);

if (!check) mkdirSync(outDir, { recursive: true });

// One parse over every file builds one TypeScript program; a parse per file would build 51.
const files = slugs.map((slug) => join(componentsDir, slug, `${slug}.tsx`));
const parsed = parser.parse(files);

for (const slug of slugs) {
  const file = join(componentsDir, slug, `${slug}.tsx`);
  const components = parsed
    // Internal helpers (`@internal` in their JSDoc) are not public API.
    .filter((component) => component.filePath === file && !('internal' in (component.tags ?? {})))
    .map((component) => {
      const own = [];
      let inherited = 0;
      for (const [name, prop] of Object.entries(component.props)) {
        // Box is the one open component: its className and style are real props.
        if (HIDDEN.has(name) && !(slug === 'box' && (name === 'className' || name === 'style')))
          continue;
        if (!isOwn(prop)) {
          inherited += 1;
          continue;
        }
        if (!prop.description?.trim())
          problems.push(`${relative(root, file)}: ${component.displayName}.${name} has no JSDoc`);
        own.push({
          name,
          type: prop.type?.raw ?? prop.type?.name ?? 'unknown',
          values: prop.type?.value?.map?.((entry) => entry.value) ?? undefined,
          required: prop.required,
          default: prop.defaultValue?.value ?? prop.tags?.default ?? undefined,
          description: prop.description ?? '',
        });
      }
      own.sort((a, b) => Number(b.required) - Number(a.required) || a.name.localeCompare(b.name));
      return {
        name: component.displayName,
        description: component.description,
        props: own,
        inheritedCount: inherited,
      };
    });
  if (!check)
    writeFileSync(
      join(outDir, `${slug}.json`),
      JSON.stringify({ slug, components }, null, 2) + '\n',
    );
}

if (problems.length) {
  console.error(`docs:api: ${problems.length} undocumented props\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(
  `docs:api: ${slugs.length} components ${check ? 'checked' : 'written to generated/api'}`,
);
