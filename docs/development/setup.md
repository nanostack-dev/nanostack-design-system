# Local setup

[package.json](../../package.json) owns the Node and pnpm versions (Node `>=22.16.0`, pnpm `10.33.0`).

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm website          # documentation site with live examples, http://localhost:4321
```

The repository is a pnpm workspace: the package at the root and the Astro site in `website/`. The site renders the package from `src/` through a Vite alias, so changes show without a build. Run `node scripts/docs/api.mjs` once after adding or changing props so the props tables update; restart the site after adding a component folder.

Day-to-day commands:

| Command                                                   | What                                                                             |
| --------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `pnpm new:component <slug> <category>`                    | Scaffold a component folder from `templates/component/` and regenerate the lists |
| `pnpm sync`                                               | Regenerate `src/index.ts` and `src/styles/components.css`                        |
| `pnpm tokens`                                             | Rebuild token outputs from `tokens/`                                             |
| `pnpm vitest run src/components/<slug>`                   | One component's tests                                                            |
| `pnpm vitest run src/test/examples.test.tsx -t "<slug>/"` | One component's examples through axe in four themes                              |
| `pnpm check`                                              | Every gate                                                                       |

## Agent clients

Codex, OpenCode and Grok Build read `AGENTS.md` directly. Claude Code loads it through the committed [.claude/settings.json](../../.claude/settings.json) SessionStart hook. Start from this repository or a nested directory. No external skill or workspace checkout is required; Base UI's own docs ship in `node_modules/@base-ui/react/docs/`.
