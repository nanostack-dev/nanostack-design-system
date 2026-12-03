// The style rules of docs/technical/component-contract.md, as a function over one stylesheet's
// source. scripts/check-css.mjs runs it on every stylesheet; scripts/test/check-css.test.mjs
// proves each rule with a failing sample.

/** CSS named colours. `transparent` and `currentcolor` are allowed: they carry no palette. */
const NAMED_COLORS = new Set(
  `aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet
brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan
darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen
darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey
darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite
forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew
hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue
lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon
lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime
limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple
mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue
mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid
palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum
powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen
seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal
thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen`.split(/\s+/),
);
/** System colours: they exist for forced-colors mode and nowhere else. */
const SYSTEM_COLORS = new Set(
  `highlight highlighttext canvastext canvas buttontext buttonface buttonborder graytext linktext
visitedtext activetext fieldtext`.split(/\s+/),
);
const COLOR_PROPERTY = /(color|background|border|outline|shadow|fill|stroke|decoration|^--)/;
const ALLOWED_PX = new Set(['1px', '2px', '0px']);
/** Relative lengths a component may use: `em`. Everything else must be a token. */
const LENGTH_UNITS = /\b(?:\d*\.)?\d+(rem|pt|ch|lh|rlh|ex|cap|ic)\b/;

