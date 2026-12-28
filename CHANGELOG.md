# Changelog

## 1.0.1

- A `Radio` disabled by its `RadioGroup` or `Field`, and a `Switch` disabled by its `Field`, look disabled like one disabled by its own prop: label colour, cursor and card tile.
- A `Table` or `DataTable` with `stickyHeader` that scrolls only down is a focusable, named region, as one that scrolls sideways already was.
- A `Card` whose `actions` are `false` or `null`, with no title or description, no longer renders an empty header.
- The ESLint rule `no-deep-imports` allows `layers.css` and `package.json`, which the package exports.
- Links in `llms/llms-full.txt` reach the files beside it.
- The labels of `Button`, `ButtonLink` and `Badge` no longer cut off the bottom of g, p and y. Heights do not change.

Upgrade: no API change. Pin `1.0.1`.

## 1.0.0

The first stable release of Field. The API and styles are those of 1.0.0-beta.4.

- Every component a product uses is `stable`: breaking changes only in a major release, after a deprecation. `CommandPalette` stays `alpha`. The `beta` component status is gone; a component goes from `alpha` to `stable` once a product uses it.
- Releases publish to npm's `latest` tag, which moves from 0.4.2 to 1.0.0. The release workflow no longer accepts `X.Y.Z-beta.N` versions.

Upgrade: no API change from 1.0.0-beta.4. Pin `1.0.0`. From 0.4, follow the [migration guide](docs/migration/1.0.md).

## 1.0.0-beta.4

- A read-only `Input`, `Textarea`, `Select` or `Combobox` keeps the surface of an editable control instead of the sunken `bg-subtle` fill; only the shadow goes. A value to copy, such as an organization ID, sits level with the fields around it and no longer reads as disabled.
- A small button at the end of an `Input` (`trailing`, such as a `CopyButton` at `size="sm"`) sits as far from the right edge as from the top and bottom.

Upgrade: no API change.

## 1.0.0-beta.3

- Dark higher contrast (`data-ns-contrast="more"`) keeps the deep plum button with white text instead of switching to a light lavender one ([ADR 0007](docs/adr/0007-higher-contrast-dark-keeps-the-deep-plum-solid.md)). Its label is 5.9:1 (5.2:1 in the standard dark theme) and its edge 3.1:1 against the surface. `pnpm check:tokens` now requires the accent's label, not its edge, to be stronger in the higher-contrast themes. Plum's dark step 10 is a touch lighter (0.52), so the standard dark solid's hover moves with it.

Upgrade: no API change.

## 1.0.0-beta.2

- Dark themes are no longer pink ([ADR 0006](docs/adr/0006-dark-themes-on-an-ink-neutral.md)). The ground, surfaces, borders and text use a new cool `ink` neutral (hue 295) instead of warm stone: canvas is darker (OKLCH 0.155) and the surface 0.2. Plum in dark themes is a deep violet solid (lightness 0.55, hue 302, chroma 0.14) with white text, 5.2:1, instead of a pastel with dark text; links and accent text stay a light lilac (9.3:1 on the surface). `--ns-color-bg-selected` is a step quieter. In dark higher contrast the solid stays light with dark text (10.1:1). Light themes do not change.

Upgrade: no API change. Recheck dark screens: anything that set its own colour next to the accent or the warm ground will look different.

## 1.0.0-beta.1

