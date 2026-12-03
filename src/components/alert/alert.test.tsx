import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { Alert, Button } from '@nanostackorg/design-system';

test('is a polite status by default and shows title and description', async () => {
  const screen = await render(<Alert title="Monitor paused">No runner is online.</Alert>);
  const alert = screen.getByRole('status');
  await expect.element(alert).toHaveTextContent('Monitor paused');
  await expect.element(alert).toHaveTextContent('No runner is online.');
});

test('live assertive uses role alert and live off has no live role', async () => {
  const screen = await render(
    <>
      <Alert tone="critical" live="assertive" title="Run failed" />
      <Alert live="off" title="Plain" data-testid="plain" />
    </>,
  );
  await expect.element(screen.getByRole('alert')).toHaveTextContent('Run failed');
  await expect.element(screen.getByTestId('plain')).not.toHaveAttribute('role');
});

test('the icon is hidden from assistive technology', async () => {
  const screen = await render(<Alert tone="success" title="Webhook verified" />);
  expect(screen.container.querySelector('.ns-alert-icon')?.getAttribute('aria-hidden')).toBe(
    'true',
  );
});

test('dismiss is a named button reachable with the keyboard', async () => {
  const onDismiss = vi.fn();
  const screen = await render(
    <Alert
      title="Key expires soon"
      action={<Button size="sm">Rotate key</Button>}
      onDismiss={onDismiss}
    />,
  );
  await userEvent.tab();
  await expect.element(screen.getByRole('button', { name: 'Rotate key' })).toHaveFocus();
  await userEvent.tab();
  await expect.element(screen.getByRole('button', { name: 'Dismiss' })).toHaveFocus();
  await userEvent.keyboard('{Enter}');
  expect(onDismiss).toHaveBeenCalledTimes(1);
});

test('has no close button without onDismiss', async () => {
  const screen = await render(<Alert title="Draft saved" />);
  expect(screen.container.querySelector('button')).toBeNull();
});
