import type { ReactNode } from 'react';

import type { ClosedProps } from '../../lib/types';
import { Heading } from '../heading/heading';

interface EmptyStateOwnProps {
  /** A Phosphor icon element that shows the subject: a flow, a run, a warning. Decorative. */
  icon?: ReactNode;
  /** The headline, one short sentence: "No flows yet", "No runs match these filters". */
  title: string;
  /** One or two sentences that say why it is empty and what to do next. */
  description?: ReactNode;
  /** Buttons that fix it, primary first: a solid `Button`, then an outline one. */
  actions?: ReactNode;
  /**
   * Space and text size: md for a whole page or panel, sm inside a table or a card.
   * @default 'md'
   */
  size?: 'sm' | 'md';
  /**
   * Document level of the title. Use the level under the surrounding heading.
   * @default 3
   */
  headingLevel?: 2 | 3 | 4;
}

export type EmptyStateProps = ClosedProps<'div', EmptyStateOwnProps>;

/** Fills a space that has no content yet: a first use, no results, or a failed load. */
export function EmptyState({
  icon,
  title,
  description,
  actions,
  size = 'md',
  headingLevel = 3,
  ...rest
}: EmptyStateProps) {
  return (
    <div {...rest} className="ns-empty-state" data-size={size}>
      {icon ? (
        <span className="ns-empty-state-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <div className="ns-empty-state-text">
        <Heading level={headingLevel} size={size === 'sm' ? 4 : 3}>
          {title}
        </Heading>
        {description ? <p className="ns-empty-state-description">{description}</p> : null}
      </div>
      {actions ? <div className="ns-empty-state-actions">{actions}</div> : null}
    </div>
  );
}
