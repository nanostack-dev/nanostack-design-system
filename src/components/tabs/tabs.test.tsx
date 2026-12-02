import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { DesignSystemProvider, Tab, TabList, TabPanel, Tabs } from '@nanostackorg/design-system';

test('moves between tabs with the arrow keys and shows the panel', async () => {
  const onValueChange = vi.fn();
  const screen = await render(
    <Tabs defaultValue="overview" onValueChange={onValueChange}>
      <TabList label="Flow sections">
        <Tab value="overview">Overview</Tab>
        <Tab value="runs">Runs</Tab>
      </TabList>
      <TabPanel value="overview">Overview panel</TabPanel>
      <TabPanel value="runs">Runs panel</TabPanel>
    </Tabs>,
  );
  await expect.element(screen.getByRole('tablist', { name: 'Flow sections' })).toBeInTheDocument();
  await userEvent.tab();
  await userEvent.keyboard('{ArrowRight}{Enter}');
  await expect
    .element(screen.getByRole('tab', { name: 'Runs' }))
    .toHaveAttribute('aria-selected', 'true');
  await expect
    .element(screen.getByRole('tabpanel', { name: 'Runs' }))
    .toHaveTextContent('Runs panel');
  expect(onValueChange).toHaveBeenCalledWith('runs');
});

test('tab mode has the tab roles and no navigation landmark', async () => {
  const screen = await render(
    <Tabs defaultValue="overview">
      <TabList label="Flow sections">
        <Tab value="overview">Overview</Tab>
      </TabList>
      <TabPanel value="overview">Overview panel</TabPanel>
    </Tabs>,
  );
  await expect.element(screen.getByRole('tab', { name: 'Overview' })).toBeInTheDocument();
  await expect.element(screen.getByRole('tabpanel')).toBeInTheDocument();
  expect(screen.getByRole('navigation').elements()).toHaveLength(0);
});

test('link tabs are a nav of plain links with aria-current on the active one', async () => {
  const Link = vi.fn((props: { href: string }) => <a data-router="" {...props} />);
  const screen = await render(
    <DesignSystemProvider linkComponent={Link}>
      <Tabs value="runs">
        <TabList label="Flow sections">
          <Tab value="overview" href="/flows/1">
            Overview
          </Tab>
          <Tab value="runs" href="/flows/1/runs">
            Runs
          </Tab>
        </TabList>
      </Tabs>
    </DesignSystemProvider>,
  );
  await expect.element(screen.getByRole('navigation', { name: 'Flow sections' })).toBeVisible();
  expect(screen.getByRole('tab').elements()).toHaveLength(0);
  expect(screen.getByRole('tablist').elements()).toHaveLength(0);
  const runs = screen.getByRole('link', { name: 'Runs' });
  await expect.element(runs).toHaveAttribute('href', '/flows/1/runs');
  await expect.element(runs).toHaveAttribute('data-router', '');
  await expect.element(runs).toHaveAttribute('aria-current', 'page');
  await expect
    .element(screen.getByRole('link', { name: 'Overview' }))
    .not.toHaveAttribute('aria-current');
});
