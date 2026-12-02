import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import type { ReactNode } from 'react';

import type { NoStyleProps } from '../../lib/types';
import { useDesignSystem } from '../../provider/provider';

export interface TabsProps extends NoStyleProps {
  /** The selected tab, when controlled. Pass the current route segment for link tabs. */
  value?: string;
  /** The selected tab on first render, when uncontrolled. */
  defaultValue?: string;
  /** Called with the value of the tab people select. */
  onValueChange?: (value: string) => void;
  /** A `TabList` followed by `TabPanel` elements. Link tabs need no panels. */
  children: ReactNode;
}

/** Switches between sibling views of one object. */
export function Tabs({ value, defaultValue, onValueChange, children }: TabsProps) {
  return (
    <BaseTabs.Root
      className="ns-tabs"
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (next) => onValueChange(next as string) : undefined}
    >
      {children}
    </BaseTabs.Root>
  );
}

export interface TabListProps extends NoStyleProps {
  /** Names the set of tabs for screen readers: "Flow sections". */
  label: string;
  /**
   * Tab height and text size: md under a page header, sm inside a card or a panel.
   * @default 'md'
   */
  size?: 'sm' | 'md';
  /** `Tab` elements, at most six. */
  children: ReactNode;
}

/** The row of tabs, with the moving indicator. */
export function TabList({ label, size = 'md', children }: TabListProps) {
  return (
    <BaseTabs.List className="ns-tab-list" aria-label={label} data-size={size}>
      {children}
      <BaseTabs.Indicator className="ns-tab-indicator" />
    </BaseTabs.List>
  );
}

export interface TabProps extends NoStyleProps {
  /** Identifies the tab and its panel. */
  value: string;
  /** The view's name: one or two words. */
  children: ReactNode;
  /** Icon before the label. Use icons on every tab or on none. */
  icon?: ReactNode;
  /** A count after the label, such as open incidents. */
  count?: number;
  /**
   * Makes the tab a link, rendered with the provider's `linkComponent`, so each view has its own URL.
   * Control the selection with `Tabs value` from the route.
   */
  href?: string;
  /**
   * Shows the item but blocks it; say why nearby when the reason is not obvious.
   * @default false
   */
  disabled?: boolean;
}

/** One tab. */
export function Tab({ value, children, icon, count, href, disabled }: TabProps) {
  const { linkComponent: Link } = useDesignSystem();
  const content = (
    <>
      {icon ? (
        <span className="ns-tab-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
      {count !== undefined ? <span className="ns-tab-count">{count}</span> : null}
    </>
  );
  if (href) {
    return (
      <BaseTabs.Tab
        className="ns-tab ns-focus-ring"
        value={value}
        disabled={disabled}
        nativeButton={false}
        render={<Link href={href} />}
      >
        {content}
      </BaseTabs.Tab>
    );
  }
  return (
    <BaseTabs.Tab className="ns-tab ns-focus-ring" value={value} disabled={disabled}>
      {content}
    </BaseTabs.Tab>
  );
}

export interface TabPanelProps extends NoStyleProps {
  /** The value of the tab that shows this panel. */
  value: string;
  /** The view. */
  children: ReactNode;
  /**
   * Keeps the panel in the DOM while hidden, to preserve its state.
   * @default false
   */
  keepMounted?: boolean;
}

/** The content shown for one tab. */
export function TabPanel({ value, children, keepMounted = false }: TabPanelProps) {
  return (
    <BaseTabs.Panel className="ns-tab-panel ns-focus-ring" value={value} keepMounted={keepMounted}>
      {children}
    </BaseTabs.Panel>
  );
}
