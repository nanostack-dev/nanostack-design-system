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

test('link tabs render through the provider link component', async () => {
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
  await expect
    .element(screen.getByRole('tab', { name: 'Runs' }))
    .toHaveAttribute('href', '/flows/1/runs');
  await expect
    .element(screen.getByRole('tab', { name: 'Runs' }))
    .toHaveAttribute('data-router', '');
});
