import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { Breadcrumb, DesignSystemProvider } from '@nanostackorg/design-system';

const items = [
  { label: 'Production', href: '/' },
  { label: 'Flows', href: '/flows' },
  { label: 'Checkout', href: '/flows/checkout' },
  { label: 'Run 2f9a41' },
];

test('is a labelled navigation landmark and marks the current page', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <Breadcrumb items={items} />
    </DesignSystemProvider>,
  );
  await expect.element(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
  await expect.element(screen.getByText('Run 2f9a41')).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('link', { name: 'Run 2f9a41' }).elements()).toHaveLength(0);
  await expect
    .element(screen.getByRole('link', { name: 'Checkout' }))
    .toHaveAttribute('href', '/flows/checkout');
});

test('parents are reachable with Tab and render the provider link', async () => {
  const Router = vi.fn((props: { href: string }) => <a data-router="" {...props} />);
  const screen = await render(
    <DesignSystemProvider linkComponent={Router}>
      <Breadcrumb items={items} label="Path" />
    </DesignSystemProvider>,
  );
  await userEvent.tab();
  await expect.element(screen.getByRole('link', { name: 'Production' })).toHaveFocus();
  await expect
    .element(screen.getByRole('link', { name: 'Production' }))
    .toHaveAttribute('data-router', '');
  await expect.element(screen.getByRole('navigation', { name: 'Path' })).toBeInTheDocument();
});

test('more than four items collapse the middle into a menu of links', async () => {
  const long = [
    { label: 'Production', href: '/' },
    { label: 'Flows', href: '/flows' },
    { label: 'Payments', href: '/flows/payments' },
    { label: 'Checkout', href: '/flows/checkout' },
    { label: 'Runs', href: '/flows/checkout/runs' },
    { label: 'Run 2f9a41' },
  ];
  const screen = await render(
    <DesignSystemProvider>
      <Breadcrumb items={long} />
    </DesignSystemProvider>,
  );
  expect(screen.getByRole('link', { name: 'Flows' }).elements()).toHaveLength(0);
  await screen.getByRole('button', { name: 'Show hidden levels' }).click();
  await expect.element(screen.getByRole('menuitem', { name: 'Flows' })).toBeVisible();
  await expect.element(screen.getByRole('menuitem', { name: 'Payments' })).toBeVisible();
  await expect.element(screen.getByRole('link', { name: 'Runs' })).toBeInTheDocument();
});

test('four items do not collapse', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <Breadcrumb items={items} />
    </DesignSystemProvider>,
  );
  expect(screen.getByRole('button', { name: 'Show hidden levels' }).elements()).toHaveLength(0);
});
