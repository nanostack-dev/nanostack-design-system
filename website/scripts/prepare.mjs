// Regenerates the props JSON and the Markdown docs from the source, then copies the Markdown
// into public/ so the site serves /llms.txt, /llms-full.txt and one .md per page.
import { execFileSync } from 'node:child_process';
import { cpSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const website = join(dirname(fileURLToPath(import.meta.url)), '..');
const root = join(website, '..');

for (const script of ['scripts/docs/api.mjs', 'scripts/docs/llms.mjs'])
  execFileSync('node', [join(root, script)], { cwd: root, stdio: 'inherit' });

const from = join(root, 'generated/llms');
for (const entry of ['components', 'foundations', 'get-started', 'patterns'])
  rmSync(join(website, 'public', entry), { recursive: true, force: true });
cpSync(from, join(website, 'public'), { recursive: true });
