import { useId, type ReactNode } from 'react';

import type { NoStyleProps } from '../../lib/types';
import { Heading } from '../heading/heading';

export interface FormSectionProps extends NoStyleProps {
  /** Names the group of fields: "Schedule", "Notifications". Rendered as an h2 and the section's accessible name. */
  title: ReactNode;
  /** One or two sentences that explain what the fields decide, shown beside the title. */
  description?: ReactNode;
  /** The fields, usually `Field` elements. They stay within the form width of 640 px. */
  children: ReactNode;
  /**
   * A footer under the fields for a section that saves on its own, such as the Save button of a
   * Settings tab. Omit it on a create page, where `FormActions` saves everything.
   */
  footer?: ReactNode;
}

/** A titled group of fields: title and explanation on the start side, fields on the other. */
export function FormSection({ title, description, children, footer }: FormSectionProps) {
  const titleId = useId();
  return (
    <div className="ns-form-section" role="group" aria-labelledby={titleId}>
      <div className="ns-form-section-layout">
        <div className="ns-form-section-intro">
          <Heading level={2} size={4} id={titleId}>
            {title}
          </Heading>
          {description ? <p className="ns-form-section-description">{description}</p> : null}
        </div>
        <div className="ns-form-section-body">
          <div className="ns-form-section-fields">{children}</div>
          {footer ? <div className="ns-form-section-footer">{footer}</div> : null}
        </div>
      </div>
    </div>
  );
}

export interface FormActionsProps extends NoStyleProps {
  /**
   * Names the group of buttons for screen readers.
   * @default 'Form actions'
   */
  label?: string;
  /** The buttons in reading order: Cancel (a `ButtonLink` back to the list) first, the one primary submit `Button` last. */
  children: ReactNode;
}

/** The bar at the bottom of a create page, stuck to the bottom of the viewport: Cancel, then the primary action. */
export function FormActions({ label = 'Form actions', children }: FormActionsProps) {
  return (
    <div className="ns-form-actions" role="group" aria-label={label}>
      {children}
    </div>
  );
}
