import type { ComponentPropsWithRef, ElementType, FocusEventHandler, Ref } from 'react';

/** Visual weight. A component offers only the variants it needs. */
export type Variant = 'solid' | 'soft' | 'outline' | 'ghost';

/** Meaning carried by colour. */
export type Tone = 'neutral' | 'accent' | 'critical' | 'success' | 'warning' | 'info';

/** Status tones only, for components that never take the accent. */
export type StatusTone = Exclude<Tone, 'accent'>;

export type Size = 'sm' | 'md' | 'lg';

export type Width = 'auto' | 'fill';

/** Keys of the 4 px spacing scale: `4` is 16 px. */
export type Space = 0 | 0.5 | 1 | 1.5 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16;

/** Props that would let a product restyle a component. Closed components refuse them. */
export interface NoStyleProps {
  /** Not accepted: the design system owns the look. Ask for a variant instead. */
  className?: never;
  /** Not accepted: the design system owns the look. Ask for a variant instead. */
  style?: never;
}

/**
 * Identity and labelling attributes that layout and text components pass through to
 * their element. Documented once here so every component reads the same.
 */
export interface DomProps {
  /** Element id, for anchors and `aria-labelledby` targets. */
  id?: string;
  /** ARIA role, when a layout element is a landmark or a list: `region`, `list`, `group`. */
  role?: string;
  /** Accessible name, when the element has a role and no visible label. */
  'aria-label'?: string;
  /** Id of the element that names this one, usually a heading. */
  'aria-labelledby'?: string;
  /** Tooltip text from the browser; use it for the full value of truncated text. */
  title?: string;
}

/**
 * Attributes a form control passes to its focusable element, so form libraries,
 * labels and tests can reach it. Documented once here so every control reads the same.
 */
export interface ControlProps<E extends HTMLElement = HTMLElement> {
  /** Ref to the control's focusable element, for form libraries and focus management. */
  ref?: Ref<E>;
  /** Element id, to point a label or an error summary at the control. */
  id?: string;
  /** Field name for form submission. */
  name?: string;
  /** Called when the control loses focus; form libraries use it to mark the field touched. */
  onBlur?: FocusEventHandler<E>;
  /** Id of an element that describes the control, joined with the control's own description. */
  'aria-describedby'?: string;
}

/** Native props of an element without className and style. */
export type ClosedProps<E extends ElementType, Own = object> = Own &
  Omit<ComponentPropsWithRef<E>, keyof Own | 'className' | 'style'> &
  NoStyleProps;

/** CSS value of a spacing key, for inline custom properties set by layout components. */
export function spaceVar(space: Space | undefined): string | undefined {
  if (space === undefined) return undefined;
  return `var(--ns-space-${String(space).replace('.', '-')})`;
}
