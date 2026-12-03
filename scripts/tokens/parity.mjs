// Theme parity: the themes and densities of one design must define the same names, and a
// contrast overlay may only tighten a name its base theme already defines.
import { flatten } from './lib.mjs';

const names = (tree) => new Set(flatten(tree).map((token) => token.path.join('.')));
const missing = (from, other) => [...from].filter((name) => !other.has(name)).sort();

/**
 * @param {{ base?: object, light: object, dark: object, lightContrast: object,
 *   darkContrast: object, compact: object, comfortable: object }} trees DTCG token trees
 * @returns {string[]} problems
 */
export function checkParity(trees) {
  const problems = [];
  const base = trees.base ? names(trees.base) : new Set();
  const light = names(trees.light);
  const dark = names(trees.dark);
  for (const name of missing(light, dark))
    problems.push(`parity: ${name} is in the light theme but not in dark`);
  for (const name of missing(dark, light))
    problems.push(`parity: ${name} is in the dark theme but not in light`);
  for (const [overlay, theme, label] of [
    [trees.lightContrast, light, 'light-contrast'],
    [trees.darkContrast, dark, 'dark-contrast'],
  ]) {
    for (const name of missing(names(overlay), new Set([...theme, ...base])))
      problems.push(
        `parity: ${label} overrides ${name}, which its base theme does not define; an overlay only changes existing names`,
      );
  }
  const compact = names(trees.compact);
  const comfortable = names(trees.comfortable);
  for (const name of missing(compact, comfortable))
    problems.push(`parity: ${name} is in compact but not in comfortable`);
  for (const name of missing(comfortable, compact))
    problems.push(`parity: ${name} is in comfortable but not in compact`);
  return problems;
}
