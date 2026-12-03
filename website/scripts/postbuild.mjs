// GitHub Pages may answer /components with a redirect to the components/ folder when both
// components.html and components/ exist. A copy as components/index.html serves either path.
// Runs after Pagefind, so search lists each page once.
import { copyFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
for (const entry of readdirSync(dist)) {
  if (!entry.endsWith('.html')) continue;
  const folder = join(dist, entry.slice(0, -'.html'.length));
  if (existsSync(folder) && statSync(folder).isDirectory())
    copyFileSync(join(dist, entry), join(folder, 'index.html'));
}
