import { DotsThree } from '@phosphor-icons/react';
import type { ReactNode } from 'react';

import type { NoStyleProps } from '../../lib/types';
import { useDesignSystem } from '../../provider/provider';
import { IconButton } from '../button/button';
import { Menu, MenuItem, MenuLinkItem } from '../menu/menu';

export interface BreadcrumbItem {
  /** The name of the page or object: "Checkout flow". Long names are cut with an ellipsis. */
  label: ReactNode;
  /** Where the item leads. Omit it on the last item, which is the current page. */
  href?: string;
}

export interface BreadcrumbProps extends NoStyleProps {
  /** The path from the top of the hierarchy to the current page, in order. The last item is the current page. */
  items: BreadcrumbItem[];
  /**
   * Names the navigation landmark for screen readers.
   * @default 'Breadcrumb'
   */
  label?: string;
  /**
   * Number of items shown before the middle ones collapse into a "…" menu. The first and the last
   * two items always stay visible.
   * @default 4
   */
  maxItems?: number;
}

/** The path to the current page, from workspace down to the object. Each parent is a link. */
export function Breadcrumb({ items, label = 'Breadcrumb', maxItems = 4 }: BreadcrumbProps) {
  const { linkComponent: LinkComponent } = useDesignSystem();
  const collapse = items.length > Math.max(maxItems, 3);
  const hidden = collapse ? items.slice(1, items.length - 2) : [];
  const visible = collapse ? [items[0]!, null, ...items.slice(items.length - 2)] : items;

  return (
    <nav className="ns-breadcrumb" aria-label={label}>
      <ol className="ns-breadcrumb-list">
        {visible.map((item, index) => {
          const last = index === visible.length - 1;
          return (
            <li key={index} className="ns-breadcrumb-item">
              {item === null ? (
                <Menu
                  trigger={
                    <IconButton
                      icon={<DotsThree weight="bold" />}
                      label="Show hidden levels"
                      size="sm"
                    />
                  }
                >
                  {hidden.map((hiddenItem, hiddenIndex) =>
                    hiddenItem.href ? (
                      <MenuLinkItem key={hiddenIndex} href={hiddenItem.href}>
                        {hiddenItem.label}
                      </MenuLinkItem>
                    ) : (
                      <MenuItem key={hiddenIndex} disabled>
                        {hiddenItem.label}
                      </MenuItem>
                    ),
                  )}
                </Menu>
              ) : last || !item.href ? (
                <span
                  className="ns-breadcrumb-label"
                  data-current={last || undefined}
                  aria-current={last ? 'page' : undefined}
                  title={typeof item.label === 'string' ? item.label : undefined}
                >
                  {item.label}
                </span>
              ) : (
                <LinkComponent
                  href={item.href}
                  className="ns-breadcrumb-link ns-focus-ring"
                  title={typeof item.label === 'string' ? item.label : undefined}
                >
                  {item.label}
                </LinkComponent>
              )}
              {last ? null : (
                <span className="ns-breadcrumb-separator" aria-hidden="true">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
