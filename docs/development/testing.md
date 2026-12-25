# Testing

[CI](../../.github/workflows/ci.yml) and [release verification](../../.github/workflows/release.yml) run the gates that `pnpm check` runs locally:

```sh
pnpm lint            # ESLint, Prettier, check:tokens, check:css, check:components
pnpm typecheck
pnpm docs:api --check
pnpm test            # Vitest in Chromium: component tests and the example suite
pnpm test:package    # build, pack, and check what consumers get
pnpm website:build   # the documentation site
```

## What each check guards

| Check              | Fails when                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `check:tokens`     | Generated primitives or token outputs are stale; a contrast or distinctness pair is under its minimum in any of four themes; light and dark, or comfortable and compact, define different names, or a contrast overlay overrides a name its base lacks; a semantic theme has a raw colour; a public token name changed without updating `tokens/names.lock`                                                        |
| `check:css`        | Component CSS has a raw or named colour (system colours only inside `forced-colors`), a raw length (`rem`, `ch` and `lh` included), duration, easing, weight keyword or z-index, a media query off the breakpoint tokens, a non-`ns-` class, `!important` or `transition: all`, or a rule outside `@layer ns.components`                                                                                           |
| `check:components` | A folder misses a part; metadata is invalid or disagrees with the files; an example is not listed or imports outside the package (any import form); guidance headings are out of order; the implementation uses `forwardRef`, `asChild` or a router; a component's props type allows `className` or `style` (checked with the TypeScript compiler); a Base UI `Portal` has no `container`; `src/index.ts` is stale |
| `docs:api --check` | An own prop has no JSDoc description                                                                                                                                                                                                                                                                                                                                                                               |
| `test`             | A component test fails; axe reports a violation for any example in light, dark, light higher-contrast or dark higher-contrast; or axe reports a violation in an open overlay (`src/test/overlays.test.tsx` opens every Dialog, Sheet, Menu, Select, Combobox, Popover, Tooltip, Toast and the CommandPalette in the four themes)                                                                                   |
| `test:package`     | An export is missing from the tarball, the tarball ships tests or examples, `styles.css` lacks a component or still has nesting, `llms/` lacks a component, the tarball installed into a temporary project fails to import or its types fail a consumer `tsc` check, or a script test (`scripts/test/*.test.mjs`: the ESLint plugin, the CSS, contract and token checks) fails                                     |

`pnpm test` runs at most 4 Chromium pages at once ([vitest.config.ts](../../vitest.config.ts)); `pnpm test --maxWorkers=2` leaves more memory to other work.

Run the script tests alone with `node --test scripts/test/*.test.mjs` (a glob: `node --test scripts/test/` fails on Node 24 with "Cannot find module"). The ESLint test imports the built plugin from `dist/`; build first, or set `NS_ESLINT_PLUGIN=src/eslint/index.ts`.

## Writing tests

Component tests cover the keyboard path, roles and names, and every callback prop. Import from `@nanostackorg/design-system` like a product, and `userEvent` from `vitest/browser`. Wrap overlays in `DesignSystemProvider` so their portal exists. Do not test rendering or contrast: the example suite does, for every example.

Content that varies (long names, unbroken strings, empty values, big numbers) belongs in a `worst-case.tsx` example, so the website shows it and axe checks it.

## Visual evidence

Rendered changes need before/after screenshots at the same viewport, theme and data, attached to the PR with `gh pr create --attach`. Never commit them. The website shows every example in every theme through the header switches, which is the fastest way to capture them.
