import type { CSSProperties, ElementType, ReactNode, Ref } from 'react';

import { spaceVar, type NoStyleProps, type Space } from '../../lib/types';

export interface GridProps extends NoStyleProps {
  /**
   * A fixed number of equal columns, or `{ min }` for as many columns of at least
   * `min` pixels as fit (they collapse to one column on narrow screens).
   * @default { min: 240 }
   */
  columns?: 1 | 2 | 3 | 4 | 6 | { min: 160 | 200 | 240 | 280 | 320 };
  /**
   * Space between cells, from the spacing scale.
   * @default 4
   */
  gap?: Space;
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

/** Lays children out in equal columns. Responsive by default. */
export function Grid({ columns = { min: 240 }, gap = 4, as: Element = 'div', children, ...rest }: GridProps) {
  const fixed = typeof columns === 'number';
  const style = {
    '--_gap': spaceVar(gap),
    '--_cols': fixed ? columns : undefined,
    '--_min': fixed ? undefined : `${columns.min}px`,
  } as CSSProperties;
  return (
    <Element {...rest} className="ns-grid" data-mode={fixed ? 'fixed' : 'fit'} style={style}>
      {children}
    </Element>
  );
}
