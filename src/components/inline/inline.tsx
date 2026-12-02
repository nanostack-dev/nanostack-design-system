import type { CSSProperties, ElementType, ReactNode, Ref } from 'react';

import { spaceVar, type NoStyleProps, type Space } from '../../lib/types';
import type { FlexAlign, FlexJustify } from '../stack/stack';

export interface InlineProps extends NoStyleProps {
  /**
   * Space between children, from the spacing scale.
   * @default 2
   */
  gap?: Space;
  /**
   * Vertical alignment of children.
   * @default 'center'
   */
  align?: FlexAlign;
  /**
   * Horizontal distribution. `between` pushes the first and last child to the edges.
   * @default 'start'
   */
  justify?: FlexJustify;
  /**
   * Whether children wrap onto a new line when they run out of room.
   * @default true
   */
  wrap?: boolean;
  /**
   * Element to render.
   * @default 'div'
   */
  as?: ElementType;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
  id?: string;
  role?: string;
  'aria-label'?: string;
}

/** Places children in a row with even gaps, wrapping when needed. */
export function Inline({ gap = 2, align = 'center', justify = 'start', wrap = true, as: Element = 'div', children, ...rest }: InlineProps) {
  return (
    <Element
      {...rest}
      className="ns-inline"
      data-align={align}
      data-justify={justify}
      data-wrap={wrap ? '' : undefined}
      style={{ '--_gap': spaceVar(gap) } as CSSProperties}
    >
      {children}
    </Element>
  );
}