- `FormSection` puts its title and description above its fields at every width, instead of beside them on wide screens. A form reads in one column, with titles, labels and fields on the same edge.
- A `Card` with a header and no content, such as a link card with only a title and description, keeps its padding under the header. With `padding="none"` such a header no longer draws a hairline above the card's border or the footer's.
- `Card` `actions` wrap under the title when the card is too narrow for both on one row. The title keeps at least 120 px instead of being squeezed to a few letters.
- `AppShell` switches to the drawer below 768 px (`width < 768px`, the same edge as Tailwind's `max-md`), as its docs say. At exactly 768 px it now keeps the sidebar; before, the drawer and top bar already showed there, so a product inset such as `max-md:h-[calc(100dvh-var(--ns-size-topbar))]` was off by one pixel of width.
- `Checkbox` gains `readOnly`: it shows its state and blocks changes but stays in the Tab order, announced as read-only (`aria-readonly`). Use it for a value people must be able to reach but not change, such as a permission every owner has; `disabled` still removes the checkbox from the Tab order.
- `SegmentedControl` text items gain `'aria-label'`, a spoken name for a short visible label: "24h" is read as "Last 24 hours" and shows it as a tooltip. Only icon-only items had a name of their own before.
- `ScrollArea` `height="fill"` gives its content the viewport's height: a child with `height: 100%` reaches the bottom of the area, and taller content still scrolls. In a horizontal area the content is exactly the viewport's height, so a row of columns that each scroll on their own runs to the bottom without measuring the viewport in script.
- `Select`, `Combobox` and `Menu` popups stay inside a phone screen. Their own width limits replaced the shared cap of the screen width less 16 px, so a list with long options ran off a 390 px screen.
- Higher contrast (`data-ns-contrast="more"`) strengthens `--ns-color-fg-muted`, `--ns-color-fg-default` and the accent. `fg-muted` was 6.3:1 in light and 5.8:1 on hover in dark, as in the standard themes; it is now step 12 of stone, at least 13:1 in light and 10.7:1 in dark on every background. `fg-default` becomes black in light (21:1 on surface) and white in dark (16.7:1). `accent-solid` moves a step (8.5:1 light, 6.5:1 dark on surface) with its hover, and `accent-border` a step too. `pnpm check:tokens` checks 7:1 for `fg-muted` in both higher-contrast themes and fails when a text, accent or edge override is not stronger than the standard theme.
- `CodeBlock` without a title or language draws its floating copy button as an outline button on a solid surface. Long lines that scroll sideways under it no longer show through.
- `Sheet` gains `padding`: `none` lets a list or sectioned content touch the sheet's edges, so its dividers run from side to side, as `Card padding="none"` does. `md`, the default, keeps the inset body.
- On a touch screen (`pointer: coarse`) the text of `Input`, `Textarea`, `Select`, `Combobox` and the `ConfirmDialog` input, adornments included, is 16 px at every size, so iOS Safari no longer zooms the page when one is focused. Control heights do not change.
- `Dialog` and `ConfirmDialog` stay inside the screen. A long unbreakable string (an API key, a URL) in the description or the body wraps instead of pushing the dialog past a 390 px screen.
- A `Table` or `DataTable` placed directly in a `Card padding="none"` or a `Sheet padding="none"` drops its own border, radius and shadow, instead of drawing a second frame just inside the container's edge.
- Higher contrast also strengthens `--ns-color-bg-sunken` (the SegmentedControl track and inset wells: stone 3 in light and black in dark, 1.14:1 and 1.26:1 against the surface instead of 1.08 and 1.09, and further from the canvas too) and the `critical`, `success`, `warning` and `info` `-border` tokens (step 8 instead of 7, about 1.8 to 2.5:1 on their soft fill instead of 1.4 to 1.7). `pnpm check:tokens` fails if they fall back.

Upgrade: no breaking API change. New optional props: `Checkbox` `readOnly`, `SegmentedControl` item `aria-label`, `Sheet` `padding`. Recheck screens in higher contrast, where muted text, the accent and tone borders are stronger; at exactly 768 px `AppShell` now shows the sidebar, so a product inset keyed to the drawer should use `max-md` (`width < 768px`).

## 1.0.0-beta.0

A rebuild of the system as **Field** ([ADR 0005](docs/adr/0005-rebuild-as-field.md)). Every component, token and class name changed.

- New visual language: warm stone neutrals, a plum accent, soft shadows, Instrument Sans and Geist Mono. Light and dark themes with higher-contrast variants (`data-ns-contrast="more"`), comfortable and compact density.
- Tokens are W3C DTCG JSON in `tokens/`, with generated OKLCH scales, contrast pairs checked in four themes and a names lock. CSS variables are `--ns-*`.
- Components are built on Base UI and styled by plain CSS in cascade layers. The package ships one compiled `styles.css`; products need no Tailwind. `tailwind.css` is an optional theme for product code.
- 51 components, among them `DataTable`, `Sheet`, `ConfirmDialog`, `AppShell`, `CommandPalette`, `PageHeader`, `FormSection`, `FilterBar` and `useToast`.
- The closed API stays. Tone `brand` is now `accent`; sizes are `sm`, `md`, `lg`; spacing props take token scale keys (`1` = 4 px, `4` = 16 px).
- Docs are generated from each component's metadata, guidance, examples and TypeScript props. The website replaces Storybook. The package ships `llms/` for agents.
- New `@nanostackorg/design-system/eslint` plugin: no style props on components, no internal classes, no deep imports.
- `layers.css` fixes the cascade-layer order for products that also use Tailwind: import it before `tailwindcss`.
- Contrast `system` follows the operating system's increased-contrast setting; forced-colours mode keeps checked, selected and highlighted states visible with a system-colour fill or outline.
- Removed: the glass material, the four palettes and the theme picker, Storybook, the shadcn upstream tracking, the 0.4 token names.
- `ScrollArea`'s focus ring is drawn on a layer above its content, so a sticky heading or a full-bleed row at the viewport's edge no longer hides a side of it.
- A `Dialog`, `Sheet`, `ConfirmDialog` or `Popover` opened inside another overlay portals into that overlay instead of beside it. A child and parent modal opened in the same commit no longer hide each other from assistive technology (both portals were `aria-hidden` until the child closed).
- `Sheet` documents how a child fills its body: `height: 100%`, with a `ScrollArea height="fill"` inside. The body is not a flex container, so `flex: 1` does not fill it.
- `Card` and `ScrollArea` `height="fill"` no longer collapse to zero in a parent that sizes to its content, such as a panel with only a max height. There they are as tall as their content, and scroll once the parent reaches its max height; in a parent with a height they fill it and scroll as before.
- `Table`'s scroll frame contains absolutely positioned content in cells, such as visually hidden labels, so a wide table no longer widens the page on a phone.
- `Card` gains `height="fill"`: it fills its parent and gives the rest to its content, so a `ScrollArea height="fill"` scrolls inside it.
- A vertical `ScrollArea` keeps its container's width when a row is longer than it.
- `Input` gains `mono`, for slugs, URLs and tokens.
- Toasts are all announced politely. A critical toast no longer hides itself from assistive technology while its buttons stay focusable (axe `aria-hidden-focus`).
- `ScrollArea` gains `height="fill"`, which fills its parent and scrolls inside it, and `viewportRef`, which hands the scrolling element to a virtualizer or scroll listener.
- `FormSection` fills its parent instead of collapsing to zero width inside a parent that shrinks to fit. `check:css` now requires `inline-size` beside `container-type`.
- Website: code blocks take their syntax colours from Field tokens, so they stay readable in dark and higher-contrast themes, and live examples follow the page's theme before they hydrate.

Upgrade: follow [the 1.0 migration guide](docs/migration/1.0.md). Replace the Tailwind `@source` setup with `import '@nanostackorg/design-system/fonts.css'` and `import '@nanostackorg/design-system/styles.css'`, then migrate screen by screen.

## 0.4.2

- A level 1 `PageHeaderTitle` is `text-3xl` (1.875rem), one step above a level 1 `Heading`. A level 2 title does not change.
- `PageHeaderDescription` is the foreground at 75% instead of `--muted-foreground`. On the glass backdrop the muted grey passed contrast but read as a grey over a tinted wash.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.4.2`. No API change. Recheck page headers that sit beside fixed-height content, because the title is 6 px taller.

## 0.4.1

- An outline `Item` draws a surface under its edge: `--card`, or `--glass-surface-strong` under glass outside a card or data table frame, like an outline `Card` and an outline `Empty`. In light, `--border` is about 1.06:1 against `--ground`, so an outline item on the page showed as text with no edge. `Item` and `ItemLink` now carry `data-ns-material`.
- New contrast pair `border-strong on ground` (minimum 1.2:1). A divider drawn on the page ground uses `--border-strong`; see "Edges on the ground" in `docs/technical/theming.md`.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.4.1`. No API change. Replace bordered containers without a fill that sit on the page with `Card` or an outline `Item`, and draw dividers on the page with `border-border-strong`.

## 0.4.0

- Four colour themes: Tide (the default: cobalt in light, lime in dark), Lagoon (teal), Aurora (violet) and Ember (burnt orange), each with a high-contrast level. Their tokens are generated from a few inputs per palette on one OKLCH lightness ladder per mode (`src/blocks/theme/palettes.json`, `scripts/generate-themes.mjs`), so every palette has the same lightness steps. `pnpm lint` checks 40 contrast pairs in each palette, mode and contrast level. See `docs/technical/theming.md` and ADR 0004.
- Neutrals are tinted with the palette hue. Light text, borders and surfaces shift slightly in Tide too. Status colours, info and `--chart-1..5` stay the same in every palette.
- `ThemeProvider` also stores the palette and the contrast level (under `<storageKey>-palette` and `<storageKey>-contrast`) and writes `data-ns-palette` and `data-ns-contrast` on `<html>`. New props `defaultPalette` and `defaultContrast`. `useTheme()` returns `palette`, `setPalette`, `contrast` and `setContrast`.
- New blocks: `ThemePicker`, an icon button that opens mode, palette and contrast in a popover, and `ThemeSettings`, the same controls inline. Both take a `labels` object for translation.
- New tokens: `--ground` (the page ground under the backdrop; `--background` stays the lightest control surface), `--segment`, `--segment-thumb`, `--segment-edge`, `--segment-thumb-shadow` and `--control-edge-glass`. Utilities `bg-ground`, `bg-segment`, `bg-segment-thumb`, `inset-ring-segment-edge`, `shadow-segment-thumb`.
- The segmented control is a track and a thumb: `ToggleGroup variant="outline"` and `TabsList` draw a translucent track, and the pressed item or active tab is a solid raised thumb with its icon in `--primary`. The items no longer share a border.
- Soft fields (`Input`, `Select`, `NativeSelect`, `Combobox`, `InputGroup`, `Textarea`, the Questionnaire input) are `--background` with a `--control-edge` border, instead of a grey `--input` fill. A ghost `Input` or `Select` shows `--muted` on hover and `--background` while focused or open.
- The table header is a `--border-strong` line, without a grey band. A checked choice card (`FieldLabel` around a `Field`) is tinted with `--primary`.
- Dark `--chart-2-on-tint` is `hsl(217 91% 68%)` and dark `--destructive-on-tint` is `hsl(0 88% 77%)` and dark `--info-on-tint` is `hsl(217 91% 72%)`, because dark cards and muted panels are lighter. New contrast pairs check soft critical and soft brand buttons on a muted panel and an info badge on a selected row.
- The Storybook manager theme follows the Tide tokens.
- `scripts/measure-glass-contrast.mjs` measures every palette (`PALETTES=` limits them).

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.4.0`. No breaking API change. Render `ThemePicker` where the product offered `ThemeToggle`, or keep `ThemeToggle`. A product with a pre-paint theme script also reads `<storageKey>-palette` and `<storageKey>-contrast` and sets `data-ns-palette` and `data-ns-contrast` on `<html>`. Recheck product visuals built on `bg-background` as a page colour: use `bg-ground` for the page.

## 0.3.10

- Error toasts are polite again, like every other type. The 0.3.9 default of `priority: 'high'` made Base UI render each error toast as an `alertdialog` that is `aria-hidden` until it is focused while it stays in the tab order. Axe reports that as `aria-hidden-focus`, so any product that checks its toasts with axe failed. Base UI 1.9.0 behaves the same.
- New `ErrorAtRest` story: an error toast with no hover or focus on the stack, checked by axe.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.3.10`. No API change. Pass `priority: 'high'` only for a failure the user must hear at once, and check that screen with axe.

## 0.3.9

- Unfilled controls reach 3:1 against their surface (WCAG 1.4.11). New token `--control-edge` (light `hsl(218 12% 54%)`, dark `hsl(222 20% 46%)`, stronger inside glass; utilities `border-control-edge`, `bg-control-edge`) draws the edge of an unchecked Checkbox, RadioGroup item, Switch track and thumb, Questionnaire choice, InputOTP slot, Slider track and thumb, SearchButton and the Resizable grip. They were about 1.3:1. `--border` does not change, so dividers look the same.
- Keyboard focus is a solid 2 px outline in `--ring` on controls without a border of their own: Toggle, TextLink, Accordion trigger, MenubarTrigger, NavigationMenu trigger and link, Checkbox, RadioGroup, Switch, Slider thumb and SearchButton. `ring-ring/30` alone was 1.6:1 in light.
- Dark `--chart-3` is teal (`hsl(172 66% 45%)`). It equalled `--chart-1`, so chart series 1 and 3 looked the same in dark.
- Menubar popups get glass and motion. `MenubarContent` and `MenubarSubContent` overrode the shared popup slot; they now keep `data-slot="dropdown-menu-content"` and carry `data-menubar`.
- The current NavigationMenu link shows its state: the style keyed on `data-active="true"`, but Base UI writes `data-active`.
- Glass covers more surfaces: the NavigationMenu popup, NativeSelect, InputOTP slots, the Questionnaire input and an outline `Empty`. Submenus animate like menus. Stat cards and outline empty states get the solid fallbacks. A strip of the page backdrop fills the gap above the floating glass top bar, so scrolled content no longer shows there.
- Inactive TabsTrigger text uses `--muted-foreground` (5.66:1 light, was 4.49:1).
- `StatCardValue` wraps by word, so "Not configured" no longer breaks mid-word.
- A current `SidebarMenuButton` or `SidebarMenuSubButton` sets `aria-current="page"`. Cmd/Ctrl+B no longer toggles the sidebar while typing in a field or editable content.
- A nested `DesignSystemProvider` without `linkComponent` inherits the parent's instead of falling back to a plain anchor.
- Error toasts default to `priority: 'high'` and are announced assertively.
- New `DrawerBody`: the scrolling region between `DrawerHeader` and `DrawerFooter`. Long drawer content clipped before.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.3.9`. Wrap long drawer content in `DrawerBody` so it scrolls. A product that targeted `[data-slot="menubar-content"]` uses `[data-menubar]` instead. No other API change.

## 0.3.8

- The sidebar is liquid glass. Its pane is thinner (`--glass-surface` 34% white in light, was 58%; 50% night in dark, was 62%) with more blur and saturation, its own rim lit at the top-left corner and an inner edge that gives it thickness (`--glass-sidebar-blur`, `--glass-sidebar-saturate`, `--glass-sidebar-rim`, `--glass-sidebar-sheen`, `--glass-sidebar-thickness`). The light `--glass-backdrop` adds soft blue light behind the sidebar column only, so the glass has colour to carry; the data area stays neutral. The top bar, popups and data surfaces do not change.
- The current page in the sidebar is a lens: `--glass-item-active` is now a bright gradient and `--glass-item-active-shadow` adds a lit top edge, an inner rim and a primary glow. New `--glass-chip` and `--glass-chip-shadow` for a control resting on the sidebar glass, such as a scope switcher pill.
- Sidebar text keeps 4.5:1: muted text measures 4.83 in light (was 5.93) and 4.81 in dark (was 5.82); the top bar, popovers and data surfaces measure as in 0.3.7.
- The current sub-page shows on glass. A current `SidebarMenuSubButton` fell back to the solid `--sidebar-accent` fill, 97% white in light, so on the white glass it could hardly be told from its siblings. It now gets the raised glass pill of a top-level page, with its icon in `--primary`; sub-page labels and icons use the same tones as top-level ones.
- A parent marked current because one of its sub-pages is no longer competes with it: while the sub-menu shows, the parent has no pill and a full-strength label. Collapsed to icons, the sub-menu is hidden and the parent keeps the pill. Story: `Components/Sidebar/GlassSubMenu`.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.3.8`. No API change.

## 0.3.7

- The dark glass edge no longer reads as a white border. 0.3.5 raised the dark `--glass-rim` to 36% white at the sides and bottom (about 3.4:1 against the backdrop), which drew a bright outline around every card, stat card, data table frame, the sidebar and the top bar. The rim is now 34% white on top and 14% then 12% lower down: about 3.3:1 on top and 1.7:1 at the sides and bottom.
- The dark `--glass-surface-strong` is lighter (`hsl(222 30% 15% / 0.9)`, was `hsl(222 36% 12% / 0.88)`), so a data surface still stands off the backdrop by its fill and the bottom-left corner of an empty table stays visible. Dark data-surface text measures 6.25 or more (was 6.75).
- Light mode does not change.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.3.7`. No API change.

## 0.3.6

- The light glass backdrop is calmer. The four-glow mesh (blue, violet, cyan, pink) gave the frame a pastel, pink-cast look that competed with dense data. It is now one soft brand-blue wash from the top left, where the sidebar and the top bar sit, fading to a neutral ground under the data (`--glass-backdrop`). `--glass-grain` is neutral grey at about 4.5% (was blue at 7%). Four candidates were compared on Echopoint and Anchor: [research note](docs/research/light-glass-backdrops.md).
- Light text contrast stays at 4.5:1 or more everywhere: the sidebar rises from 5.14 to 5.93; cards and data tables measure 6.24 to 6.36 (were 6.29 to 6.42). `docs/technical/material.md` holds the results.
- Dark mode does not change.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.3.6`. No API change.

## 0.3.5

- Dark glass data surfaces show their whole outline. The dark `--glass-rim` faded to 7% and then 3% white, so the sides and bottom of every card, stat card and data table frame measured about 1.1:1 against the backdrop and vanished: the bottom-left corner of an empty table could not be seen. Its lower stops are now 38% and 36% white (top 50%), about 3.3 to 3.6:1 on every side, still brighter on top. The sidebar and top bar share the token and get the same visible edge.
- The dark `--glass-surface-strong` is a little lighter (`hsl(222 36% 12% / 0.88)`, was `hsl(222 40% 10% / 0.86)`), so a card stands off the backdrop. Dark data-surface text measures 6.75 or more (was about 7.1).
- `scripts/measure-glass-edge.mjs` measures the rim against the backdrop and the surface; `docs/technical/material.md` holds the results.
- Light mode does not change.
- The collapsed sidebar shows the whole brand tile. In the 60 px rail a large `SidebarMenuButton` kept 8 px of padding (the base `p-2!` beat the large size's `p-0!`), so the 32 px `AppShellBrand` tile was pushed right, its right edge cut off and its corners clipped by the button's radius: the logo read as a squashed oval in both apps. A large button in the rail now has no padding and does not clip its content; the same fix applies to an avatar in a large footer button. New stories: `CollapsedGlassBrand`, `CollapsedGlassProductMark` (light and dark) and `CollapsedSolidBrand`.
- A product can tint the glass brand tile with its own colour: set `--app-shell-brand-tile` (a colour or gradient) and `--app-shell-brand-tile-foreground` (the mark colour) per theme in its stylesheet. The tile keeps its shape, sheen and shadow; unset, it stays the Nanostack gradient with a white mark. Keep the mark at 3:1 or more against the tile. Stories: `ProductTint`, `ProductTintDark`, `ProductTintCollapsed`.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.3.5`. No API change. To tint the brand tile:

```css
:root { --app-shell-brand-tile: #1f5bbd; --app-shell-brand-tile-foreground: #ffffff; }
.dark { --app-shell-brand-tile: #a0e33b; --app-shell-brand-tile-foreground: #090e1a; }
```

## 0.3.4

- Includes every 0.3.3 change below: 0.3.3 was tagged but never published to npm (its release check hit a Combobox story race, now fixed), and 0.3.2 was never released either.
- `AppShellBrand` takes an optional `mark`: the product's own mark as a bare SVG drawn in `currentColor`, with no tile of its own. The slot sizes it to 32 px and colours it like the Nanostack mark: sidebar foreground on solid, white on the app-icon tile under glass. Without `mark` the slot shows the Nanostack mark. ADR 0003 records the decision.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.3.4` (also applies the 0.3.3 upgrade notes). No caller changes. To show a product mark: `<AppShellBrand name="Anchor" href="/" mark={<AnchorLogo />} />`. Pass the bare mark, not an icon tile: under glass the slot draws the tile.

## 0.3.3

Not published; ships in 0.3.4.

- Glass looks deeper and more coherent. The backdrop is a richer mesh of four glows with a faint grain (`--glass-grain`), so the translucent sidebar takes its colour instead of reading as white.
- The sidebar, top bar, cards, stat cards and data table frames lose their border. Their edge is a 1 px rim (`--glass-rim`) that is bright on top and fades below, the only line on the surface. Shadows are stacked and tinted (`--glass-shadow`, new `--glass-shadow-raised` for data surfaces).
- Glass cards, stat cards and data table frames share `--radius-3xl`.
- Sidebar navigation on glass: the current page is a raised pill with its icon in `--primary` (`--glass-item-hover`, `--glass-item-active`, `--glass-item-active-shadow`); labels use the sidebar foreground at 82%.
- The `AppShellBrand` mark sits on a gradient app-icon tile under glass, so the solid logo no longer clashes with the line icons of the navigation.
- `prefers-contrast: more` draws the rim as one solid `--border-strong` line.
- Six additive tokens: `--glass-rim`, `--glass-shadow-raised`, `--glass-grain`, `--glass-item-hover`, `--glass-item-active`, `--glass-item-active-shadow`. `--glass-shadow` and `--glass-backdrop` change value. Contrast stays at or above 4.5:1 (`docs/technical/material.md`).

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.3.3`. No API change. A product that draws its own sidebar link matches the current-page pill with the `--glass-item-*` tokens; a product panel built by hand moves to `Card` or `DataTableFrame` to get the rim and radius.

## 0.3.1

- Glass surfaces draw one edge. The sidebar, top bar, popups, dialogs, sheets, toasts, cards, stat cards and data tables showed a doubled, offset line at their rounded corners: a white border over the translucent fill plus an inset shade (chrome), an inset ring (popups) or an outer ring beside the card border (data surfaces). Each now has only its 1 px border in `--glass-edge`, a top highlight and its shadow.
- Light `--glass-edge` is `--border-strong` at 75% instead of white at 75%, so the edge shows on the near-white backdrop.
- `DataTableFrame` (`blocks/data-table-frame`): the bordered surface `DataTable` draws its table in, exported for products that run their own table engine. Under glass a product-built bordered wrapper stayed solid and the `Table` inside it drew a second rounded surface whose corners crossed the wrapper's separator lines; inside `DataTableFrame` the frame is the one surface. `as="fieldset"` with `disabled` turns off every control inside.
- `--glass-shade` is removed; nothing reads it any more.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.3.1`. Remove any product use of `--glass-shade`. Replace a hand-built bordered wrapper around a `Table` with `DataTableFrame` (`as="fieldset" disabled={...}` where the wrapper was a fieldset).

## 0.3.0

- Glass material: `DesignSystemProvider material="glass"` makes the chrome translucent over a brand-hued backdrop that `AppShell` paints. The sidebar floats with a gap. The `AppShellHeader` top bar floats and the content scrolls under it. Popover, dropdown and context menus, select, combobox, hover card, command, dialog, alert dialog, sheet, drawer and toasts are glass. Cards, stat cards, data tables, tables outside a card and the soft fields are near-opaque. `solid` stays the default. Without `backdrop-filter`, or with reduced transparency, surfaces are solid. ADR 0002 and `docs/technical/material.md` record the decision and the measured contrast.
- Eleven additive tokens, in light and dark: `--glass-surface`, `--glass-surface-strong`, `--glass-surface-overlay`, `--glass-blur`, `--glass-saturate`, `--glass-edge`, `--glass-highlight`, `--glass-shade`, `--glass-shadow`, `--glass-sheen`, `--glass-backdrop`. No token is renamed.
- `NanostackMark`: the Nanostack mark as a block (`blocks/nanostack-mark`), sizes `sm`, `md`, `lg`, drawn in `currentColor`. The drawing is a placeholder until the final mark is ready.
- `AppShellBrand` shows the Nanostack mark next to the product `name`. Its `icon` and `logo` props are removed: every product shares one brand slot.
- `AppShellContent`: a page region that scrolls inside the frame, with the skip-link target at its start. `AppShellHeader sidebarTrigger="mobile"` hides the trigger from the md breakpoint, for a sidebar with its own rail.
- `Sidebar` and `AppShellSidebar` without `material` follow the provider material. `useMaterial()` and the `Material` type are exported from `provider`.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.3.0`. Remove `icon` and `logo` from `AppShellBrand`: `<AppShellBrand name="Anchor" description="Organization-as-a-Service" href="/" />`. To adopt glass, pass `material="glass"` to the root `DesignSystemProvider` and remove `material="frosted"` from `AppShellSidebar`. Replace a product top bar and scrolling content wrapper with `AppShellHeader` and `AppShellContent`.

## 0.2.7

- `ScrollArea` draws its keyboard focus ring inside the area, on a layer that does not scroll. A pane that clips (`overflow-hidden` or `overflow-clip`) no longer cuts the ring. Opaque rows, a sticky header, or a header that floats over the area no longer cover it: the layer is raised to `z-50` while the ring shows. The ring follows the corner radius of the parent of the area.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.2.7`. No caller changes. Remove padding or other workarounds that made room for the old ring, and tests that exempt it.

## 0.2.6

- Apply shared motion budgets: 120 ms control feedback, 180 ms popups/disclosures/toasts, 240 ms dialogs/sheets/drawers, and a 350 ms page-transition token for product navigation.
- Make keyboard actions immediate, including modified shortcuts and portal content. Keep command palettes, response tabs, live progress and sidebar layout immediate.
- Respect device reduced motion with opacity-only transitions; remove travel, scale and size interpolation. Stop decorative spinners/pulses while preserving the loading state.
- Add `DesignSystemProvider motion="auto" | "reduced" | "none"`. Nested providers inherit omitted preferences and carry their policy through portals. Use `none` for controls encountered 100+ times a day.
- Replace popup entrance keyframes and broad transitions with interruptible, explicit transitions. Keep Base UI drawer swipes and snap points.
- Add Foundations/Motion examples, interaction tests, hostile-data coverage and a responsive built-Storybook test matrix.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.2.6`. Existing components adopt the policy automatically. Keep the existing `DesignSystemProvider`; use a nested `motion="none"` provider for high-frequency editor controls or `motion="reduced"` for a gentler surface. No component CSS overrides or caller migrations are required.

## 0.2.5

- `CommandDialog size="lg"`: a 736 px palette pinned near the top of the screen, for search that lists records with a title and a detail line (Echopoint's global search). `size="md"` stays the default, 448 px wide a third of the way down.
- Command palettes open and close without a fade or a zoom, and so does their backdrop. They are opened from the keyboard many times a day.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.2.5`. Pass `size="lg"` to `CommandDialog` for a wide search palette. Existing palettes need no change; they now appear instantly.

## 0.2.4

- `SelectContent` sends `aria-label` and `aria-labelledby` to the opened listbox. Its presentation wrapper no longer receives an inaccessible label.
- `SidebarMenuButton disabled` keeps the native disabled button, its muted appearance, and its exclusion from keyboard navigation when a tooltip is provided. Tooltips do not open for disabled buttons or an expanded sidebar.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.2.4`. Name opened select lists with `SelectContent aria-label` or `aria-labelledby`. Existing disabled sidebar buttons need no caller changes.

## 0.2.3

- New `CopyButton` and `CopyIconButton` blocks share clipboard outcome feedback across Anchor and Echopoint. They expose the existing Button appearance props, preserve keyboard focus, announce copied/failed outcomes, block duplicate writes while pending, and clean up feedback when unmounted.

- Light theme muted text and success/warning text on tints retain contrast on selected table rows and muted editor surfaces, with a light/dark regression story.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.2.3`. Replace local copy controls with `CopyButton` or `CopyIconButton` from `@nanostackorg/design-system/blocks/copy-button`, passing `value`, `label` and optional outcome callbacks. Clipboard denial or an unavailable clipboard reports failure; it never reports a successful copy.

## 0.2.2

- SearchButton: `size="lg"` (40 px), so the search lines up with 40 px top bar controls such as `IconButton size="lg"`.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.2.2`. Nothing else changes.

## 0.2.1

- Sheet: `size="lg"` (512 px) for a version history and `size="xl"` (65% of the screen, from 832 px to 1344 px) for a run report, on left and right sheets.
- Label and FieldLabel: `size` (`sm`, `md`) and `tone` (`default`, `muted`). `size="sm"` is 12 px text for dense tool forms. An invalid field still colours a muted `FieldLabel`.
- CardTitle: `size` (`sm`, `md`, `lg`). `lg` is 20 px text with a 20 px icon.
- IconButton: a `ghost neutral` icon button now shows a muted icon that turns to the text colour on hover, focus and while its menu is open. New `pressed` prop sets `aria-pressed` and the selected look (`bg-accent`). Upgrade: replace a `Toggle` used as a rail icon button with `IconButton pressed`.
- Skeleton: `height="fill"` has no minimum height any more, so it fits a 28 px row or a fixed-height box. Upgrade: a `fill` skeleton needs a container with a height.
- ScrollArea: the usage docs show how to put a floating header over the area with one measured CSS variable, with a story that tests it.
- New `SearchButton` (`@nanostackorg/design-system/components/search-button`): a button that looks like a search field, with a `label`, an optional `shortcut` shown with `Kbd` and set in `aria-keyshortcuts`, `size` (`sm`, `md`) and `width` (`auto`, `fill`).
- New `Autocomplete` (`@nanostackorg/design-system/components/autocomplete`): a text field that suggests values while the typed text stays free, built on the Base UI Autocomplete. Parts: `Autocomplete`, `AutocompleteInput` (`size` `sm` | `md`, `font` `sans` | `mono`, `width` `auto` | `fill`, `icon`), `AutocompleteContent`, `AutocompleteList`, `AutocompleteItem`, `AutocompleteEmpty`, `AutocompleteGroup`, `AutocompleteGroupLabel`, `AutocompleteCollection`. It shares the Combobox field, list and item look. Upgrade: replace a `Combobox` that copies the typed text into its value, or a `Command` with a positioned `CommandList`, with `Autocomplete value={text} onValueChange={setText}`.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.2.1`. Nothing is removed. A `Skeleton height="fill"` now needs a parent with a height, and a `ghost neutral` `IconButton` now shows a muted icon.

## 0.2.0

Breaking: the design system owns its shadcn code, and every component has a closed, typed API. See `docs/adr/0001-own-shadcn-with-a-closed-api.md` and the "Guides/Using the system" page.

- No component accepts `className` or `style`. `Box` is the only open part, for product component files. `pnpm test:package` checks every export.
- One vocabulary for the look: `variant` (`solid`, `soft`, `outline`, `ghost`), `tone` (`neutral`, `brand`, `critical`, `success`, `warning`, `info`), `size` (`xs`, `sm`, `md`, `lg`, and `xl` on Dialog), `width` (`auto`, `fill`). Each component story explains when to use each value.
- New layout blocks own spacing: `Box`, `Stack`, `Inline`, `Columns` with `Column`, `Spread` (`@nanostackorg/design-system/layout/<name>`).
- New `Text`, `Heading`, `TextLink`, `IconButton`, `ButtonLink`, `DropdownMenuLinkItem`, `ItemLink`, `TableEmpty`, and `DesignSystemProvider` (router link and tooltip context, `@nanostackorg/design-system/provider`).
- Components now carry what products used to add with classes: Input and Textarea `font="mono"`, Select and Input sizes aligned with Button heights, Dialog and Sheet sizes with a scrolling body, DropdownMenuContent `width`, ScrollArea `maxHeight` and `overscroll`, Table cell `align` and `numeric`, a Collapsible height animation, a frosted Sidebar `material`, AppShell sidebar widths and a skip link, DataTable server pagination and a controlled search.
- Removed from the public API: every `*Variants` cva function, the Overlay and Portal parts, `ScrollBar`, `ChartStyle`, the Toast parts other than `Toaster` and `toast`, and `render` on parts that are not triggers.
- Accessibility: critical text on a tint uses `--destructive-on-tint`; a disabled field label stays readable; Accordion, Breadcrumb and MenubarTrigger show keyboard focus; a scrolling dialog body is keyboard reachable.
- New `--destructive-foreground` token.
- The shadcn CLI output is kept in `upstream/` as a merge base. `pnpm shadcn:update` merges an upstream change three ways into the owned file, and `pnpm shadcn:update --add <name>` starts a new component.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.2.0`, wrap the app in `<DesignSystemProvider linkComponent={RouterLink}>`, then follow `docs/migration/0.2.0.md`, which lists every 0.1.0 prop and class with its 0.2.0 replacement.

## 0.1.0

Breaking: a new library built on shadcn/ui. Nothing from 0.0.x keeps its API.

- Every shadcn/ui component (style `base-luma`, Base UI primitives, Phosphor icons) comes from the shadcn CLI into a private `src/components/ui/` folder. The package exports only typed wrappers, one per component, under `@nanostackorg/design-system/components/<name>` and the root barrel. `components/ui/*` is not exported.
- Wrappers keep the shadcn API and the `className` prop for layout. `Badge` and `Alert` add the `success`, `warning` and `info` variants. `SelectContent` and `DropdownMenuContent` fit long labels instead of the trigger width.
- Destructive text on a tint uses `--destructive-on-tint`: the `destructive` variant of `Button`, `Badge` and `AlertDialogAction`, and destructive `DropdownMenuItem`, `ContextMenuItem` and `MenubarItem`. The shadcn `text-destructive` measured 4.38:1 on a muted surface, under the 4.5:1 WCAG AA minimum.
- Blocks built only from the wrappers: `AppShell`, `PageHeader`, `EmptyState`, `DataTable`, `StatCard`, `ConfirmDialog`, `ThemeProvider` and `ThemeToggle`, under `@nanostackorg/design-system/blocks/<name>`.
- Theme: the shadcn token names (`--background`, `--primary`, `--sidebar-*`, `--chart-1..5`, `--radius`) with Echopoint's light blue and dark lime-on-navy values, plus `--success`, `--warning`, `--info`, their `-foreground` and `-on-tint` text, `--border-strong`, `--surface-subtle` and `--surface-elevated`. Dark `--destructive` is lighter (`hsl(0 84% 70%)`) so error text passes WCAG AA. Dark mode is the `.dark` class. Fonts are the `--font-sans`, `--font-heading` and `--font-mono` tokens.
- `DataTable` uses TanStack Table v9 and exports its own `ColumnDef` type.
- Tailwind CSS v4 is a peer dependency. The consumer generates the utilities from the package output.
- Removed: `Theme`, `brand`, density, the `ns-` classes and `--ns-*` tokens, the closed `safeProps` contract, the Clerk adapter, the code editor, and the shadcn registry output.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.1.0 tailwindcss @tailwindcss/vite @fontsource-variable/plus-jakarta-sans @fontsource-variable/outfit @fontsource-variable/geist-mono`. In the main CSS file, write `@import "tailwindcss"; @import "@nanostackorg/design-system/styles.css"; @source "../node_modules/@nanostackorg/design-system/dist";` and import the three fonts in the entry point. Replace `<Theme>` with `<ThemeProvider>`, and replace each 0.0.x component with the wrapper of the same shadcn name, for example `<Button variant="secondary">` from `@nanostackorg/design-system/components/button`.

## 0.0.6

- Let the desktop sidebar collapse to an icon rail. `AppShell collapsibleSidebar` adds a rail on the sidebar edge and the Ctrl/⌘ B shortcut, `AppShellSidebarToggle` gives the top bar a button, and `useAppShellSidebar()` reports the state. The application can keep the choice with `defaultSidebarCollapsed`, or with `sidebarCollapsed` and `onSidebarCollapsedChange`. A collapsed nav link shows only its icon and keeps its accessible name.
- Give `brand="echopoint"` its original neutral palette: the blue-grey light theme and the navy dark theme it had before the migration, with the same text contrast checks.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.0.6`. Opt in with `<AppShell collapsibleSidebar defaultSidebarCollapsed={saved} onSidebarCollapsedChange={save}>` and place `<AppShellSidebarToggle />` in `AppShellHeader`. Give each `AppShellNavLink` an `icon`, which is all a collapsed rail shows.

## 0.0.5

- Add `Input icon`: a glyph at the start of the field, for search fields. The `DataTable` search shows a magnifier.
- Draw `Select` with the library's own chevron instead of the operating system control. The new default width `auto` fills a `Field` and fits its options elsewhere, such as in a toolbar.
- Add `ReportHeader sticky`. `sticky={false}` lets the heading scroll with the report on short screens.
- Apply button hover colors only on devices that hover, so a tapped button does not keep its hover color.
- Show a disclosure trigger at label size (13 px, medium) instead of the surrounding text size.
- Give an `EmptyState` action a width of up to 24rem, so a `DefinitionList` in it no longer collapses to one letter per line.
- Keep values at their own width in the phone `DataTable` cards instead of stretching them.
- Show focus rings on `Select` like on the other controls.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.0.5`. A `Select` outside a `Field` that must fill its row now needs `width="fill"`: `<Select width="fill" options={options} />`. Replace a search icon stacked over an `Input` with `<Input icon={MagnifyingGlassIcon} aria-label="Search" />`.

## 0.0.4

- Add the font tokens `--ns-font-sans`, `--ns-font-heading` and `--ns-font-mono`. Headings, page, section, card, empty-state and dialog titles use the heading font, and code, keyboard keys and the editors use the mono font.
- `brand="echopoint"` uses Plus Jakarta Sans for text, Outfit for headings and Geist Mono for code, as Echopoint did before its migration. The default and `anchor` brands keep the system fonts.
- The Clerk adapter uses the theme's text font.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.0.4`. An application with `brand="echopoint"` loads the font files itself, for example `pnpm add @fontsource-variable/plus-jakarta-sans @fontsource-variable/outfit @fontsource-variable/geist-mono` and `import '@fontsource-variable/plus-jakarta-sans'` (and the other two) in its entry point. Without them, the text falls back to the system fonts.

## 0.0.3

- Add `AppShellHeaderTitle` and `AppShellHeaderActions`. The title shortens with an ellipsis and the actions stay on one line, so a phone top bar no longer wraps its account control onto a second line. Keyboard hints inside the actions hide on a phone.
- Show each `DataTable` row as a card of label and value lines when the table is narrower than 560 px. Long values wrap inside their line instead of widening the table. Sortable headers stay available as a sort bar, and the paging controls stay on one line.
- Keep a `Checkbox` box at 20 px on touch screens. Only its tap area grows to 44 px.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.0.3`. Compose the top bar with the new parts instead of one wrapping `Cluster`: `<AppShellHeader><AppShellHeaderTitle>Home</AppShellHeaderTitle><AppShellHeaderActions>…</AppShellHeaderActions></AppShellHeader>`. In a `DataTable`, a column whose `header` is not a string shows its `id` as the phone label: give action columns `header: ''`.

## 0.0.2

- Make `SignInPanel` and `AccountControl` readable in dark mode: text on the accent button uses `--ns-on-accent`, control borders use `--ns-control-border`, and the GitHub, Apple, X and Vercel icons invert on a dark theme.
- Document that `SignInPanel routing="path"` needs every address under its `path` routed to the panel.

Upgrade: `pnpm add --save-exact @nanostackorg/design-system@0.0.2`. With `routing="path"`, also route every address under the panel's path to the screen that renders it. With TanStack Router, add `createRoute({ path: "/sign-in/$", component: AuthScreen })` beside the `/sign-in` route. Without it, the password step at `/sign-in/factor-one` shows the application's not-found page.

## 0.0.1

Numbering restarts at 0.0.1 for the first release with the common-only scope. It supersedes the 0.2.0 betas: 0.2.0-beta.4 and 0.2.0-beta.5 were never published, and the inspector sidebar, `DockSheet`, `GraphCanvasHandle.revealNode` and `BarStrip` selection that beta.4 added left the library with those parts.

- Publish the component catalog, the guidelines and this changelog at https://nanostack-dev.github.io/nanostack-design-system/.
- Publish stable versions under npm's `latest` tag and GitHub releases; betas keep the `beta` tag and GitHub prereleases.
- Require `@phosphor-icons/react` (^2.1.10) as a peer dependency. `Icon` glyphs and the library's own icons share the application's single copy.
- Resolve every export through a `default` condition and export `package.json`, so CommonJS-aware resolvers and test runners find the package.
- Ship JavaScript source maps with inline sources. Declaration maps are removed because their sources were never shipped.
- `pnpm check` verifies the committed shadcn registry instead of regenerating it.
- Show the backdrop of a `Dialog`, `ConfirmationDialog` or `ResponsivePanel` inside `AppShell`. The navigation drawer no longer wraps the shell, so a `DialogTrigger` outside a `Dialog` no longer opens navigation.
- Connect `Select` to its surrounding `Field` for its label, description, error, invalid and disabled state.
- Let the `hidden` attribute hide library elements, wrap static `ActivityItem` rows on narrow screens, and paint `--ns-canvas` behind a scoped `Theme`.
- Give `brand="echopoint"` its own accent tokens: Echopoint blue in light mode and Echopoint lime in dark mode.
- Add `openNavigationLabel` and `closeNavigationLabel` to `AppShell`, and `closeLabel` to `DialogPopup` and `ConfirmationDialog`.
- Paint menus, tooltips, popovers and autocomplete lists above dialogs, the navigation drawer and mobile panels through the `--ns-layer-*` scale.
- Add `ConfirmationDialog pending`: the action is busy, shows a spinner and ignores repeated activation.
- Key `DataTable` row selection by row id. Add controlled `selectedRowIds` and `onSelectedRowIdsChange`, and `getRowLabel` for per-row checkbox names.
- Stop `VirtualList` from re-requesting a failed page. Add `loadMoreFailed`, `loadMoreFailedMessage` and `retryLabel` for a retry affordance.
- Render `CommandSeparator` as a presentational divider. A listbox may own only options and groups, so the previous `separator` role failed accessibility checks. It still hides during a search unless `alwaysRender` is set.
- Let a consumer `id` and label name `CommandInput` and `TagAutocomplete`. Tag inputs ignore Enter during IME composition, keep a rejected draft, return focus to the input after a removal, and close their list on the first Escape without closing a parent dialog.
- Keep external editor `value` updates out of undo history and keep the cursor in place. Add `documentKey` to give each document its own history.
- Keep editor configuration stable across parent re-renders.
- Require `label` or `aria-labelledby` on every editor. A `<label for>` that targets the editor `id` focuses it.
- Return focus to the `EditableText` button after Enter commits or Escape cancels.
- **Breaking:** narrow the library to UI that any Nanostack product can use unchanged. Remove these Echopoint-specific parts, their styles and their subpaths:
  - graph canvas and flow nodes: `GraphCanvas`, `GraphCanvasHandle`, `GraphViewportControls`, `useGraphNodes`, `useGraphEdges`, `useGraphViewport`, `applyGraphNodeChanges`, `applyGraphEdgeChanges`, `addGraphEdge`, `graphAnchorSideFromHandle`, `isGraphAnchorSide`, the graph data, change and presentation types, `GraphNodeFrame`, `GraphNodeHeader`, `GraphNodeBody`, `GraphNodeFooter`, every `Node*` presentation part, and the `Dock` parts;
  - fleet: `WorkerAvatar`, `CapacityMeter` and the `ResourceTile` parts;
  - `HttpMethodBadge`;
  - variable editing: `VariableAwareInput`, `VariableText`, `getVariableMatches`, `getCompletionMatch`, the `Variable` and `VariableTemplate` types, `KeyValueRow`, `KeyValueDraftRow`, and the `CodeEditor` props `variables`, `variablesEnabled`, `variablePattern`, `variableTemplates` and `variableResolver` with the single-line `input` variant;
  - workbench panes: `Workspace`, `WorkspaceRail`, `WorkspaceMain`, the `Pane` parts, `WorkspaceSplit`, `useWorkspaceLayout`, `DocumentTabs`, `DocumentTab`, the `Tree` parts, `SourcePane` and `tokenizeSourceLine`;
  - run history visuals: `BarStrip`, `TimelineRange`, `ConversationLog`, `MessageRow` and `MessageBubble`.
- `CodeEditor` and `CodeViewer` stay as a plain multi-line JSON, XML, HTML and text editor and viewer. `PreviewFrame` moves to the `blocks/preview-frame` subpath. The package no longer depends on `@xyflow/react` or `react-resizable-panels`.

Upgrade: install the exact version and the Phosphor peer with `pnpm add --save-exact @nanostackorg/design-system@0.0.1` and `pnpm add @phosphor-icons/react@^2.1.10`. 0.0.1 sorts below the 0.2.0 betas, so a range such as `^0.2.0-beta.3` never resolves to it: pin it exactly. Glyph imports do not change: `<Icon glyph={GearIcon} label="Settings" />`. The Clerk adapter needs React 19.2.3 or later because of Clerk's own peer range.

Upgrade: a `DialogTrigger` or `DialogClose` inside `AppShell` must belong to its own `Dialog`, for example `<Dialog><DialogTrigger>Edit</DialogTrigger><DialogPopup>…</DialogPopup></Dialog>`. Inside a `Field`, the Field's `name` wins over the `Select`'s `name`, and manual `id`, `htmlFor` and `aria-describedby` wiring can be removed: `<Field name="environment"><FieldLabel>Environment</FieldLabel><Select options={options} /></Field>`.

Upgrade: `DataTable` row selection requires `getRowId`, and `isRowSelected` cannot be combined with `enableRowSelection`: replace `<DataTable enableRowSelection isRowSelected={(row) => row.id === openId} … />` with `<DataTable enableRowSelection getRowId={(row) => row.id} selectedRowIds={ids} onSelectedRowIdsChange={setIds} … />`. Row checkboxes are named "Select <row label>" instead of "Select row", so tests that query "Select row" must change.

Upgrade: name every editor: replace `<CodeEditor id="payload" aria-label="Payload" />` with `<CodeEditor id="payload" label="Payload" />`, or point `aria-labelledby` at a visible label. Pass `documentKey={activeDocument.id}` when one editor shows several documents.

Upgrade: Echopoint now owns the removed parts under its own source tree, built from `--ns-*` tokens and library primitives; other applications did not use them. The scope rule in AGENTS.md decides what the library holds. Import `PreviewFrame` from the root or its new subpath: replace `import { PreviewFrame } from '@nanostackorg/design-system/blocks/workspace'` with `import { PreviewFrame } from '@nanostackorg/design-system/blocks/preview-frame'`. A plain editor drops the variable props: replace `<CodeEditor label="Body" language="json" variables={variables} />` with `<CodeEditor label="Body" language="json" />`, and keep a single-line template input such as a URL bar in the application.

## 0.2.0-beta.3

- Release under the MIT license on public npm and GitHub with exact beta installs, public package metadata and a release workflow using npm trusted publishing.
- Keep all component implementations, stylesheet rules, exports and the closed variation contract unchanged from beta.2.

Upgrade: replace the vendored beta.2 dependency with `@nanostackorg/design-system@0.2.0-beta.3`, commit the regenerated lockfile and remove the unused archive. Existing applications can preserve their `@nanostack/design-system` imports using the npm alias documented in the README. Assemblies remain unchanged.

## 0.2.0-beta.2

- Add neutral graph presentation-store subscriptions and finite family/run-phase variants. Streamed changes update affected elements without rebuilding graph arrays; historical arrivals and reduced motion avoid replaying animations.
- Add compact node presentation parts and numeric timeline ranges for live activity and stored outcomes.
- Add capacity segments and selectable resource tiles. WorkerAvatar gains a liquid Pebble variant with observed heartbeat freshness and activity signals; its robot variant remains available.
- Preserve current Echopoint webhook-wait, choreographed execution and fleet behavior while keeping visual ownership in this library.

Upgrade: replace the beta package and keep existing imports. Use `WorkerAvatar variant="pebble"` for capacity-sensitive resources, compose `ResourceTile` parts around product data, and pass a neutral store through GraphCanvas's `presentation` prop when visual state updates independently of the document. Existing robot avatars and static graph models remain supported.

## 0.2.0-beta.1

- Extend the closed contract to native aliases, provider appearance bags, owned state attributes, typed spreads and untyped runtime callers. Text now uses the finite `display` option; element replacement is unsupported.
- Add named parts for forms, menus, collection rows, tables, inspectors, application shells, responsive panels, dialogs, navigation, notifications and identity widgets.
- Add library-owned code editors, source diffs, resizable workspaces, trees, graph geometry, connection controls, virtualized lists, duration charts and conversation logs. Applications retain domain data and callbacks.
- Publish an interactive catalog at `?catalog`, component recipes, contribution guidance and an Anchor adoption path. Preserve Anchor's light-only preset.
- Migrate Echopoint's full frontend and stories to library assemblies, with an enforced zero-override boundary. Remove local primitives, stylesheets and visual-engine dependencies.
- Expand keyboard, focus, async clipboard, controlled state, scroll anchoring, graph pointer, responsive, accessibility, type and packaged-consumer coverage.

Upgrade: replace `Text as="span"` with `display="inline"` and remove `as="p"`, which is the default. Replace `data-size`, `data-tone`, `data-disabled` and other state attributes, and `color` passed from JavaScript or spread objects, with the typed prop they imitated. Replace `sx`, `slots` and `component` with layout parts such as Cluster, or with named parts. Components now remove these keys at runtime, so an unconverted use has no visual effect.

```tsx
// 0.1.0-beta.1
<Text as="span" data-tone="muted">Draft</Text>
<Button data-size="sm" data-disabled="" {...{ sx: { ml: 2 } }}>Save</Button>

// 0.2.0-beta.1
<Cluster gap="sm">
  <Text display="inline" tone="muted">Draft</Text>
  <Button size="sm" disabled>Save</Button>
</Cluster>
```

## 0.1.0-beta.1

- Introduce a closed styling contract, scoped light/dark and brand presets, and comfortable/compact density.
- Add accessible Base UI controls, layout primitives and composable application blocks.
- Include a live playground, source research, automated behavior/type/browser/contrast/package checks, and a generated shadcn source registry.
- Prove the package in Echopoint's authenticated `/dashboard-beta` route; Anchor migration remains incremental and light-only.

Beta API changes require a new entry and a consumer upgrade example. No stable compatibility promise is made before 1.0.
