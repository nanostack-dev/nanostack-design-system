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

| Check              | Fails when                                                                                                                                                                                                                                                                   |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:tokens`     | Generated primitives or token outputs are stale; a contrast pair is under its minimum in any of four themes; a semantic theme has a raw colour; a public token name changed without updating `tokens/names.lock`                                                             |
| `check:css`        | Component CSS has a raw colour, length, duration, easing, numeric weight or z-index, a media query off the breakpoint tokens, a non-`ns-` class, `!important` or `transition: all`, or is outside `@layer ns.components`                                                     |
| `check:components` | A folder misses a part; metadata is invalid or disagrees with the files; an example is not listed or imports outside the package; guidance headings are out of order; the implementation uses `forwardRef`, `asChild`, a router or open style props; `src/index.ts` is stale |
| `docs:api --check` | An own prop has no JSDoc description                                                                                                                                                                                                                                         |
| `test`             | A component test fails, or axe reports a violation for any example in light, dark, light higher-contrast or dark higher-contrast                                                                                                                                             |
| `test:package`     | An export is missing from the tarball, the tarball ships tests or examples, `styles.css` lacks a component or still has nesting, `llms/` lacks a component, or the ESLint plugin tests fail                                                                                  |

## Writing tests

Component tests cover the keyboard path, roles and names, and every callback prop. Import from `@nanostackorg/design-system` like a product, and `userEvent` from `vitest/browser`. Wrap overlays in `DesignSystemProvider` so their portal exists. Do not test rendering or contrast: the example suite does, for every example.

Content that varies (long names, unbroken strings, empty values, big numbers) belongs in a `worst-case.tsx` example, so the website shows it and axe checks it.

## Visual evidence

Rendered changes need before/after screenshots at the same viewport, theme and data, attached to the PR with `gh pr create --attach`. Never commit them. The website shows every example in every theme through the header switches, which is the fastest way to capture them.
