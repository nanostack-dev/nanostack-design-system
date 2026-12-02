import { Separator } from '@base-ui/react/separator';

import type { ClosedProps } from '../../lib/types';

interface DividerOwnProps {
  /**
   * Direction of the line.
   * @default 'horizontal'
   */
  orientation?: 'horizontal' | 'vertical';
  /**
   * `strong` for a rule under a header; `subtle` between items of one surface.
   * @default 'subtle'
   */
  weight?: 'subtle' | 'strong';
}

export type DividerProps = ClosedProps<'div', DividerOwnProps>;

/** A line that separates groups of content. */
export function Divider({ orientation = 'horizontal', weight = 'subtle', ...rest }: DividerProps) {
  return (
    <Separator {...rest} orientation={orientation} className="ns-divider" data-weight={weight} />
  );
}
