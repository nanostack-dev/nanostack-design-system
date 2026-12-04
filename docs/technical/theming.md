# Theming

Field has two themes, light and dark, each with a higher-contrast variant, and two densities. The provider writes them as attributes on its root element; every token follows, so components take no theme prop.

| Choice   | Values                                                          | Attribute          | Provider prop |
| -------- | --------------------------------------------------------------- | ------------------ | ------------- |
| Theme    | `light`, `dark`, `system`                                       | `data-ns-theme`    | `theme`       |
| Contrast | `standard`, `more`, `system` (follows `prefers-contrast: more`) | `data-ns-contrast` | `contrast`    |
| Density  | `comfortable`, `compact`                                        | `data-ns-density`  | `density`     |

`system` follows `prefers-color-scheme`. The attributes also work on any element (the website sets them on `<html>`), so a product can theme a region without a second provider.

## Tokens

Sources are W3C Design Tokens (DTCG 2025.10) JSON in `tokens/`:

- `primitives/color.tokens.json`: twelve-step OKLCH scales for stone (light only), ink (dark only), plum, red, amber, green, blue, teal, indigo and orange, separate for light and dark. A scale can take its own hue, chroma or ladder for dark themes (`darkHue`, `darkChroma`, `darkL`); plum uses that to be a deep violet solid in dark ([ADR 0006](../adr/0006-dark-themes-on-an-ink-neutral.md)). **Generated** from [palette.config.mjs](../../scripts/tokens/palette.config.mjs) by `scripts/tokens/generate-primitives.mjs`: a lightness ladder per theme, a chroma curve per scale and gamut mapping into sRGB. Never edit the JSON by hand.
- `primitives/dimension.tokens.json`: space, radius, font, duration, easing, z-index and breakpoints.
- `semantic/light.tokens.json`, `dark.tokens.json`: the roles components read (`color.bg.*`, `color.fg.*`, `color.border.*`, `color.<tone>.{solid, solid-hover, soft, soft-hover, border, text, on-solid}`, `color.data.1–6`, `shadow.*`), as aliases to primitives.
- `semantic/light-contrast.tokens.json`, `dark-contrast.tokens.json`: overrides for `data-ns-contrast="more"`.
- `semantic/comfortable.tokens.json`, `compact.tokens.json`: control and row heights.
- `semantic/base.tokens.json`: theme-independent sizes (icons, focus ring, layout widths, containers, dialogs, popovers, table columns, sidebar).

`pnpm tokens` builds `src/styles/tokens.css` (custom properties named `--ns-<path>`), `src/styles/tailwind.css` and `src/tokens/tokens.json` (every token with its values per theme, for the website and tools). Primitive colours are not emitted as CSS: products and components use semantic roles.

## Checks

`pnpm check:tokens` fails when:

- the generated primitives or built outputs are stale;
- a contrast pair in [contrast.json](../../tokens/contrast.json) is below its minimum in any of the four themes (60 pairs, including distinctness pairs that keep a hover, selected or disabled fill visibly apart from its surface);
- in the two higher-contrast themes, a `more.pairs` entry is below its stronger minimum (`fg.muted` 7:1 on every background), or a `more.stronger` entry (text, accent text and label, tone border, sunken and edge tokens) does not contrast more than in the standard theme. For the accent solid the label is what gets stronger, so dark higher contrast can keep a deep solid with white text ([ADR 0007](../adr/0007-higher-contrast-dark-keeps-the-deep-plum-solid.md)). An override that leaves a text token where it was fails;
- a semantic theme file contains a raw colour instead of an alias (backdrop and card border excepted);
- a public token name was added or removed without updating [names.lock](../../tokens/names.lock) (`node scripts/tokens/check.mjs --update`).

## Changing a colour

1. Change the ladder or the scale in `palette.config.mjs`, or the alias in a semantic file.
2. Run `pnpm tokens`, then `pnpm check:tokens`.
3. Run `pnpm test`: the example suite checks real contrast with axe in four themes.
4. Attach before/after screenshots of the affected components in light and dark to the PR.

A new role is a new semantic token in every theme file, a contrast pair when it carries text, and a names-lock update.
