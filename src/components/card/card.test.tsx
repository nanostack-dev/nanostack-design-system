import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { Button, Card, DesignSystemProvider, IconButton } from '@nanostackorg/design-system';

test('renders title as a heading, description, content and footer', async () => {
  const screen = await render(
    <Card title="Signing secret" description="Verifies webhooks." footer="Updated today">
      Rotate every 90 days.
    </Card>,
  );
  await expect
    .element(screen.getByRole('heading', { level: 3, name: 'Signing secret' }))
    .toBeVisible();
  await expect.element(screen.getByText('Verifies webhooks.')).toBeVisible();
  await expect.element(screen.getByText('Rotate every 90 days.')).toBeVisible();
  await expect.element(screen.getByText('Updated today')).toBeVisible();
});

test('a section card is named by its title and a div card has no role', async () => {
  const screen = await render(
    <>
      <Card as="section" title="Environment details" />
      <Card title="Plain" data-testid="plain" />
    </>,
  );
  await expect.element(screen.getByRole('region', { name: 'Environment details' })).toBeVisible();
  expect(
    screen.container.querySelector('[data-testid="plain"]')?.getAttribute('aria-labelledby'),
  ).toBeNull();
});

test('href makes the title the single link, rendered by the provider link component', async () => {
  const Link = vi.fn((props: { href: string }) => <a data-router="" {...props} />);
  const screen = await render(
    <DesignSystemProvider linkComponent={Link}>
      <Card href="/flows/checkout-health" title="Checkout health">
        Last run passed.
      </Card>
    </DesignSystemProvider>,
  );
  const link = screen.getByRole('link', { name: 'Checkout health' });
  await expect.element(link).toHaveAttribute('href', '/flows/checkout-health');
  await expect.element(link).toHaveAttribute('data-router', '');
  expect(screen.container.querySelectorAll('a').length).toBe(1);
  await userEvent.tab();
  await expect.element(link).toHaveFocus();
});

test('actions in a link card stay separate tab stops and clickable', async () => {
  const onClick = vi.fn();
  const screen = await render(
    <Card
      href="/flows/1"
      title="Checkout health"
      actions={<IconButton icon={<span />} label="More actions" onClick={onClick} />}
    >
      Body
    </Card>,
  );
  await userEvent.tab();
  await expect.element(screen.getByRole('link', { name: 'Checkout health' })).toHaveFocus();
  await userEvent.tab();
  await expect.element(screen.getByRole('button', { name: 'More actions' })).toHaveFocus();
  await userEvent.keyboard('{Enter}');
  expect(onClick).toHaveBeenCalledTimes(1);
});

test('href without a title does not render a link', async () => {
  const screen = await render(<Card href="/flows/1">Body</Card>);
  expect(screen.container.querySelector('a')).toBeNull();
});

test('footer content is reachable with the keyboard', async () => {
  const onClick = vi.fn();
  const screen = await render(
    <Card title="Plain" footer={<Button onClick={onClick}>Edit variables</Button>} />,
  );
  await userEvent.tab();
  await expect.element(screen.getByRole('button', { name: 'Edit variables' })).toHaveFocus();
  await userEvent.keyboard(' ');
  expect(onClick).toHaveBeenCalledTimes(1);
});