const RULES = [
  [/#[0-9a-fA-F]{3,8}\b/, 'raw hex colour; use a --ns-color-* token'],
  [
    /\b(rgb|rgba|hsl|hsla|oklch|oklab|lab|lch|color|hwb)\(/,
    'raw colour function; use a --ns-color-* token',
  ],
  [/\b(?!0px)(?:\d*\.)?\d+(px)\b/, 'raw pixel value; use a token (only 0, 1px and 2px hairlines)'],
  [/\b(?!100d?v[hw])(?:\d*\.)?\d+d?v[hw]\b/, 'viewport length other than 100vw/100vh/100dvh'],
  [/\b(?:\d*\.\d+|[1-9]\d*)m?s\b/, 'raw duration; use --ns-duration-*'],
  [/cubic-bezier\(/, 'raw easing; use --ns-easing-*'],
  [
    /font-weight:\s*(\d|bold|normal|bolder|lighter)/i,
    'literal font-weight; use --ns-font-weight-*',
  ],
  [/z-index:\s*-?\d/, 'numeric z-index; use --ns-z-*'],
  [/!important/, '!important is not allowed'],
  [/transition:\s*all\b/, '`transition: all`; list the properties'],
  [/:global|::v-deep/, 'global escape'],
];

/** Blanks comments and string contents but keeps every newline, so line numbers hold. */
function blank(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/(['"])(?:\\.|(?!\1)[^\\\n])*\1/g, (m) => m[0] + ' '.repeat(m.length - 2) + m[0]);
}

/**
 * Splits a stylesheet into blocks (rules and at-rules with their prelude and depth) and
 * statements (declarations and block-less at-rules), each with its line and its ancestors.
 */
export function parseCss(source) {
  const text = blank(source);
  const items = [];
  const stack = [];
  let start = 0;
  const lineAt = (index) => {
    let line = 1;
    for (let i = 0; i < index; i++) if (text[i] === '\n') line++;
    return line;
  };
  const flush = (end, kind) => {
    const raw = text.slice(start, end);
    const lead = raw.length - raw.trimStart().length;
    const body = raw.trim();
    if (body) {
      items.push({
        kind,
        text: body,
        line: lineAt(start + lead),
        depth: stack.length,
        ancestors: stack.map((b) => b.text),
      });
    }
  };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(') {
      // Skip parenthesised values: `url(a;b)` and `(min-width: 1px)` hold no block structure.
      let depth = 1;
      while (++i < text.length && depth) {
        if (text[i] === '(') depth++;
        else if (text[i] === ')') depth--;
      }
      i--;
    } else if (ch === '{') {
      flush(i, 'block');
      const body = text.slice(start, i).trim();
      stack.push({ text: body });
      start = i + 1;
    } else if (ch === ';') {
      flush(i, 'statement');
      start = i + 1;
    } else if (ch === '}') {
      flush(i, 'statement');
      stack.pop();
      start = i + 1;
    }
  }
  return items;
}

/**
 * @param {string} source stylesheet text
 * @param {string} rel path for messages
 * @param {{ breakpoints: Set<string>, layer?: string | null }} options `layer` is the layer the
 *   file must live in (every rule inside it); null skips the layer check.
 */
export function checkStylesheet(source, rel, { breakpoints, layer = 'ns.components' }) {
  const problems = [];
  const items = parseCss(source);
  const report = (line, message, snippet) =>
    problems.push(`${rel}:${line}: ${message}${snippet ? `\n    ${snippet}` : ''}`);

  if (layer) {
    const layerBlocks = items.filter(
      (item) => item.kind === 'block' && item.depth === 0 && item.text === `@layer ${layer}`,
    );
    const declaresOnly = items.every(
      (item) => item.depth !== 0 || (item.kind === 'statement' && item.text.startsWith('@layer')),
    );
    if (!layerBlocks.length && !declaresOnly) report(1, `wrap the file in @layer ${layer} { … }`);
    for (const item of items) {
      if (item.depth !== 0) continue;
      if (item.kind === 'block' && item.text === `@layer ${layer}`) continue;
      if (item.kind === 'statement' && item.text.startsWith('@layer ')) continue;
      if (/^@(keyframes|font-face|property)\b/.test(item.text)) continue;
      // A condition may wrap layers (`@media (prefers-reduced-motion) { @layer ns.tokens { … } }`).
      if (item.kind === 'block' && /^@(media|supports|container)\b/.test(item.text)) {
        const children = items.filter((c) => c.depth === 1 && c.ancestors[0] === item.text);
        if (children.length && children.every((c) => /^@layer ns\./.test(c.text))) continue;
      }
      report(
        item.line,
        `rule outside @layer ${layer}: unlayered CSS beats every layer, so it would restyle products`,
        item.text.slice(0, 80),
      );
    }
  }

  for (const item of items) {
    if (item.kind === 'block') {
      if (/^@(media|container)\b/.test(item.text)) {
        for (const [, value] of item.text.matchAll(/(\d+px)/g)) {
          if (!breakpoints.has(value))
            report(
              item.line,
              `${value} in a media query is not a breakpoint token (${[...breakpoints].join(', ')})`,
            );
        }
      } else if (!item.text.startsWith('@')) {
        for (const [, cls] of item.text.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)) {
          if (!cls.startsWith('ns-')) report(item.line, `class .${cls} is not an ns- class`);
        }
      }
      continue;
    }
    if (item.text.startsWith('@')) continue;
    const decl = item.text;
    const colon = decl.indexOf(':');
    if (colon === -1) continue;
    const property = decl.slice(0, colon).trim().toLowerCase();
    // Custom property names and var() names are identifiers, not values: `var(--ns-red)` is fine.
    const value = decl.slice(colon + 1).replace(/var\(\s*--[\w-]+/g, 'var(');
    const text = `${property}: ${value}`;
    for (const [pattern, message] of RULES) {
      const match = pattern.exec(text);
      if (!match) continue;
      if (message.startsWith('raw pixel') && ALLOWED_PX.has(match[0])) {
        const others = [...text.matchAll(/\b(?:\d*\.)?\d+px\b/g)].filter(
          (m) => !ALLOWED_PX.has(m[0]),
        );
        if (!others.length) continue;
      }
      report(item.line, message, decl);
    }
    const length = LENGTH_UNITS.exec(value);
    if (length) report(item.line, `raw ${length[1]} length; use a token or \`em\``, decl);
    if (COLOR_PROPERTY.test(property)) {
      const inForced = item.ancestors.some((a) => /forced-colors/.test(a));
      for (const [word] of value.matchAll(/(?<![\w-])[a-zA-Z]+(?![\w-(])/g)) {
        const name = word.toLowerCase();
        if (NAMED_COLORS.has(name))
          report(item.line, `named colour "${word}"; use a --ns-color-* token`, decl);
        else if (SYSTEM_COLORS.has(name) && !inForced)
          report(
            item.line,
            `system colour "${word}" is allowed only inside @media (forced-colors: active)`,
            decl,
          );
      }
    }
  }
  // A size container has no intrinsic inline size, so in a shrink-to-fit context (a centred flex
  // row, an inline-block, a grid track sized to content) it collapses to zero and its text spills
  // out a letter per line. The rule that makes it a container must also give it a width.
  const declsOf = (key) =>
    items.filter((i) => i.kind === 'statement' && i.ancestors.join('\u0000') === key);
  for (const item of items) {
    if (item.kind !== 'statement' || !/^container-type\s*:\s*(inline-size|size)\b/.test(item.text))
      continue;
    const sized = declsOf(item.ancestors.join('\u0000')).some((d) =>
      /^(inline-size|width)\s*:/.test(d.text),
    );
    if (!sized)
      report(
        item.line,
        'a size container collapses to zero width where its parent shrinks to fit; set inline-size in the same rule',
        item.text,
      );
  }
  return problems;
}
