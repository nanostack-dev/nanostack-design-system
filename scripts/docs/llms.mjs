// Writes generated/llms/: the Markdown docs that ship in the package as
// @nanostackorg/design-system/llms/*, so agents read docs that match the installed version.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import {
  componentMarkdown,
  componentSlugs,
  docMarkdown,
  docPages,
  llmsFull,
  llmsIndex,
  root,
  tokensMarkdown,
} from './markdown.mjs';

const out = join(root, 'generated/llms');
rmSync(out, { recursive: true, force: true });
const write = (path, content) => {
  mkdirSync(dirname(join(out, path)), { recursive: true });
  writeFileSync(join(out, path), content);
};

write('llms.txt', await llmsIndex({ base: '.' }));
write('llms-full.txt', await llmsFull());
write('tokens.md', tokensMarkdown());
for (const slug of componentSlugs()) write(`components/${slug}.md`, await componentMarkdown(slug));
for (const page of docPages()) write(`${page.path}.md`, docMarkdown(page));
console.log(
  `docs:llms: ${componentSlugs().length} components, ${docPages().length} pages written to generated/llms`,
);
