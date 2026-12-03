# Design system survey, December 2026

Status: research, 2026-12-02. Informs [ADR 0005](../adr/0005-rebuild-as-field.md).

This survey was written alongside ADR 0005 to check its decisions against public precedent. It covers the 14 systems the ADR names, Base UI (our behaviour layer), and Stripe Apps and Linear as visual references.

How to read the sources:

- Unless marked otherwise, each linked page was fetched on 2026-12-02 through a summarising tool, so quoted phrases are close to the page but not verbatim.
- **(Nov note)** means the claim comes from [design system maintenance](design-system-maintenance.md), our sourced note of 2026-11-24.
- **(search)** means it comes from a search-result snippet only.
- **Unverified** means we looked and could not confirm the claim.

## Summary

| System       | Repository                        | Component page                        | Docs metadata            | Tokens                                | Guardrails                   | LLM docs                      | Site sections                     | Themes                     |
| ------------ | --------------------------------- | ------------------------------------- | ------------------------ | ------------------------------------- | ---------------------------- | ----------------------------- | --------------------------------- | -------------------------- |
| Polaris      | Archived Sep 2026                 | Use cases, properties, best practices | `.md` per page           | Unverified                            | Stylelint, codemods          | `.md`                         | Unverified                        | Not found                  |
| Primer       | One package, folder per component | Overview, guidelines, accessibility   | `*.docs.json`            | `$value`/`$type`, base and functional | ESLint plugin, status        | MCP                           | Product, Brand, Accessibility     | Light, dark, high contrast |
| Carbon       | Monorepo, `.mdx` beside source    | Usage, style, code, accessibility     | `.mdx`                   | `$layer-hover-01`                     | Checklist, deprecations page | `llms.txt`, MCP               | Foundations, Components, Patterns | 4 themes                   |
| Atlassian    | Package per component             | Examples, usage, code, accessibility  | `llms-full.txt`          | `color.icon.success`                  | ESLint plugin                | `llms.txt`, MCP               | Tokens, Components                | Light, dark, high contrast |
| Paste        | Package per component             | Guidelines, examples, do and don't    | `type-docs.json`         | Unverified                            | Changesets, codemods         | Not found                     | Unverified                        | Unverified                 |
| GOV.UK       | One package, folder per component | When to use, how it works, research   | YAML params and examples | Sass                                  | Contribution criteria        | Not found                     | Styles, Components, Patterns      | One                        |
| Spectrum     | Monorepo                          | API with props                        | Generated props          | Cascade format                        | Limited `styles` prop        | `llms.txt`, `.md`, MCP        | Foundations, Components           | Light, dark                |
| Fluent       | Package per component             | `SPEC.md`                             | Unverified               | camelCase TypeScript                  | ESLint plugin, `-preview`    | `llms.txt`                    | Design, Develop, Components       | Light, dark, high contrast |
| Geist        | Not public                        | Examples, best practices              | `.md` per page           | 10 × 10 steps                         | Not found                    | `.md`                         | Foundations, Components, Markdown | Unverified                 |
| Radix Themes | `.tsx`, `.props.tsx`, `.css`      | API, examples                         | `.md` per page           | 12 steps                              | Not found                    | `.md`                         | Unverified                        | Light, dark, scaling       |
| shadcn/ui    | Copy-in, registry                 | Usage, examples, API                  | `.md` per page           | oklch pairs                           | Open code                    | `llms.txt`, `.md`, MCP        | Components, Registry              | `.dark` class              |
| Material 3   | Maintenance mode                  | Unverified                            | Not found                | ref, sys, comp                        | Not found                    | Not found                     | Unverified                        | Unverified                 |
| Gestalt      | Deprecated Nov 2025               | Props, usage, accessibility, writing  | Not found                | Style Dictionary                      | ESLint plugin                | Not found                     | Foundations, Components           | Unverified                 |
| EUI          | Monorepo, folder per component    | Usage, props                          | `eui-docgen`             | `backgroundBasePrimary`               | ESLint plugin                | Not found                     | Components, Patterns, Content     | Light, dark, high contrast |
| Base UI      | Folder per part                   | Anatomy, API, data attributes         | Generated API            | None                                  | Not found                    | `llms.txt`, `.md`, in package | Handbook, Components              | None                       |

