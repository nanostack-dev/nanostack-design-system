# Architectural decisions

The code is the source of truth. Each record here is a dated snapshot of a plan Alexis agreed before the work. It explains why; it stays as written after its change merges. When a record and the code disagree, the code wins.

- [0001: Own the shadcn code and close the component API](0001-own-shadcn-with-a-closed-api.md): accepted in 0.2.0. Points 1, 2 and 7 superseded by 0005; the closed API stands.
- [0002: Ship glass as an opt-in material, set on the provider](0002-glass-material-through-the-provider.md): accepted in 0.3.0. Superseded by 0005 (glass removed).
- [0003: Let a product put its own mark in the brand slot](0003-product-mark-in-the-brand-slot.md): accepted in 0.3.4, still in force.
- [0004: Generate colour themes from palette inputs on one lightness ladder](0004-themes-generated-from-palette-inputs.md): accepted in 0.4.0. Superseded by 0005 (one palette; the generated-ladder idea carries into the token pipeline).
- [0005: Rebuild the system as Field: Base UI, component CSS, metadata-driven docs](0005-rebuild-as-field.md): accepted in 1.0.0-beta.0. Point 1 amended by 0006 for dark themes.
- [0006: Dark themes use an ink neutral and a deep plum solid](0006-dark-themes-on-an-ink-neutral.md): accepted in 1.0.0-beta.2. Point 4 superseded by 0007.
- [0007: Dark higher contrast keeps the deep plum solid](0007-higher-contrast-dark-keeps-the-deep-plum-solid.md): accepted in 1.0.0-beta.3.

Keep existing numbers and rationale. New consequential decisions use the next number and record status, context, decision, alternatives and consequences. A reversal adds a superseding record; current behaviour and migration instructions are updated separately.
