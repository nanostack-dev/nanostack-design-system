# Design system documentation

Start with [agent rules](../AGENTS.md), [vocabulary](../CONTEXT.md) and [installation](../README.md). Product-facing guidance (foundations, components, patterns) is the website, built from `website/` and the component folders.

## System and decisions

- [Architecture](technical/architecture.md): source, outputs, the public boundary and verification.
- [Component contract](technical/component-contract.md): the folder, implementation, style, metadata, guidance, example and test rules every component follows.
- [Theming](technical/theming.md): themes, contrast, density, the token pipeline and its checks.
- [Motion](technical/motion.md): durations, easings, rules and reduced motion.
- [ADR index](adr/README.md). Current: [ADR 0005](adr/0005-rebuild-as-field.md), the Field rebuild; [ADR 0003](adr/0003-product-mark-in-the-brand-slot.md), the brand slot.
- [1.0 migration](migration/1.0.md) and [changelog](../CHANGELOG.md).

## Research

- [Design-system survey, December 2026](research/design-system-survey-2026-12.md): fourteen public systems and what Field took from each.
- About 0.4, kept for history: [maintenance practices](research/design-system-maintenance.md), [component audit, November 2026](research/component-audit-2026-11.md), [versioning and deprecation proposal](research/versioning-and-deprecation-proposal.md) (its status lifecycle is now in the component contract).

## Development and operations

- [Setup](development/setup.md), [testing](development/testing.md), [troubleshooting](development/troubleshooting.md).
- [Publishing and consumer upgrades](runbooks/deployment.md), [rollback](runbooks/rollback.md).

Component usage lives beside its code: `src/components/<slug>/<slug>.mdx` and `<slug>.meta.ts`, rendered on the website.