Sources for the site sections not linked below: [Primer](https://primer.style/), [Spectrum](https://spectrum.adobe.com/), [Fluent](https://fluent2.microsoft.design/), [Gestalt](https://gestalt.pinterest.systems/).

## Systems

### Shopify Polaris

The React repository has been archived since 11 September 2026, checked through the GitHub API. Its README calls polaris-react deprecated ([repo](https://github.com/Shopify/polaris)). Polaris Web Components on shopify.dev succeed it, with these page sections: use cases, properties, events, slots, examples, best practices, limitations. Each page has a Markdown version ([button.md](https://shopify.dev/docs/api/app-home/polaris-web-components/actions/button.md)). The old monorepo shipped `stylelint-polaris` and `polaris-migrator` codemods ([repo](https://github.com/Shopify/polaris)). We took the Markdown twin of each page and the best-practices section. We rejected web components: our products are React only.

### GitHub Primer

`primer/react` is one package. The Button folder holds the implementation, `Button.docs.json`, stories, a CSS module, types and tests ([folder](https://github.com/primer/react/tree/main/packages/react/src/Button)). `Button.docs.json` has these keys: `id`, `name`, `status`, `a11yReviewed`, `stories`, `importPath`, `props` and `passthrough`; its status is `"alpha"` ([file](https://raw.githubusercontent.com/primer/react/main/packages/react/src/Button/Button.docs.json)). Pages have Overview, Guidelines and Accessibility tabs ([button](https://primer.style/product/components/button/)). `primer/primitives` writes tokens with `$value` and `$type`, builds `base` and `functional` outputs, and offers light, dark, high-contrast and colour-blind themes ([primitives](https://github.com/primer/primitives)). Names follow `--bgColor-accent-emphasis` ([colour](https://primer.style/product/primitives/color/)). Other guardrails:

- `eslint-plugin-primer-react` has rules including `no-deprecated-props` ([plugin](https://github.com/primer/eslint-plugin-primer-react)).
- A local MCP server offers `get_component` and `lint_css` ([MCP](https://primer.style/product/getting-started/foundations/mcp)).
- The lifecycle ties status to breaking-change rules ([lifecycle](https://primer.style/guides/component-lifecycle), Nov note).

We took the typed metadata per component, the status field and the product ESLint plugin.

### IBM Carbon

Carbon is a monorepo. A component folder holds `Button.mdx`, stories, tests and a migration note ([folder](https://github.com/carbon-design-system/carbon/tree/main/packages/react/src/components/Button)). Pages have Usage, Style, Code and Accessibility tabs, and the contribution guide requires all four ([button](https://carbondesignsystem.com/components/button/usage/), [contributing](https://carbondesignsystem.com/contributing/get-started/overview/)). Tokens follow `$category-element-state-variant`, for example `$layer-hover-01`, across White, g10, g90 and g100 ([tokens](https://carbondesignsystem.com/elements/color/tokens/)). [`llms.txt`](https://carbondesignsystem.com/llms.txt) lists Foundations, Components, Patterns and Data Visualization. Carbon also has a hosted MCP ([MCP](https://carbondesignsystem.com/developing/carbon-mcp/onboarding-and-setup/)) and a deprecations page ([deprecations](https://carbondesignsystem.com/deprecations), Nov note). We took guidance beside the source, a patterns section and the deprecation list.

### Atlassian Design System

Atlassian ships one npm package per component, `@atlaskit/*` ([llms-full.txt](https://atlassian.design/llms-full.txt)). Tokens are named foundation, property, modifier (`color.icon.success`). The design-tokens page says light, dark and high-contrast modes are all examples of theming ([tokens](https://atlassian.design/foundations/tokens/design-tokens)). The ESLint plugin has a `no-unsafe-design-token-usage` rule ([rule](https://atlassian.design/components/eslint-plugin-design-system/no-unsafe-design-token-usage)), and `ensure-design-token-usage` flags raw values (search). Atlassian publishes [`llms.txt`](https://atlassian.design/llms.txt) and an official MCP. Its public source repository is unverified. We took the raw-value lint and `llms-full.txt`, and rejected one package per component.

### Twilio Paste

Paste has one package per component. A component folder holds `src`, stories, tests, a changelog and `type-docs.json` ([folder](https://github.com/twilio-labs/paste/tree/main/packages/paste-core/components/button)). That file records each prop's type, default, required flag and description ([file](https://raw.githubusercontent.com/twilio-labs/paste/main/packages/paste-core/components/button/type-docs.json)). Guidance is MDX with guidelines, examples, states, composition notes, and do and don't ([index.mdx](https://raw.githubusercontent.com/twilio-labs/paste/main/packages/paste-website/src/pages/components/button/index.mdx)). Every change needs a changeset ([repo](https://github.com/twilio-labs/paste)). The docs site redirected to GitHub, so its structure and theming are unverified. We took props extracted from types and the do-and-don't pairing.

### GOV.UK Design System

`govuk-frontend` is one package with a folder per component: Nunjucks template, Sass, JavaScript, tests and `button.yaml` ([folder](https://github.com/alphagov/govuk-frontend/tree/main/packages/govuk-frontend/src/govuk/components/button)). The YAML holds `params` and `examples`, which feed both the docs and the test fixtures ([button.yaml](https://raw.githubusercontent.com/alphagov/govuk-frontend/main/packages/govuk-frontend/src/govuk/components/button/button.yaml)). Pages open with "When to use this component" and include "Research on this component". The site navigation lists Styles, Components, Patterns and Community ([button](https://design-system.service.gov.uk/components/button/)). Contributions must be useful, unique, usable, consistent and versatile ([criteria](https://design-system.service.gov.uk/community/contribution-criteria/)). We took examples that feed both docs and tests, when-to-use first, and the contribution criteria.

### Adobe Spectrum

`adobe/react-spectrum` is a monorepo of React Spectrum, React Aria and React Stately ([repo](https://github.com/adobe/react-spectrum)). The site serves [`llms.txt`](https://react-spectrum.adobe.com/llms.txt) and a `.md` version of every page ([Button.md](https://react-spectrum.adobe.com/Button.md)). React Aria adds an MCP server ([AI](https://react-aria.adobe.com/ai)). The S2 `styles` prop accepts only a limited set of CSS properties ([styling](https://react-spectrum.adobe.com/styling.md)). Tokens moved to `spectrum-design-data` in a "cascade" format, with light, dark and wireframe sets and per-component files ([data](https://raw.githubusercontent.com/adobe/spectrum-design-data/main/llms.txt), [aliases](https://raw.githubusercontent.com/adobe/spectrum-design-data/main/packages/tokens/src/color-aliases.json)). The fragment we read used `value`, not `$value`, so it is not strict DTCG. Spectrum describes primitive, semantic and component tiers ([tokens](https://spectrum.adobe.com/page/design-tokens), Nov note). We took `llms.txt` with per-page Markdown, and a styling surface limited by design.

### Microsoft Fluent UI

Fluent has one package per component, and `-preview` and `-compat` suffixes mark maturity ([packages](https://github.com/microsoft/fluentui/tree/master/packages/react-components)). Each component keeps a `docs/SPEC.md` covering variants, API, behaviours, accessibility and migration ([SPEC.md](https://raw.githubusercontent.com/microsoft/fluentui/master/packages/react-components/react-button/library/docs/SPEC.md)). Tokens are camelCase TypeScript names (`colorNeutralBackground1`). Exports include `teamsHighContrastTheme` and `createHighContrastTheme` ([tokens](https://raw.githubusercontent.com/microsoft/fluentui/master/packages/tokens/src/index.ts)). Fluent has an [ESLint plugin](https://github.com/microsoft/fluentui/tree/master/packages/react-components/eslint-plugin-react-components) and serves [`llms.txt`](https://storybooks.fluentui.dev/react/llms.txt) from its Storybook host. We took higher contrast as a first-class theme and rejected per-package releases and Storybook-hosted docs.

### Vercel Geist

Geist's source is not public; it ships as `@vercel/geistcn` ([introduction](https://vercel.com/geist/introduction)). Pages are example-driven and end with best practices ([button.md](https://vercel.com/geist/button.md)). Every page answers in Markdown at `.md` or with `Accept: text/markdown` ([components](https://vercel.com/geist/components)); [`llms.txt`](https://vercel.com/geist/llms.txt) returned 404. The colours are ten scales of ten steps, 100 to 1000, each step with a role: backgrounds 100–300, borders 400–600, solid fills 700–800, text 900–1000 ([colours](https://vercel.com/geist/colors)). Geist is a visual reference, and Field uses its Geist Mono typeface. We took steps that each have a role.

### Radix Themes

Each Radix Themes component is `button.tsx`, `button.props.tsx` and plain `button.css` ([components](https://github.com/radix-ui/themes/tree/main/packages/radix-ui-themes/src/components)). Pages have API reference and examples and answer in Markdown at `.md` ([button.md](https://www.radix-ui.com/themes/docs/components/button.md)). Radix Colors uses 12 steps, each with a role ([scale](https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale)):

- 1–2: backgrounds.
- 3–5: component fills (4 hover, 5 selected).
- 6–8: borders (8 focus).
- 9–10: solid fills.
- 11–12: text.

Themes offer light and dark, `accentColor`, `radius` and `scaling` from 90% to 110% ([theme](https://www.radix-ui.com/themes/docs/theme/overview), [spacing](https://www.radix-ui.com/themes/docs/theme/spacing)). We took the 12-step role model and plain CSS per component. We rejected a runtime accent colour.

### shadcn/ui

shadcn/ui is open code copied into projects through a CLI and a registry ([llms.txt](https://ui.shadcn.com/llms.txt), [registry](https://ui.shadcn.com/docs/registry)). Tokens are oklch CSS variables in pairs (`--primary`, `--primary-foreground`), and dark mode is a `.dark` class ([theming](https://ui.shadcn.com/docs/theming)). It supports Base UI ([base button](https://ui.shadcn.com/docs/components/base/button.md)) and offers `llms.txt`, per-page `.md` and an [MCP server](https://ui.shadcn.com/docs/mcp). Field 0.4 was built on shadcn output (ADR 0001), with `hsl()` token values (Nov note). Field 1.0 keeps Base UI, moves its colours to OKLCH as shadcn's current theming does, and leaves the copy-in model and shadcn names (ADR 0005).

### Material Design 3

`material-web` is "in maintenance mode pending new maintainers" ([repo](https://github.com/material-components/material-web)). It has a folder per component and three token tiers: reference (`--md-ref-…`), system (`--md-sys-color-primary`) and component ([theming](https://github.com/material-components/material-web/blob/main/docs/theming/README.md)). m3.material.io pages render only with JavaScript and returned no content, so its page template, themes and density are unverified. We rejected a component token tier: Field components keep private `--_` variables.

### Pinterest Gestalt

Gestalt's README says it has "reached end of life", and the last supported version is v177.0.13, deprecated in November 2025. The repository itself is not archived ([README](https://raw.githubusercontent.com/pinterest/gestalt/master/README.md), checked through the GitHub API). It held `eslint-plugin-gestalt`, `stylelint-plugin-gestalt`, `gestalt-codemods` and Style Dictionary tokens ([packages](https://github.com/pinterest/gestalt/tree/master/packages)). Component pages run in this order: props, usage, best practices, accessibility, localization, variants, writing, a quality checklist, related ([button](https://gestalt.pinterest.systems/web/button)). The rule `prefer-box-no-disallowed` keeps `className` out of `Box` ([ESLint plugin](https://gestalt.pinterest.systems/get_started/developers/eslint_plugin)). Light and dark tokens are known only from a search snippet. We took writing guidance on every page and a lint rule guarding the escape hatch.

### Elastic EUI

EUI is a monorepo with `eui`, `eslint-plugin`, `eui-docgen` and a Docusaurus website ([packages](https://github.com/elastic/eui/tree/main/packages)). A component folder holds the component, styles, stories, tests and an accessibility test ([accordion](https://github.com/elastic/eui/tree/main/packages/eui/src/components/accordion)). `@elastic/eslint-plugin-eui` lists 26 rules, including `no-css-color` ([plugin](https://github.com/elastic/eui/tree/main/packages/eslint-plugin)). Across colour modes "theme keys do not change, only their values", and high-contrast modes are mentioned ([colours](https://eui.elastic.co/docs/getting-started/theming/tokens/colors/)). The site has Components, Patterns and Content sections ([site](https://eui.elastic.co/)). We took names that never change between themes, the no-raw-colour lint and the content section.

### Base UI (behaviour layer)

Base UI is "an unstyled UI component library" ([repo](https://github.com/mui/base-ui)). It exposes state as data attributes (`data-open`, `data-disabled`, `data-starting-style`) and composes elements through a `render` prop ([accordion.md](https://base-ui.com/react/components/accordion.md), [styling](https://base-ui.com/react/handbook/styling.md)). Its API reference is generated ([AGENTS.md](https://raw.githubusercontent.com/mui/base-ui/master/AGENTS.md)). It serves [`llms.txt`](https://base-ui.com/llms.txt) and a `.md` version of every page. The npm package ships the same Markdown: we checked locally that `node_modules/@base-ui/react/docs/react/components/*.md` exists in our installed 1.8.0. We took all behaviour, CSS driven by state attributes, and docs shipped inside the package.

### Stripe Apps UI and Linear (visual references)

- **Stripe Apps** has a closed component set. Only `Box` and `Inline` accept custom styles, through a `css` prop that takes typed tokens; other components have preset styles ([style](https://docs.stripe.com/stripe-apps/style.md), [components](https://docs.stripe.com/stripe-apps/components.md)). We took the shape of the closed API: one open `Box`, everything else preset.
- **Linear** moved theme generation from HSL to LCH and builds themes from three inputs: base colour, accent colour and contrast. The contrast input also gives high-contrast themes ([redesign](https://linear.app/now/how-we-redesigned-the-linear-ui)). We took generation in a perceptual space with a contrast setting.

## What Field adopts

| Field decision                                                         | Precedent                                                                                                                                                                                                                                                                     |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| One folder per component, checked by a contract                        | Primer, Radix Themes, GOV.UK, EUI, Carbon                                                                                                                                                                                                                                     |
| Pages generated from typed metadata                                    | Primer `*.docs.json` with `status`; Paste `type-docs.json`; GOV.UK YAML `params`; Base UI's generated API                                                                                                                                                                     |
| Examples as the single source for docs and tests                       | GOV.UK `examples` feed docs and test fixtures; Geist and Radix pages built from examples                                                                                                                                                                                      |
| Page order: when to use, guidance, content, accessibility, props       | GOV.UK when-to-use first; Gestalt writing and accessibility; Carbon's four kinds of guidance; Paste do and don't                                                                                                                                                              |
| `llms.txt`, `llms-full.txt` and per-page `.md`, shipped in the package | Base UI (site and npm package); Spectrum, shadcn and Carbon `llms.txt`; Atlassian `llms-full.txt`; Geist, Radix and Stripe `.md` twins                                                                                                                                        |
| DTCG tokens (Format Module 2025.10)                                    | The [2025.10 Format Module](https://www.designtokens.org/tr/2025.10/format/) is a Final Community Group Report of 28 October 2025, defining `$value`, `$type`, `$deprecated` and `{alias}`. Primer uses `$value` and `$type`. No other surveyed system was confirmed on DTCG. |
| OKLCH 12-step primitive scales under a semantic tier                   | Radix's 12 steps with roles; Geist's steps with roles; shadcn's oklch values; Linear's LCH generation; Spectrum and Primer tiers                                                                                                                                              |
| Names lock and contrast pairs checked in every theme                   | Atlassian and EUI: themes change values, not names. Higher-contrast themes in Primer, Fluent, Atlassian, EUI and Linear. No surveyed system was confirmed to check contrast pairs in CI.                                                                                      |
| Closed API with one open `Box`                                         | Stripe Apps (`Box`, `Inline`); Gestalt's `Box` lint; Spectrum's limited `styles`                                                                                                                                                                                              |
| ESLint plugin for products                                             | Primer, Atlassian, Gestalt, EUI, Fluent                                                                                                                                                                                                                                       |
| Status lifecycle                                                       | Primer `status` and lifecycle; Fluent `-preview`; Carbon deprecations page                                                                                                                                                                                                    |
| Patterns section                                                       | Carbon, GOV.UK, EUI                                                                                                                                                                                                                                                           |
| Density setting                                                        | Radix `scaling`. Separate density modes were not confirmed elsewhere.                                                                                                                                                                                                         |
| Astro site built from the package                                      | No surveyed precedent: EUI uses Docusaurus and Fluent serves docs from Storybook. The site imports the package itself, so docs cannot drift from code.                                                                                                                        |

## What we rejected and why

- **One package per component** (Paste, Fluent, Atlassian). The release machinery is too much for a team of one to three (ADR 0005).
- **Copy-in source** (shadcn). Every look change conflicted with `upstream/`, and consumers had to run Tailwind.
- **Storybook-hosted docs** (Fluent, Carbon's code docs). They meant two places for examples. The site and the tests now render one set.
- **A component token tier** (Spectrum, Material 3, Primer). Products never need it; component internals use private `--_` variables.
- **A runtime accent or palette** (Radix `accentColor`, Linear's custom themes, our 0.4 palettes). Field has one visual language; only theme, contrast and density vary.
- **Style Dictionary** (Gestalt). A small builder fits our needs: OKLCH maths, contrast checks, a Tailwind theme. The DTCG source keeps Style Dictionary open for native outputs later.
- **An MCP server** (Primer, Carbon, Atlassian, shadcn, Spectrum). The Markdown shipped in the package gives agents docs that match the installed version, with no server to run. We will revisit if agents need search or linting as tools.
- **Codemods** (Polaris, Gestalt, Paste). The 1.0 change turns parts into props, which a codemod cannot do safely. The [migration guide](../migration/1.0.md) and the ESLint plugin cover it.
- **Web components** (Polaris, Carbon, Material). Our products are React.
