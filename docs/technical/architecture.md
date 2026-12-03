# Architecture

This repository publishes one React package, `@nanostackorg/design-system`, and builds its documentation website from the same source. Products own routing, data, copy and product-specific components; the package owns tokens, reusable components, layout primitives and their documentation. [ADR 0005](../adr/0005-rebuild-as-field.md) records why it is built this way.

## Source to outputs

```
tokens/*.tokens.json ──pnpm tokens──▶ src/styles/tokens.css, src/styles/tailwind.css, src/tokens/tokens.json
src/components/<slug>/                 implementation, CSS, meta, MDX guidance, examples, tests
   ├─ pnpm sync ─────────────────────▶ src/index.ts, src/styles/components.css
   ├─ scripts/docs/api.mjs ──────────▶ generated/api/<slug>.json   (props from the TypeScript source)
   └─ scripts/docs/llms.mjs ─────────▶ generated/llms/              (Markdown for agents)
scripts/build.mjs ───────────────────▶ dist/  (ES modules, .d.ts, styles.css, fonts.css, tailwind.css, tokens.json, llms/, eslint/)
website/ (Astro) ────────────────────▶ the documentation site, rendering the same metadata, guidance, examples and props
```

| Area                     | Responsibility                                                                                                                                                                              |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tokens/`                | DTCG sources: primitives (generated OKLCH scales, dimensions), semantic themes (light, dark, two higher-contrast overrides), density (comfortable, compact), contrast pairs, the names lock |
| `src/components/<slug>/` | One component and everything about it; [the contract](component-contract.md)                                                                                                                |
| `src/styles/`            | `base.css` (scoped element defaults, focus ring, reduced motion), `control.css` and `popup.css` (shared looks), generated token CSS                                                         |
| `src/provider/`          | `DesignSystemProvider`: theme, contrast and density attributes on `.ns-root`, the router link adapter, the portal container, the tooltip delay group and the toast region                   |
| `src/lib/`               | Shared prop types (`ClosedProps`, `DomProps`, the vocabulary), `cx`, the metadata schema                                                                                                    |
| `src/eslint/`            | The ESLint plugin for products: no style props on components, no internal classes, no deep imports                                                                                          |
| `src/test/`              | The example suite: every example rendered in four themes and checked with axe                                                                                                               |
| `scripts/`               | Token build and checks, `check-css`, `check-components`, docs generation, `new-component`, package build and test                                                                           |
| `website/`               | Astro site: foundations, components, patterns, tokens, `llms.txt`                                                                                                                           |

## Public boundary

The package has one JavaScript entry (`.`) plus `styles.css`, `fonts.css`, `tailwind.css`, `tokens.json`, `eslint` and `llms/*`. Components accept typed props; `className` and `style` are typed `never`. `Box` is the open primitive for product components that need a look no component gives, with tokens only.

Styles are plain CSS in cascade layers `ns.tokens`, `ns.base` and `ns.components`, compiled into one `styles.css` by Lightning CSS. Its first line declares `theme, base, ns.tokens, ns.base, ns.components, components, utilities`; `layers.css` ships the same line alone, for products to import before `tailwindcss`, so preflight sits below Field and utilities above it in every import order. Unlayered product CSS beats every layer, so products keep global element rules in `@layer base`. Element defaults are scoped to `.ns-root` and `.ns-portal`, so the stylesheet never restyles a page it is not mounted in. Components carry `ns-<slug>` classes and `data-*` attributes for variants and states. Products need no Tailwind; `tailwind.css` is an optional theme that maps the tokens for product code.

Behaviour comes from Base UI. Popups portal into the provider's `.ns-portal` element, inside the themed root, so they inherit theme and density. The provider creates that element during its first client render (it is null on the server, where portals render nothing), so an overlay with `defaultOpen` portals into it from the start. An overlay opened inside a dialog, sheet, popover or the AppShell drawer portals into that overlay's portal node instead (`PortalNesting`), because a modal hides everything outside its own portal from assistive technology. Popups (`z.dropdown`) sit above dialogs and sheets (`z.modal`), so a Select inside a Dialog shows. Links render through the provider's `linkComponent`, so the package never imports a router.

## Build and verification

`pnpm build` writes the props JSON and the Markdown docs, then builds ES modules (one per source file), declarations, the compiled stylesheet and copies the token outputs. `pnpm test:package` packs the tarball and checks every export, that `styles.css` holds every component, that `llms/` covers every component, and runs the ESLint plugin tests. Vitest runs component tests and the example suite in Chromium.

The website renders the package from source through a Vite alias, so the site always shows the current code. It is a separate output from npm; see [publishing](../runbooks/deployment.md).
