# Motion

The design system owns component motion; products own navigation transitions and animations that explain product meaning. Components animate `transform` and `opacity` with CSS transitions on Base UI's `data-starting-style` and `data-ending-style`, so an interrupted animation retargets from where it is.

## Tokens

| Token                                                                       | Value                             | Use                                          |
| --------------------------------------------------------------------------- | --------------------------------- | -------------------------------------------- |
| `--ns-duration-instant`                                                     | 0 ms                              | Changes driven by the keyboard               |
| `--ns-duration-fast`                                                        | 120 ms                            | Hover, press, small popovers, tooltips       |
| `--ns-duration-base`                                                        | 180 ms                            | Menus, selects, tabs indicator, sidebar fold |
| `--ns-duration-slow`                                                        | 260 ms                            | Dialogs, sheets, the backdrop                |
| `--ns-duration-slower`                                                      | 400 ms                            | Toasts entering and stacking                 |
| `--ns-duration-spin`, `--ns-duration-spin-reduced`, `--ns-duration-shimmer` | 700, 1600, 1600 ms                | Loops: spinner, skeleton                     |
| `--ns-easing-out`                                                           | `cubic-bezier(0.23, 1, 0.32, 1)`  | Entering and responding; the default         |
| `--ns-easing-in-out`                                                        | `cubic-bezier(0.77, 0, 0.175, 1)` | Moving something already on screen           |
| `--ns-easing-drawer`                                                        | `cubic-bezier(0.32, 0.72, 0, 1)`  | Sheets and the mobile navigation drawer      |

## Rules

- Popovers, menus and tooltips scale from `var(--transform-origin)` (from 0.96, never from 0) and fade.
- Dialogs scale from the centre; sheets and drawers slide from their edge.
- Buttons press to `scale(0.98)`.
- Hover effects are wrapped in `@media (hover: hover)`.
- Nothing animates layout properties, except the accordion panel height, which Base UI measures.

## Reduced motion

`base.css` sets every `--ns-duration-*` used for transitions to 0 ms under `prefers-reduced-motion: reduce`, once, so components need no media query of their own. Loops keep running slower (`--ns-duration-spin-reduced`) so loading stays visible.
