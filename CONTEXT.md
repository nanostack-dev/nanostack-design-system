# Design system context

The design system owns the visual language and the components that Nanostack products use unchanged. Products own their domain meaning and how they compose the parts.

## Language

**Field:** The name of the design system's visual language and of the 1.0 rebuild: warm stone neutrals in light themes and cool ink neutrals in dark themes, a plum accent, soft shadows, Instrument Sans and Geist Mono.

**Component:** A UI part with a closed, typed public contract. It lives in its own folder with its styles, metadata, guidance, examples and tests.

**Component contract:** The rules every component folder follows. `pnpm check:components` enforces them ([component-contract.md](docs/technical/component-contract.md)).

**Metadata:** The `<slug>.meta.ts` file. It holds a component's description, when to use it, accessibility notes and example list, and the website and `llms/` are generated from it.

**Guidance:** The `<slug>.mdx` file. It is the narrative between the generated sections of a component page.

**Example:** A file in `examples/` that renders one use of a component. It is the single source for the website and the accessibility test suite.

**Variant:** The visual weight of a component: solid, soft, outline or ghost.

**Tone:** The meaning a component's colour carries: neutral, accent, critical, success, warning or info. Accent marks the primary or selected thing; status tones mark status only.

**Layout primitive:** A component that arranges children and owns spacing: Stack, Inline, Grid, Box.

**Shared look:** A stylesheet several components use so they cannot drift apart:

- `control.css` for text-entry boxes;
- `popup.css` for floating layers and their rows;
- `dialog.css` for dialog parts.

**Product component:** A component whose meaning belongs to one product, such as a flow step or an HTTP method badge. It lives in the product and composes design-system parts.

**Design token:** A named value in `tokens/`, written in the W3C DTCG format. Tokens come in three tiers:

- _primitives_: OKLCH colour scales and dimension scales;
- _semantic tokens_: roles such as `color.bg.surface` and `color.accent.solid`, per theme;
- _density tokens_: control and row heights.

Components read semantic tokens only, as `--ns-*` custom properties.

**Scale:** A 12-step OKLCH colour ramp (stone for light themes, ink for dark themes, plum, red, amber, green, blue, teal, indigo, orange). Steps 1–2 are backgrounds, 3–5 are interactive fills, 6–8 are borders, 9–10 are solid fills, and 11–12 are text. Light and dark have separate ramps.

**Theme:** Light or dark, optionally with higher contrast (`data-ns-contrast="more"`). `system` follows the operating system.

**Density:** Comfortable (36 px controls, 48 px rows) or compact (32 px controls, 40 px rows), set on the provider.

**Contrast pair:** A foreground and background token pair with a minimum ratio, checked in all four themes ([tokens/contrast.json](tokens/contrast.json)). Its `more` block adds pairs checked only in the two higher-contrast themes: stronger minimums, and pairs that must contrast more than in the standard theme.

**Names lock:** [tokens/names.lock](tokens/names.lock), the list of public token names. Removing or renaming a token fails the check until the lock is updated on purpose.

**Page pattern:** One of the page templates products build screens from: list, detail, editor, create and settings.

**Container:** Where an interaction happens. The choices are a full page, tabs, a side sheet, a dialog, a confirm dialog, a popover, an inline edit, a toast or the command palette. The website's patterns section says which to use for which job.

**Status:** A component's maturity:

- `alpha`: may change in any release; becomes `stable` once a product uses it;
- `stable`: changes only with a major release;
- `deprecated`: replaced, and removed in the next major.

**llms docs:** The Markdown twin of the website (`llms.txt`, `llms-full.txt`, one `.md` per page). The package ships it in `dist/llms/`, so agents read docs that match the installed version.
