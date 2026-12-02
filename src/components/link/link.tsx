import { ArrowUpRight } from '@phosphor-icons/react';
import type { ReactNode } from 'react';

import { cx } from '../../lib/cx';
import type { ClosedProps } from '../../lib/types';
import { useDesignSystem } from '../../provider/provider';

export type LinkTone = 'default' | 'muted';

interface LinkOwnProps {
  /** Destination. Rendered with the provider's `linkComponent`, so internal links use the product router. */
  href: string;
  /**
   * Colour role. `muted` is for links inside secondary text, such as a table footnote or a help line.
   * @default 'default'
   */
  tone?: LinkTone;
  /**
   * Marks a link that leaves the product: opens in a new tab with `rel="noopener noreferrer"`, adds an
   * arrow icon and tells screen readers it opens in a new tab.
   * @default false
   */
  external?: boolean;
  /** The link text. Say where it goes: "API reference", not "here". */
  children: ReactNode;
}

export type LinkProps = ClosedProps<'a', LinkOwnProps>;

/** An inline text link. For a link that looks like a button, use `ButtonLink`. */
export function Link({ href, tone = 'default', external = false, children, ...rest }: LinkProps) {
  const { linkComponent: LinkComponent } = useDesignSystem();
  return (
    <LinkComponent
      {...rest}
      href={href}
      target={external ? '_blank' : rest.target}
      rel={external ? 'noopener noreferrer' : rest.rel}
      className={cx('ns-link', 'ns-focus-ring')}
      data-tone={tone}
      data-external={external || undefined}
    >
      {children}
      {external ? (
        <>
          <span className="ns-link-icon" aria-hidden="true">
            <ArrowUpRight weight="bold" />
          </span>
          <span className="ns-visually-hidden"> (opens in a new tab)</span>
        </>
      ) : null}
    </LinkComponent>
  );
}
