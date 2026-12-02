# Component contract

Every component in `src/components/<slug>/` follows this contract. `pnpm check:components` enforces the parts marked **checked**. The decision behind it is [ADR 0005](../adr/0005-rebuild-as-field.md). Start a new component with `pnpm new:component <slug>`; never copy another folder by hand.

## Folder

```
src/components/<slug>/
  <slug>.tsx        implementation and prop types                  checked
  <slug>.css        styles, tokens only                            checked
  <slug>.meta.ts    machine-readable metadata (defineMeta)         checked
  <slug>.mdx        guidance shown on the website                  checked
  <slug>.test.tsx   behaviour tests (keyboard, ARIA, callbacks)    checked
  examples/
    default.tsx     the first example on the page                  checked
    <name>.tsx      one file per variant, state or scenario
  index.ts          the public exports, nothing else               checked
```

`<slug>` is kebab-case (`dropdown-menu`). The component name is PascalCase (`DropdownMenu`). One folder can export a family (`Dialog`, `DialogTrigger`, `DialogFooter`); every export is listed in `meta.exports`.

## Implementation (`<slug>.tsx`)

1. **Closed props.** Build prop types with `ClosedProps<…>` from `src/lib/types.ts`: native attributes minus `className` and `style`, which are typed `never`. Products cannot restyle a component. `Box` is the one exception.
2. **One vocabulary.** Use the shared types, never local unions with the same meaning:
   - `variant`: `solid`, `soft`, `outline`, `ghost` (visual weight). Offer only the ones the component needs.
   - `tone`: `neutral`, `accent`, `critical`, `success`, `warning`, `info` (meaning).
   - `size`: `sm`, `md`, `lg`; `md` is the default.
   - `width`: `auto` or `fill`, for controls that can stretch.
   - Spacing props (layout only) take scale keys: `0`, `0.5`, `1`, `1.5`, `2`, `3`, `4`, `5`, `6`, `8`, `10`, `12`, `16`.
   - No colour, radius, margin, shadow or font props.
3. **Document every public prop** with JSDoc, including `@default`. The website props table and `llms/` are generated from it; `pnpm docs:api` fails on an undocumented prop.
4. **Variants are data attributes**, never class modifiers: `data-variant`, `data-tone`, `data-size`, `data-width`. The root element gets `className="ns-<slug>"`; parts get `ns-<slug>-<part>`. Join classes with `cx` from `src/lib/cx.ts`.
5. **Behaviour comes from Base UI** when Base UI has the pattern (dialog, menu, select, tabs, tooltip, popover, toast, checkbox, switch, radio, slider, accordion, scroll area, field). Compose Base UI parts with the `render` prop, not `asChild`. Read the Base UI docs shipped in `node_modules/@base-ui/react/docs/` before wiring a part.
6. **React 19:** `ref` is a normal prop; no `forwardRef`.
7. **Accessible by construction:** icon-only controls require a `label` prop (TypeScript enforces it), form controls connect to `Field` for label, description and error, and every interactive element is reachable and operable with the keyboard.
8. **No outer margin** and no fixed outer width, except through `width`.
9. **Icons** come from `@phosphor-icons/react`, `aria-hidden`, sized by CSS. Products pass icons as `ReactNode` props (`icon`, `leading`, `trailing`).
10. **Links** never import a router. `Button` with `href`, `Link`, and navigation items render the link from `DesignSystemProvider linkComponent`.

## Styles (`<slug>.css`)

1. Wrap everything in `@layer ns.components { … }`. Nesting is allowed; the build compiles it.
2. **Tokens only (checked):** colours, spacing, radius, sizes, font sizes, weights, shadows, durations and easings come from `var(--ns-…)`. Allowed literals: `0`, `1px` and `2px` for hairlines, percentages, `em` for icon sizes, `1` and `0` for opacity transitions, and unitless line-height or z-index values that come from tokens.
3. **States use Base UI attributes:** `[data-disabled]`, `[data-open]`, `[data-highlighted]`, `[data-checked]`, `[data-pressed]`, `[data-invalid]`, `[data-starting-style]`, `[data-ending-style]`.
4. **Focus:** the focusable element carries the `ns-focus-ring` class from `base.css`. Never remove an outline without that class.
5. **Hover** is wrapped in `@media (hover: hover)`. **Press** on buttons is `transform: scale(0.98)`.
6. **Motion:** animate `transform` and `opacity` only, with `--ns-duration-*` and `--ns-easing-*`. Popovers scale from `var(--transform-origin)`; dialogs scale from the centre. Never animate from `scale(0)`. Reduced motion zeroes the duration tokens globally, so components need no media query of their own.
7. **Disabled** uses `--ns-color-fg-disabled` and `--ns-color-bg-disabled`, not opacity alone.
8. **Logical properties** (`padding-inline`, `inset-inline-start`) so right-to-left works.
9. **Density:** heights come from `--ns-size-control-*` and `--ns-size-row`, which change under `data-ns-density="compact"`.

## Metadata (`<slug>.meta.ts`)

`export default defineMeta({...})` from `src/lib/meta.ts`. The type is the schema; the check validates it at runtime too. Fields: `name`, `slug`, `category`, `status` (`alpha`, `beta`, `stable`, `deprecated`), `description` (one sentence), `whenToUse`, `whenNotToUse` (each can point to the component to use instead), `exports`, `examples` (file, title, optional description, in page order), `accessibility` (keyboard and screen-reader notes), `content` (writing rules), `related`, `since`, optional `baseUi` (the Base UI part) and `deprecated` (`{ since, use, reason }`).

## Guidance (`<slug>.mdx`)

Narrative guidance between the generated sections. Use these headings in this order and omit the ones that do not apply: `## Variants`, `## States`, `## Behaviour`, `## Composition`, `## Best practices`. Embed examples with `<Example name="sizes" />` and pair advice with `<DoDont do="…" dont="…" />`. Do not repeat what the metadata says: the page already shows the description, when to use, accessibility, content rules and props.

The website renders a component page in this order: title, status and description; the default example; when to use and when not to use; the MDX guidance; content rules; accessibility; the props table; related components.

## Examples (`examples/*.tsx`)

- `export default function Example()`; no props.
- Import only from `@nanostackorg/design-system`, the same as a product.
- Real content from Nanostack products (flows, runs, monitors, API keys, members). No lorem ipsum, no "Foo".
- Components that show user content need a `worst-case.tsx`: long names, long unbroken strings, empty values, large numbers.
- Every example runs in the test suite in light, dark and both higher-contrast themes with axe; a violation fails the build.

## Tests (`<slug>.test.tsx`)

Vitest in Chromium with `vitest-browser-react`. Cover the keyboard path, the ARIA roles and names, and every callback prop. Rendering and contrast are covered by the example suite; do not repeat them.

## Public exports (`index.ts`)

Export the components and their prop types, nothing internal. `src/index.ts` re-exports every component folder; the package has a single entry point.

## Status

- `alpha`: the API can change in any release; not for production screens.
- `beta`: used in a product; breaking changes only in a minor release with a migration note.
- `stable`: breaking changes only in a major release, after a deprecation.
- `deprecated`: still works, warns in development, shows its replacement; removed in the next major.

## Adding a component or a variant

Use an existing component first. A new variant needs two real product uses. A new component needs: a use case no component covers, a second product that would use it unchanged (otherwise it is a product component), and the full folder above. Product meaning (an HTTP method badge, a flow step) stays in the product.
