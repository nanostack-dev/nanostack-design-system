import { useId, type ReactNode } from 'react';

import { cx } from '../../lib/cx';
import type { ClosedProps } from '../../lib/types';
import { useDesignSystem } from '../../provider/provider';
import { Heading } from '../heading/heading';

interface CardOwnProps {
  /**
   * The card's heading, one short line. It is the link text when `href` is set, and it names
   * a `section` or `article` card for screen readers.
   */
  title?: ReactNode;
  /** One sentence under the title that says what the card holds. */
  description?: ReactNode;
  /**
   * Controls at the end of the header, such as a `Button` or a menu trigger. They stay clickable
   * inside a link card, and wrap under the title when the card is too narrow for both on one row.
   */
  actions?: ReactNode;
  /** A row under the content, for the primary action or a last-updated note. */
  footer?: ReactNode;
  /**
   * Space inside the card. `none` removes the padding around the content so a table or list can
   * touch the edges; the header and footer keep their padding.
   * @default 'md'
   */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /**
   * `fill` takes the height its parent gives it and passes the rest, after the header and footer,
   * to its content: a panel whose list scrolls inside it (`ScrollArea height="fill"`). In a flex
   * column or grid that sizes to its content the card is as tall as its content, and with a max
   * height it stops there. `auto` grows with the content.
   * @default 'auto'
   */
  height?: 'auto' | 'fill';
  /**
   * Element to render. `section` and `article` are landmarks-like groups named by the title;
   * use `div` for pure layout.
   * @default 'div'
   */
  as?: 'section' | 'article' | 'div';
  /**
   * Document level of the title, one under the surrounding heading.
   * @default 3
   */
  headingLevel?: 2 | 3 | 4;
  /**
   * Makes the whole card a link to this address, rendered with the provider's `linkComponent`.
   * Needs a `title`: it becomes the one link, so the card has a single, named tab stop.
   */
  href?: string;
  /** The content. */
  children?: ReactNode;
}

export type CardProps = ClosedProps<'div', CardOwnProps>;

/** A surface that groups related content with an optional header and footer. */
export function Card({
  title,
  description,
  actions,
  footer,
  padding = 'md',
  height = 'auto',
  as: Element = 'div',
  headingLevel = 3,
  href,
  children,
  ...rest
}: CardProps) {
  const { linkComponent: LinkComponent } = useDesignSystem();
  const titleId = useId();
  const hasHeader = title !== undefined || description !== undefined || actions !== undefined;
  const linked = href !== undefined && title !== undefined;
  return (
    <Element
      {...rest}
      className={cx('ns-card')}
      aria-labelledby={title !== undefined && Element !== 'div' ? titleId : undefined}
      data-padding={padding}
      data-height={height === 'fill' ? 'fill' : undefined}
      data-interactive={linked || undefined}
    >
      {hasHeader ? (
        <div className="ns-card-header">
          <div className="ns-card-heading">
            {title !== undefined ? (
              <Heading level={headingLevel} size={4} id={titleId}>
                {linked ? (
                  <LinkComponent href={href} className="ns-card-link ns-focus-ring">
                    {title}
                  </LinkComponent>
                ) : (
                  title
                )}
              </Heading>
            ) : null}
            {description !== undefined ? (
              <p className="ns-card-description">{description}</p>
            ) : null}
          </div>
          {actions ? <div className="ns-card-actions">{actions}</div> : null}
        </div>
      ) : null}
      {children !== undefined && children !== null ? (
        <div className="ns-card-body">{children}</div>
      ) : null}
      {footer ? <div className="ns-card-footer">{footer}</div> : null}
    </Element>
  );
}
