import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { List, SidebarSimple, X } from '@phosphor-icons/react';
import { createContext, useContext, useState, type ReactNode } from 'react';

import type { NoStyleProps } from '../../lib/types';
import { useDesignSystem, PortalNesting, usePortalContainer } from '../../provider/provider';
import { IconButton } from '../button/button';
import { Tooltip } from '../tooltip/tooltip';

const ShellContext = createContext<{
  collapsed: boolean;
  inDrawer: boolean;
  closeDrawer: () => void;
}>({
  collapsed: false,
  inDrawer: false,
  closeDrawer: () => {},
});

export interface AppShellProps extends NoStyleProps {
  /** The `Sidebar`. */
  sidebar: ReactNode;
  /** The page. */
  children: ReactNode;
  /** Product name or logo for the top bar on small screens. */
  brand?: ReactNode;
  /** Folds the sidebar to a rail of icons, controlled. The flow editor folds it to make room. */
  collapsed?: boolean;
  /**
   * Folded state on first render, when uncontrolled.
   * @default false
   */
  defaultCollapsed?: boolean;
  /** Called when people fold or unfold the sidebar. */
  onCollapsedChange?: (collapsed: boolean) => void;
}

/** The frame of an app: a sidebar for navigation and the page beside it. */
export function AppShell({
  sidebar,
  children,
  brand,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
}: AppShellProps) {
  const [collapsedState, setCollapsedState] = useState(defaultCollapsed);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const collapsed = collapsedProp ?? collapsedState;
  const container = usePortalContainer();
  const toggle = () => {
    setCollapsedState(!collapsed);
    onCollapsedChange?.(!collapsed);
  };

  return (
    <div className="ns-app-shell" data-collapsed={collapsed || undefined}>
      <a className="ns-app-shell-skip ns-focus-ring" href="#ns-main">
        Skip to content
      </a>
      <div className="ns-app-shell-topbar">
        <BaseDialog.Root open={drawerOpen} onOpenChange={setDrawerOpen}>
          <BaseDialog.Trigger
            render={<IconButton icon={<List />} label="Open navigation" variant="ghost" />}
          />
          <BaseDialog.Portal container={container}>
            <PortalNesting>
              <BaseDialog.Backdrop className="ns-backdrop" />
              <BaseDialog.Popup className="ns-app-shell-drawer" aria-label="Navigation">
                <div className="ns-app-shell-drawer-close">
                  <BaseDialog.Close
                    render={
                      <IconButton icon={<X />} label="Close navigation" variant="ghost" size="sm" />
                    }
                  />
                </div>
                <ShellContext.Provider
                  value={{
                    collapsed: false,
                    inDrawer: true,
                    closeDrawer: () => setDrawerOpen(false),
                  }}
                >
                  {sidebar}
                </ShellContext.Provider>
              </BaseDialog.Popup>
            </PortalNesting>
          </BaseDialog.Portal>
        </BaseDialog.Root>
        {brand ? <div className="ns-app-shell-brand">{brand}</div> : null}
      </div>
      <div className="ns-app-shell-sidebar">
        <ShellContext.Provider value={{ collapsed, inDrawer: false, closeDrawer: () => {} }}>
          {sidebar}
        </ShellContext.Provider>
        <div className="ns-app-shell-toggle">
          <Tooltip content={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} side="inline-end">
            <IconButton
              icon={<SidebarSimple />}
              label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              variant="ghost"
              size="sm"
              aria-expanded={!collapsed}
              onClick={toggle}
            />
          </Tooltip>
        </div>
      </div>
      <main className="ns-app-shell-main" id="ns-main" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}

export interface SidebarProps extends NoStyleProps {
  /** Top of the sidebar: product mark and workspace switcher. */
  header?: ReactNode;
  /** Bottom of the sidebar: the signed-in member and help. */
  footer?: ReactNode;
  /** `SidebarSection` and `SidebarItem` elements. */
  children: ReactNode;
  /**
   * Names the navigation landmark.
   * @default 'Main'
   */
  label?: string;
}

/** The navigation column of an AppShell. */
export function Sidebar({ header, footer, children, label = 'Main' }: SidebarProps) {
  return (
    <nav className="ns-sidebar" aria-label={label}>
      {header ? <div className="ns-sidebar-header">{header}</div> : null}
      <div className="ns-sidebar-body">{children}</div>
      {footer ? <div className="ns-sidebar-footer">{footer}</div> : null}
    </nav>
  );
}

export interface SidebarSectionProps extends NoStyleProps {
  /** Group name, such as "Build" or "Operate". Hidden when the sidebar is a rail. */
  label?: string;
  /** `SidebarItem` elements. */
  children: ReactNode;
}

/** A group of sidebar items. */
export function SidebarSection({ label, children }: SidebarSectionProps) {
  return (
    <div className="ns-sidebar-section" role="group" aria-label={label}>
      {label ? (
        <p className="ns-sidebar-section-label" aria-hidden="true">
          {label}
        </p>
      ) : null}
      <ul className="ns-sidebar-list">{children}</ul>
    </div>
  );
}

export interface SidebarItemProps extends NoStyleProps {
  /** Destination, rendered with the provider's `linkComponent`. */
  href: string;
  /** The page's name. */
  children: string;
  /** Icon, required: it is all people see when the sidebar is a rail. */
  icon: ReactNode;
  /**
   * Marks the current page (aria-current="page"). Set it from the route, including on child pages.
   * @default false
   */
  active?: boolean;
  /** A count that needs attention, such as failing monitors. */
  count?: number;
}

/** A link to a top-level page of the product. */
export function SidebarItem({ href, children, icon, active = false, count }: SidebarItemProps) {
  const { linkComponent: Link } = useDesignSystem();
  const { collapsed, closeDrawer } = useContext(ShellContext);
  const link = (
    <Link
      href={href}
      className="ns-sidebar-item ns-focus-ring"
      aria-current={active ? 'page' : undefined}
      aria-label={collapsed ? (count ? `${children}, ${count}` : children) : undefined}
      onClick={closeDrawer}
    >
      <span className="ns-sidebar-item-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="ns-sidebar-item-label">{children}</span>
      {count ? <span className="ns-sidebar-item-count">{count > 99 ? '99+' : count}</span> : null}
    </Link>
  );
  return (
    <li>
      {collapsed ? (
        <Tooltip content={children} side="inline-end">
          {link}
        </Tooltip>
      ) : (
        link
      )}
    </li>
  );
}
