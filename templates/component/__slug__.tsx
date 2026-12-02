import type { ReactNode } from 'react';

import type { ClosedProps } from '../../lib/types';

interface __Name__OwnProps {
  /**
   * Describe what the prop changes, in one sentence.
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  /** The content. */
  children: ReactNode;
}

export type __Name__Props = ClosedProps<'div', __Name__OwnProps>;

/** One sentence: what it is and what it is for. */
export function __Name__({ size = 'md', children, ...rest }: __Name__Props) {
  return (
    <div {...rest} className="ns-__slug__" data-size={size}>
      {children}
    </div>
  );
}
