import type { ComponentPropsWithRef, ElementType } from 'react';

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

/** Native props of an element without className and style. */
export type ClosedProps<E extends ElementType, Own = object> = Own &
  Omit<ComponentPropsWithRef<E>, keyof Own | 'className' | 'style'> &
  NoStyleProps;

/** CSS value of a spacing key, for inline custom properties set by layout components. */
export function spaceVar(space: Space | undefined): string | undefined {
  if (space === undefined) return undefined;
  return `var(--ns-space-${String(space).replace('.', '-')})`;
}
