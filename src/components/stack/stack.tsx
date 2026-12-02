import type { CSSProperties, ElementType, ReactNode, Ref } from 'react';

import { spaceVar, type DomProps, type NoStyleProps, type Space } from '../../lib/types';

export type FlexAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';
export type FlexJustify = 'start' | 'center' | 'end' | 'between';

export interface StackProps extends NoStyleProps, DomProps {
  /**
   * Space between children, from the spacing scale.
   * @default 4
   */
  gap?: Space;
  /**
   * Cross-axis alignment of children.
   * @default 'stretch'
   */
  align?: FlexAlign;
  /**
   * Main-axis distribution of children.
   * @default 'start'
   */
  justify?: FlexJustify;
  /**
   * Element to render: `ul` and `ol` keep list semantics.
   * @default 'div'
   */
  as?: ElementType;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
}

/** Arranges children in a column with even gaps. Components have no margins; Stack spaces them. */
export function Stack({
  gap = 4,
  align = 'stretch',
  justify = 'start',
  as: Element = 'div',
  children,
  ...rest
}: StackProps) {
  return (
    <Element
      {...rest}
      className="ns-stack"
      data-align={align}
      data-justify={justify}
      style={{ '--_gap': spaceVar(gap) } as CSSProperties}
    >
      {children}
    </Element>
  );
}
