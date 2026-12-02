# 0005: Rebuild the system as Field: Base UI, component CSS, metadata-driven docs

Status: accepted, 2026-12-02. Ships in 1.0.0-beta.0. Supersedes [0001](0001-own-shadcn-with-a-closed-api.md) points 1, 2 and 7, [0002](0002-glass-material-through-the-provider.md) and [0004](0004-themes-generated-from-palette-inputs.md). Keeps 0001's closed API and [0003](0003-product-mark-in-the-brand-slot.md)'s brand slot.

## Context

The owner was not satisfied with the look or the design of 0.4 (blue Tide palette, glass material, Plus Jakarta and Outfit) and asked for a rebuild to the level of Stripe, Linear and Airbnb. Four directions were compared on five real Echopoint screens (flow overview, flow editor, runs table, create page, dialogs). The owner chose direction C, **Field**: warm stone neutrals, a plum accent, soft shadows that define surfaces, Instrument Sans with Geist Mono, generous controls.

Three things in 0.4 also worked against a rebuild of that size:

1. Components were shadcn output edited in place and tracked against `upstream/` for three-way merges. A new visual language rewrites every class, so the merge base stops being useful and every upstream update becomes a conflict.
2. Consumers had to run Tailwind and point `@source` at our `dist` to get component styles. The component look depended on the consumer's build.
3. Usage lived in Storybook story descriptions, the website was Storybook, and nothing generated docs for agents. Guidance, examples and the props table could drift apart.

Research on 14 public systems (Polaris, Primer, Carbon, Atlassian, Paste, GOV.UK, Spectrum, Fluent, Geist, Radix Themes, shadcn, Material 3, Gestalt, EUI) is summarised in [the design-system survey](../research/design-system-survey-2026-12.md).

## Decision

1. **Field visual language.** Tokens are authored in the W3C Design Tokens format (2025.10) under `tokens/`: generated OKLCH primitive scales (12 steps, light and dark), semantic themes (light, dark, two higher-contrast overrides), density sets (comfortable, compact). `pnpm tokens` builds CSS custom properties named `--ns-*`, a JSON index for the website and tools, and an optional Tailwind v4 theme for product code. Components read semantic tokens only.
2. **Base UI for behaviour, our CSS for looks.** Each component wraps Base UI primitives (or plain elements) and is styled by its own CSS file in `@layer ns.components`, with `ns-` class names and `data-*` attributes for variants and states. We no longer track shadcn upstream. The package ships one compiled `styles.css`; consumers need no Tailwind.
3. **The closed API stays** (0001 points 3, 4, 5, 6): typed props only, no `className` or `style` on components, one variant vocabulary, layout primitives own spacing, `Box` is the one open escape hatch. The vocabulary is updated: tone `brand` is renamed `accent`, sizes are `sm`, `md`, `lg`, and spacing uses the token scale keys (`1` = 4 px, `4` = 16 px).
4. **One folder per component, one contract.** Implementation, CSS, a typed metadata file, the guidance page (MDX), examples, tests and the public barrel live together. `pnpm check:components` fails when a part is missing or a rule is broken. `pnpm new:component` scaffolds the folder from `templates/component/`.
5. **Examples are the single source.** The website renders them live with their code, and the test suite renders every example in light, dark and both higher-contrast themes with axe. Storybook is removed.
6. **A website built from the source.** `website/` is an Astro site that uses the package itself. Component pages are generated from the metadata, the MDX guidance, the examples and a props table extracted from the TypeScript source. The same build writes `llms.txt`, `llms-full.txt` and a Markdown file per page, and the package ships the same Markdown in `llms/` so agents read docs that match the installed version.
7. **Guardrails as code.** Token names are locked (`tokens/names.lock`), contrast pairs are checked in every theme, component CSS may not contain raw colours or raw spacing, and the package exports an ESLint plugin for products (`@nanostackorg/design-system/eslint`).
8. **Dropped:** the glass material, the four palettes and the theme picker, Storybook, `upstream/` and the shadcn token names. Higher contrast stays as `data-ns-contrast="more"`.

## Alternatives

- **Restyle the 0.4 components in place.** Keeps the shadcn merge base and Tailwind classes, but every class changes anyway, and consumers stay coupled to Tailwind. Rejected.
- **Tailwind classes compiled into our CSS.** Authoring in utilities inside our build removes the consumer coupling, but long class strings with data-attribute variants are harder to read and review than plain CSS, and `data-*` state selectors from Base UI read more clearly in CSS. Rejected.
- **CSS-in-JS or Panda recipes.** Adds a runtime or a build tool for consumers. Rejected.
- **Style Dictionary.** The standard token builder. Our needs (OKLCH maths, gamut mapping, contrast checks, a Tailwind theme) are small and specific, so a 200-line builder over DTCG files is easier to reason about. The source stays DTCG, so Style Dictionary can replace the builder when we need Swift or Android outputs.
- **Storybook plus a docs site.** Two places for examples. Rejected for one source rendered by the site and the tests.
- **A monorepo with one package per component (Paste, Fluent).** Too much release machinery for a team of one to three people. One package plus `website/` in the same workspace.

## Consequences

- 1.0.0-beta.0 is a full breaking release. Echopoint, Anchor and Atelier migrate screen by screen; the [migration guide](../migration/1.0.md) maps every 0.4 component and token.
- Visual changes now land in CSS files reviewers can read, and the website shows every example in every theme.
- Adding a component means filling a template, and the checks refuse a half-documented one.
- We own all behaviour wiring above Base UI, including fixes shadcn used to provide.
