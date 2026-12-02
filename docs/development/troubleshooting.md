# Development troubleshooting

## Browser tests fail with `Cannot read properties of null (reading 'useRef')`

Two copies of React were loaded: Vite re-optimised a dependency in the middle of a run (it prints "Vite unexpectedly reloaded a test"). [vitest.config.ts](../../vitest.config.ts) pre-bundles React, Phosphor and every Base UI entry so this should not happen. If a new dependency triggers it, add it to `optimizeDeps.include`, delete `node_modules/.vite`, and rerun.

## A test file fails to import with `Failed to resolve import "./components/<slug>"`

`src/index.ts` lists a folder that has no `index.ts` yet (a half-written component). Finish the folder or run `pnpm sync` after removing it.

## Browser tests cannot find Chromium

Run `pnpm exec playwright install chromium` (on Linux CI, `--with-deps`). Report sandbox or browser failures as verification limits, not passes.

## A product's components look unstyled

The product did not import `@nanostackorg/design-system/styles.css`, or rendered components outside `DesignSystemProvider`. The provider sets the theme attributes and the `.ns-root` element defaults. Popups that render outside it lose the theme.

## A product's CSS overrides a component

Product CSS outside a cascade layer beats every `ns` layer. That only matters when the product targets `ns-` classes or bare elements inside components. The ESLint plugin flags `ns-` class names. Scope bare element rules, such as `h2 { … }` in prose styles, to the product's own containers.

## Router links behave like plain anchors

Pass the router's link as `DesignSystemProvider linkComponent={Link}`. The default is `<a>`.

## Package release identity fails

The tag must be `v` plus the exact package version, the commit must be on `origin/main`, and `CHANGELOG.md` must have that version with notes. Fix the source in a reviewed change; never move a published tag. See [publishing](../runbooks/deployment.md).

## Every CI check fails with `start engine: new client: context deadline exceeded`

Seen on 2026-11-17: a fresh `registry.dagger.io/engine:v1.0.0-beta.27` container exits at once. CI pins engine `v1.0.0-beta.24` (`engineVersion` in `.dagger/modules/designsystem/dagger-module.toml` and the `setup-dagger` SHA in `.github/workflows/ci.yml`). Move forward only to an engine whose fresh start works: `docker run --rm --privileged registry.dagger.io/engine:<version>` must stay up.
