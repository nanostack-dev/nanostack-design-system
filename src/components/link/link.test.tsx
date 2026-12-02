import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';

import { DesignSystemProvider, Link } from '@nanostackorg/design-system';

test('renders the provider link component with the destination', async () => {
  const Router = vi.fn((props: { href: string }) => <a data-router="" {...props} />);
  const screen = await render(
    <DesignSystemProvider linkComponent={Router}>
      <Link href="/runs/run_2f9">Run 2f9</Link>
    </DesignSystemProvider>,
  );
  const link = screen.getByRole('link', { name: 'Run 2f9' });
  await expect.element(link).toHaveAttribute('href', '/runs/run_2f9');
  await expect.element(link).toHaveAttribute('data-router', '');
});

test('an internal link keeps the current tab', async () => {
  const screen = await render(<Link href="/flows">All flows</Link>);
  await expect
    .element(screen.getByRole('link', { name: 'All flows' }))
    .not.toHaveAttribute('target');
});

test('an external link opens a new tab safely and says so', async () => {
  const screen = await render(
    <Link href="https://docs.echopoint.dev/webhooks" external>
      Webhook guide
    </Link>,
  );
  const link = screen.getByRole('link', { name: 'Webhook guide (opens in a new tab)' });
  await expect.element(link).toHaveAttribute('target', '_blank');
  await expect.element(link).toHaveAttribute('rel', 'noopener noreferrer');
});
