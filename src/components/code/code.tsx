import type { ReactNode, Ref } from 'react';

import type { NoStyleProps } from '../../lib/types';

export interface CodeProps extends NoStyleProps {
  /** The code text: an identifier, a path, a value. For several lines, use `CodeBlock`. */
  children: ReactNode;
  ref?: Ref<HTMLElement>;
}

/** Inline code inside a sentence. */
export function Code({ children, ...rest }: CodeProps) {
  return (
    <code {...rest} className="ns-code">
      {children}
    </code>
  );
}
