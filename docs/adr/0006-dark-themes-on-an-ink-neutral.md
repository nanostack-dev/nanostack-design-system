# 0006: Dark themes use an ink neutral and a deep plum solid

Status: accepted, 2026-12-03. Ships in 1.0.0-beta.2. Point 4 superseded by [0007](0007-higher-contrast-dark-keeps-the-deep-plum-solid.md) in 1.0.0-beta.3. Amends [0005](0005-rebuild-as-field.md) point 1 for dark themes; light themes are unchanged.

## Context

In 1.0.0-beta.1 the dark themes reused the light palette's inputs: warm stone neutrals (OKLCH hue 70) and the plum accent (hue 322, chroma 0.17). The plum was lifted to a pastel (lightness 0.68 to 0.81) with dark text on solid fills, and selected rows were tinted plum. On Echopoint in production the owner found dark mode "a little too pink".

A mood board of well-known dark interfaces (Linear, Vercel, GitHub, Railway, Resend, Supabase, Raycast and dark dashboards on Dribbble) showed three patterns that Field broke:

1. The ground is a near-neutral grey or ink, not a warm one. A warm ground under a magenta accent warms the whole page toward pink.
2. A brand colour used in dark mode is a deep solid with white text (Railway's purple, Supabase's green), not a pastel with dark text. The pastel is what reads as pink.
3. Colour is rare: selection and hover are steps of the neutral, not tinted rows.

Five dark directions were compared on the same Echopoint screen, each passing WCAG AA: Charcoal & Plum (neutral grey), Ink Plum (violet-tinted ink), Graphite Mono (near-black, grey primary button), Slate & Plum (blue-grey) and Quiet Stone (today's stone with less warmth). The owner chose **Ink Plum**.

## Decision

1. **A dark-only neutral scale, `ink`.** Hue 295, chroma 0.022 with the flat neutral chroma curve, on its own deeper ladder for steps 1 to 8 (canvas 0.155, surface 0.2). Every dark neutral role (`bg`, `fg`, `border`, `on-solid` of the status tones) aliases `ink-dark`. `stone` becomes light-only.
2. **Plum is a deep solid in dark themes.** The dark plum scale uses hue 302 and chroma 0.14 (the light scale keeps 322 and 0.17); step 9 is lightness 0.55 with white text (`accent.on-solid` is `color.white`, 5.2:1), 3.5:1 against the surface. Links and accent text stay a light lilac (step 11, 9.3:1 on the surface).
3. **Selection is quieter.** `bg.selected` is plum step 4 instead of 5: a violet-grey a step above the surface.
4. **Higher contrast keeps a light accent.** In `dark-contrast` the solid moves to plum step 11 with ink step 1 text (10.1:1), because a white-text solid cannot be both darker and more contrasting with the surface.
5. **The generator takes per-mode inputs.** A scale may set `darkHue`, `darkChroma` and `darkL`, or be `darkOnly` or `lightOnly`, in `scripts/tokens/palette.config.mjs`.

## Alternatives

- **Lower the plum's chroma only (same hue and pastel lightness).** Still pink, only duller.
- **Charcoal & Plum.** Neutral greys with the deep plum solid. Safe, but the plum looks pasted onto the page; kept as the fallback if ink proves too tinted.
- **Graphite Mono.** A light-grey primary button and plum only on focus and links. Quietest, but the product loses its colour in dark mode.
- **Slate & Plum, Quiet Stone.** Slate pulls toward GitHub's identity; Quiet Stone keeps a warm cast that still leans pink under plum.

## Consequences

- Dark themes have a cool, violet-tinted ground and a purple, not pink, accent. Light themes do not change.
- The accent is no longer the same lightness in both themes: a white-text solid in dark, as in light.
- `pnpm check:tokens` holds every contrast pair; the ink surface step was widened so `bg.disabled` stays distinct from the surface.
- Products need no code change. Screens that rely on the plum selection tint read it slightly quieter.
