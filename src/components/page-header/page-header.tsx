import type { ReactNode } from 'react';

import type { NoStyleProps } from '../../lib/types';
import { Heading } from '../heading/heading';

export interface PageHeaderProps extends NoStyleProps {
  /** The page title, rendered as the page's only h1: the name of the object or the list ("Checkout", "Flows"). */
  title: ReactNode;
  /** One or two sentences under the title that say what the page is for or what the object does. */
  description?: ReactNode;
  /** The path above the title, usually a `Breadcrumb`. Omit it on top-level pages. */
  breadcrumb?: ReactNode;
  /** A row under the description: status `Badge`s, the owner, when it was updated. */
  meta?: ReactNode;
  /**
   * Buttons on the end side: secondary buttons first, then the one primary button. They wrap under the
   * title on narrow screens.
   */
  actions?: ReactNode;
  /** Tabs under the header, for a detail page: a `Tabs` with a `TabList` of link tabs. */
  tabs?: ReactNode;
}

/** The top of a page: breadcrumb, title, description, status, actions and tabs. */
export function PageHeader({
  title,
  description,
  breadcrumb,
  meta,
  actions,
  tabs,
}: PageHeaderProps) {
  return (
    <header className="ns-page-header">
      {breadcrumb ? <div className="ns-page-header-breadcrumb">{breadcrumb}</div> : null}
      <div className="ns-page-header-main">
        <div className="ns-page-header-heading">
          <Heading level={1} size={2}>
            {title}
          </Heading>
          {description ? <p className="ns-page-header-description">{description}</p> : null}
          {meta ? <div className="ns-page-header-meta">{meta}</div> : null}
        </div>
        {actions ? <div className="ns-page-header-actions">{actions}</div> : null}
      </div>
      {tabs ? <div className="ns-page-header-tabs">{tabs}</div> : null}
    </header>
  );
}
