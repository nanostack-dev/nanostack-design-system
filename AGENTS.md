# Nanostack design system (Field)

`@nanostackorg/design-system` is Nanostack's design system, "Field". It ships:

- React components built on Base UI and styled by design tokens;
- a closed, typed API;
- one compiled stylesheet;
- docs for people and for agents.

Products (Echopoint, Anchor, Atelier) own routes, data, copy and the components whose meaning is theirs. Why the system is built this way: [ADR 0005](docs/adr/0005-rebuild-as-field.md).

## Read by task

The repository holds every rule and tool needed to work on it alone; no workspace checkout or external skill is required.

- **Add or change a component:** [the component contract](docs/technical/component-contract.md) is the rulebook. Start with `pnpm new:component <slug> <category>`.
- **Tokens, themes or density:** [theming](docs/technical/theming.md) and [motion](docs/technical/motion.md).
- **How the parts fit:** [architecture](docs/technical/architecture.md) and the vocabulary in [CONTEXT.md](CONTEXT.md).
- **First checkout or a local failure:** [setup](docs/development/setup.md), [testing](docs/development/testing.md) and [troubleshooting](docs/development/troubleshooting.md).
- **Publishing, or upgrading a product:** [deployment](docs/runbooks/deployment.md), [rollback](docs/runbooks/rollback.md) and the [1.0 migration guide](docs/migration/1.0.md).
- **Product guidance:** page templates, containers, forms, tables and voice live on the website under `website/src/content/docs/`.

## Layout

| Path                                                              | What                                                                                                                                                                             | Who edits                                                                   |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `tokens/`                                                         | DTCG token sources: primitives, semantic themes, density, contrast pairs, names lock                                                                                             | Hand-written; primitives generated from `scripts/tokens/palette.config.mjs` |
| `src/components/<slug>/`                                          | One component: `.tsx`, `.css`, `.meta.ts`, `.mdx`, `.test.tsx`, `examples/`, `index.ts`                                                                                          | Hand-written, from `templates/component/`                                   |
| `src/styles/`                                                     | `base.css`, the shared `control.css` and `popup.css`, `forced-colors.css`, `layers.css` (layer order for products with Tailwind), `fonts.css`                                    | Hand-written                                                                |
| `src/styles/tokens.css`, `tailwind.css`, `src/tokens/tokens.json` | Built tokens                                                                                                                                                                     | `pnpm tokens` only                                                          |
| `src/index.ts`, `src/styles/components.css`                       | Lists of every component                                                                                                                                                         | `pnpm sync` only                                                            |
| `src/provider/`                                                   | `DesignSystemProvider`: theme, contrast, density, router link, portals, toasts                                                                                                   | Hand-written                                                                |
| `src/eslint/`                                                     | The ESLint plugin products install                                                                                                                                               | Hand-written                                                                |
| `src/test/`                                                       | The example suite: every example in 4 themes with axe                                                                                                                            | Hand-written                                                                |
| `scripts/`                                                        | Token build and checks, contract and CSS checks, docs generation, package build and test; `scripts/checks/` holds the parsers the checks share, `scripts/test/` their node tests | Hand-written                                                                |
| `website/`                                                        | Astro documentation site, built from the source                                                                                                                                  | Hand-written pages in `website/src/content/docs/`                           |
| `generated/`                                                      | Props JSON and Markdown docs, rebuilt by `pnpm build`                                                                                                                            | Never commit                                                                |

## Rules

1. **Closed API.** Components take typed props only. `className` and `style` are typed `never`. `Box` is the only open export.
2. **One vocabulary:**
   - `variant`: `solid`, `soft`, `outline`, `ghost`.
   - `tone`: `neutral`, `accent`, `critical`, `success`, `warning`, `info`.
   - `size`: `sm`, `md`, `lg`.
   - `width`: `auto`, `fill`.
   - Spacing props take token scale keys (`1` = 4 px, `4` = 16 px).
   - A new value needs two real product uses.
3. **Tokens only.** Component CSS reads `var(--ns-*)`; `pnpm check:css` rejects raw colours, lengths, durations and easings. A missing token is a token change in `tokens/` with `pnpm tokens` and `node scripts/tokens/check.mjs --update`. Never use a literal.
4. **Base UI for behaviour.** Import parts by path, compose with `render`, and portal into `usePortalContainer()`. Read the shipped docs in `node_modules/@base-ui/react/docs/react/components/` first.
5. **The folder contract.** It is checked by `pnpm check:components`: every part present, metadata valid, examples listed, guidance headings in order, examples importing like a product.
6. **Examples are the single source.** The website renders them, and the test suite runs each one through axe in light, dark and both higher-contrast themes.
7. **Shared looks live in one place:**
   - text-entry boxes in `control.css`;
   - floating layers and their rows in `popup.css`;
   - dialog parts in `dialog/dialog.css`.

   Use them; do not restyle the same thing in a component.

8. **Product meaning stays in the product.** An HTTP method badge or a flow step is a product component built from these parts.

## Consumer rule

Copy this section into each product guide.

- Import UI only from `@nanostackorg/design-system`. Load `@nanostackorg/design-system/fonts.css` and `/styles.css` once; with Tailwind, import `/layers.css` before `tailwindcss` and keep global element rules in `@layer base`. Wrap the app in `DesignSystemProvider linkComponent={RouterLink}`.
- Pages compose components and the layout primitives (`Stack`, `Inline`, `Grid`, `Box`) with props only. No `className`, no `ns-` classes, no deep imports. Enforce it with the ESLint plugin: `import nanostack from '@nanostackorg/design-system/eslint'` and add `nanostack.configs.recommended`.
- Pick a page pattern (list, detail, editor, create, settings) and the right container (page, tabs, sheet, dialog, popover) before building a screen.
- Agents read `node_modules/@nanostackorg/design-system/dist/llms/llms.txt`. It holds the same docs as the website, for the installed version.
- A missing variant, or a component a second product needs, goes back to this repository.

## Gates

Before a PR, run `pnpm check`. It runs:

- `lint`: ESLint, Prettier, token checks, CSS rules, the contract;
- `typecheck`;
- `docs:api --check`, which fails on an undocumented prop;
- `test`: unit tests, plus every example in 4 themes with axe;
- `test:package`: the packed tarball, exports, CSS coverage, shipped docs and the ESLint plugin.

Also build the website with `pnpm website:build`. Attach before/after screenshots to the PR with `gh pr create --attach`; never commit them.

## Release

API changes need a `CHANGELOG.md` entry: a `## <version>` heading and an `Upgrade:` line. Each npm publish needs Alexis's approval. After approval:

1. `git tag v<version>` on `origin/main`.
2. Push the tag.
3. `gh workflow run release.yml --ref v<version>`.

## Delivery and documentation

Fetch `origin/main` and edit in an isolated worktree. Use Conventional Commits. Update the owning docs in the same PR:

- component guidance in its `.mdx` and `.meta.ts`;
- current behaviour in `docs/technical/`;
- verified repairs in `docs/development/`;
- vocabulary in `CONTEXT.md`;
- product guidance in `website/src/content/docs/`.

The code is the source of truth. An [ADR](docs/adr/README.md) is a dated snapshot of a plan Alexis agreed before the work, with a diagram first that reads in 10 seconds; leave it as written after the merge. Preserve ADR numbers. Keep [the index](docs/README.md) current. `AGENTS.md` is the only agent guide filename.
