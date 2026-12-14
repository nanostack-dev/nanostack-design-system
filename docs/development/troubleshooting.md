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

Seen on 2026-11-17: a fresh `registry.dagger.io/engine:v1.0.0-beta.27` container exits at once. CI went back to engine `v1.0.0-beta.24`, and since 2026-12-13 pins `v1.0.0-beta.32` (`engineVersion` in `.dagger/modules/designsystem/dagger-module.toml` and the `setup-dagger` SHA in `.github/workflows/ci.yml`). Never use beta.27. Move forward only to an engine whose fresh start works: `docker run --rm --privileged registry.dagger.io/engine:<version>` must stay up.

## `pnpm docs:api` takes minutes

Seen on 2026-12-02: building the props JSON took over ten minutes, because `react-docgen-typescript` built a new TypeScript program for each component file. `scripts/docs/api.mjs` now parses every component in one `parse` call (about 20 seconds). Keep it that way when changing the script.

## `dagger check` fails in a git worktree

Seen on 2026-12-02: in a linked worktree with `extensions.worktreeConfig`, Dagger stops at `core.repositoryformatversion does not support extension: worktreeconfig` before running any check. Run the checks from the primary checkout, or run the underlying `pnpm` scripts directly; CI is unaffected.

## The website works locally but its links 404 on GitHub Pages

Pages serves the site under `/nanostack-design-system`. A hand-written root-absolute `href` in a page or component skips that base. Use `url()` from `website/src/lib/url.ts` in `.astro` and `.tsx` files; Markdown links in content pages go through `BaseLink` automatically. Check the built site with `grep -rho 'href="/[^"]*"' website/dist | grep -v '^href="/nanostack-design-system'`.

## A component collapses to one letter per line

**Symptom:** inside a centred flex row, an inline-block or a content-sized grid track, a component's text wraps after every character. The FormSection example on the website did this in 1.0.0-beta.0.

**Cause:** the component is a size container (`container-type: inline-size`). Size containment removes its intrinsic width, so a parent that sizes children to their content gives it zero.

**Fix:** set `inline-size: 100%` in the rule that declares `container-type`. `pnpm check:css` now fails when that rule has no `inline-size` or `width`.

## Website code blocks or examples are unreadable in dark mode

**Code blocks:** the syntax colours come from the `field` code theme (`website/src/lib/code-theme.mjs`), which emits `--code-*` variables that `site.css` maps to Field text tokens. Do not switch back to a light/dark pair of editor themes: Shiki writes the light colours inline, the dark rule cannot override them, and their colours were chosen for their own background, not Field's.

**Live examples:** they hydrate lazily (`client:visible`) and their server HTML is light. The inline script at the end of `Docs.astro` writes the page's theme, contrast and density onto every example root before hydration and whenever the reader changes them. A new island that renders `DesignSystemProvider` must read `useSiteSettings()` for all three, or its first render will not match.

**Check:** build the site, serve it, and run axe `color-contrast` on every page in the four themes. Also measure the nodes axe reports as incomplete (text over the dotted example background), because axe skips them.
