import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import {
  Breadcrumb,
  Button,
  DesignSystemProvider,
  PageHeader,
  TabList,
  Tab,
  Tabs,
} from '@nanostackorg/design-system';

test('renders the title as the page h1 with its description', async () => {
  const screen = await render(
    <PageHeader title="Flows" description="Every flow that runs in this workspace." />,
  );
  await expect
    .element(screen.getByRole('heading', { level: 1, name: 'Flows' }))
    .toBeInTheDocument();
  await expect
    .element(screen.getByText('Every flow that runs in this workspace.'))
    .toBeInTheDocument();
  await expect.element(screen.getByRole('banner')).toBeInTheDocument();
});

test('shows the breadcrumb, meta, actions and tabs', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <PageHeader
        title="Checkout"
        breadcrumb={
          <Breadcrumb items={[{ label: 'Flows', href: '/flows' }, { label: 'Checkout' }]} />
        }
        meta={<span>Updated 2 hours ago</span>}
        actions={
          <>
            <Button>Duplicate</Button>
            <Button variant="solid" tone="accent">
              Run flow
            </Button>
          </>
        }
        tabs={
          <Tabs value="overview">
            <TabList label="Flow sections">
              <Tab value="overview" href="/flows/checkout">
                Overview
              </Tab>
              <Tab value="runs" href="/flows/checkout/runs">
                Runs
              </Tab>
            </TabList>
          </Tabs>
        }
      />
    </DesignSystemProvider>,
  );
  await expect.element(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
  await expect.element(screen.getByText('Updated 2 hours ago')).toBeInTheDocument();
  await expect.element(screen.getByRole('button', { name: 'Run flow' })).toBeInTheDocument();
  // Link tabs render as navigation with the current page marked, not as a tablist.
  await expect
    .element(screen.getByRole('navigation', { name: 'Flow sections' }))
    .toBeInTheDocument();
  await expect
    .element(screen.getByRole('link', { name: 'Overview' }))
    .toHaveAttribute('aria-current', 'page');
});

test('omits empty regions', async () => {
  const screen = await render(<PageHeader title="Flows" />);
  expect(screen.container.querySelector('.ns-page-header-actions')).toBeNull();
  expect(screen.container.querySelector('.ns-page-header-meta')).toBeNull();
});
