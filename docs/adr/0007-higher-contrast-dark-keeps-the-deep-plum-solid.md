# 0007: Dark higher contrast keeps the deep plum solid

Status: accepted, 2026-12-04. Ships in 1.0.0-beta.3. Supersedes point 4 of [0006](0006-dark-themes-on-an-ink-neutral.md).

## Context

1.0.0-beta.2 made plum a deep violet solid with white text in dark themes ([0006](0006-dark-themes-on-an-ink-neutral.md)), but kept a light lavender solid with dark text in dark higher contrast. The token check required `accent.solid` to contrast more with the surface than in the standard theme, and a white-text solid cannot get lighter (to stand out more from a dark surface) without dropping its label below 4.5:1. On Echopoint in production, with dark mode and higher contrast, the owner saw the light lavender button and asked for the deep one there too.

## Decision

1. In `dark-contrast`, `accent.solid` is plum step 10 (lightness 0.52) and `accent.solid-hover` step 9 (0.55), both with white text. The label is 5.9:1, stronger than the standard theme's 5.2:1; the button edge stays at least 3:1 against the surface (3.1:1). Plum's dark step 10 moves from 0.51 to 0.52 to keep that edge above 3:1.
2. The higher-contrast rule for the accent solid checks the **label** instead of the edge: `more.stronger` holds `accent.on-solid` on `accent.solid` rather than `accent.solid` on `bg.surface`. The base pair `accent.solid` on `bg.surface` at 3:1 still holds in every theme. Light higher contrast passes both, as before.

## Alternatives

- **Keep the light solid in dark higher contrast.** Meets the old rule, but the owner rejected it: it brings back the pastel accent that 0006 removed.
- **Darken the surfaces in dark higher contrast** so a white-text solid stands out more. Changes every surface in that mode for one button, and moves the distinctness checks between hover, raised and surface.

## Consequences

- Dark mode looks the same in both contrast levels apart from text and edges; the accent no longer flips to a light fill.
- In dark higher contrast the button's edge contrast with the surface is a little lower than in the standard theme (3.1:1 against 3.5:1), still above the 3:1 minimum; its label is higher.
