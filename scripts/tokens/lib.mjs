// Reads DTCG token files, resolves aliases and turns values into CSS.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { css as oklchCss, fitGamut } from '../lib/oklch.mjs';

export const root = fileURLToPath(new URL('../../', import.meta.url));
export const read = (p) => JSON.parse(readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8'));

/** Flatten a DTCG tree into [{ path, type, value, description }], inheriting $type. */
export function flatten(tree, prefix = [], inherited) {
  const out = [];
  const type = tree.$type ?? inherited;
  for (const [key, node] of Object.entries(tree)) {
    if (key.startsWith('$') || node === null || typeof node !== 'object') continue;
    const path = [...prefix, key];
    if ('$value' in node) {
      out.push({
        path,
        type: node.$type ?? type,
        value: node.$value,
        description: node.$description,
        deprecated: node.$deprecated,
      });
    }
    out.push(...flatten(node, path, node.$type ?? type));
  }
  return out;
}

export function index(...trees) {
  const map = new Map();
  for (const t of trees) for (const tok of flatten(t)) map.set(tok.path.join('.'), tok);
  return map;
}

const ALIAS = /^\{([^}]+)\}$/;
export function resolve(value, map, seen = []) {
  if (typeof value === 'string') {
    const m = ALIAS.exec(value);
    if (m) {
      const target = map.get(m[1]);
      if (!target) throw new Error(`Unknown alias ${value}`);
      if (seen.includes(m[1])) throw new Error(`Alias cycle: ${[...seen, m[1]].join(' -> ')}`);
      return resolve(target.value, map, [...seen, m[1]]);
    }
  }
  return value;
}

export const cssVar = (path) => `--ns-${path.join('-')}`;

const dim = (v) => (typeof v === 'object' && v && 'unit' in v ? `${v.value}${v.unit}` : String(v));

export function colorOf(v) {
  if (typeof v === 'object' && v.colorSpace === 'oklch') {
    const [L, C, H] = fitGamut(v.components);
    if (v.alpha !== undefined && v.alpha < 1) {
      return `oklch(${+L.toFixed(3)} ${+C.toFixed(3)} ${+H.toFixed(1)} / ${v.alpha})`;
    }
    return oklchCss([L, C, H]);
  }
  throw new Error(`Unsupported colour ${JSON.stringify(v)}`);
}

export function toCss(type, v, map) {
  const val = resolve(v, map);
  switch (type) {
    case 'color':
      return colorOf(val);
    case 'dimension':
    case 'duration':
      return dim(val);
    case 'fontFamily':
      return val
        .map((f) =>
          /[\s-]/.test(f) &&
          !f.startsWith('ui-') &&
          !['sans-serif', 'monospace', 'system-ui', '-apple-system'].includes(f)
            ? `"${f}"`
            : f,
        )
        .join(', ');
    case 'fontWeight':
    case 'number':
      return String(val);
    case 'cubicBezier':
      return `cubic-bezier(${val.join(', ')})`;
    case 'shadow':
      return val
        .map(
          (s) =>
            `${dim(s.offsetX)} ${dim(s.offsetY)} ${dim(s.blur)} ${dim(s.spread)} ${colorOf(resolve(s.color, map))}`,
        )
        .join(', ');
    default:
      throw new Error(`Unsupported token type ${type}`);
  }
}
