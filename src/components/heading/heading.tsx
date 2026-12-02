import type { ReactNode, Ref } from 'react';

import type { DomProps, NoStyleProps } from '../../lib/types';

export interface HeadingProps extends NoStyleProps, DomProps {
  /** Document level: 1 for the page title, 2 for sections, 3 and 4 inside sections. Sets the size too. */
  level: 1 | 2 | 3 | 4;
  /**
   * Visual size when it must differ from the level (a dialog title is an h2 that looks like a 3).
   * Defaults to the level.
   */
  size?: 1 | 2 | 3 | 4;
  /** Cuts the heading to one line with an ellipsis. */
  truncate?: boolean;
  children: ReactNode;
  ref?: Ref<HTMLHeadingElement>;
}

/** A page or section title. The level keeps the document outline right. */
export function Heading({ level, size, truncate, children, ...rest }: HeadingProps) {
  const Element = `h${level}` as const;
  return (
    <Element
      {...rest}
      className="ns-heading"
      data-size={size ?? level}
      data-truncate={truncate || undefined}
    >
      {children}
    </Element>
  );
}
