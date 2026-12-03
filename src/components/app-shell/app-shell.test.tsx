import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { page } from 'vitest/browser';

import {
  AppShell,
  DesignSystemProvider,
  Sidebar,
  SidebarItem,
  SidebarSection,
} from '@nanostackorg/design-system';

function Shell({ onCollapsedChange }: { onCollapsedChange?: (collapsed: boolean) => void }) {
  return (
    <DesignSystemProvider>
      <AppShell
        onCollapsedChange={onCollapsedChange}
        sidebar={
          <Sidebar>
            <SidebarSection label="Build">
              <SidebarItem href="/flows" icon={<span />} active>
                Flows
              </SidebarItem>
              <SidebarItem href="/monitors" icon={<span />} count={2}>
                Monitors
              </SidebarItem>
            </SidebarSection>
          </Sidebar>
        }
      >
        <h1>Flows</h1>
      </AppShell>
    </DesignSystemProvider>
  );
}

test('exposes the landmarks and the current page', async () => {
  const screen = await render(<Shell />);
  await expect.element(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
  await expect.element(screen.getByRole('main')).toBeInTheDocument();
  await expect
    .element(screen.getByRole('link', { name: 'Flows' }))
    .toHaveAttribute('aria-current', 'page');
  await expect
    .element(screen.getByRole('link', { name: 'Skip to content' }))
    .toHaveAttribute('href', '#ns-main');
});

test('folds to a rail and keeps item names', async () => {
  const onCollapsedChange = vi.fn();
  const screen = await render(<Shell onCollapsedChange={onCollapsedChange} />);
  await screen.getByRole('button', { name: 'Collapse sidebar' }).click();
  expect(onCollapsedChange).toHaveBeenCalledWith(true);
  await expect.element(screen.getByRole('link', { name: 'Monitors, 2' })).toBeInTheDocument();
  await expect
    .element(screen.getByRole('button', { name: 'Expand sidebar' }))
    .toHaveAttribute('aria-expanded', 'false');
});

test('the drawer takes over below 768 px, the sidebar stays at 768 px', async () => {
  try {
    await page.viewport(768, 768);
    const screen = await render(<Shell />);
    const sidebar = screen.container.querySelector('.ns-app-shell-sidebar') as HTMLElement;
    const topbar = screen.container.querySelector('.ns-app-shell-topbar') as HTMLElement;
    expect(getComputedStyle(sidebar).display).not.toBe('none');
    expect(getComputedStyle(topbar).display).toBe('none');
    await page.viewport(767, 768);
    await expect.poll(() => getComputedStyle(topbar).display).not.toBe('none');
    expect(getComputedStyle(sidebar).display).toBe('none');
  } finally {
    await page.viewport(1024, 768);
  }
});
