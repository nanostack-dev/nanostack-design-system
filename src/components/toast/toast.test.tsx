import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';

import { Button, DesignSystemProvider, useToast } from '@nanostackorg/design-system';

function Trigger({ onUndo }: { onUndo?: () => void }) {
  const toast = useToast();
  return (
    <Button
      onClick={() =>
        toast.show({
          title: 'Monitor paused',
          description: 'Checkout webhook',
          action: onUndo ? { label: 'Undo', onClick: onUndo } : undefined,
        })
      }
    >
      Pause
    </Button>
  );
}

test('shows a toast with its title and description', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <Trigger />
    </DesignSystemProvider>,
  );
  await screen.getByRole('button', { name: 'Pause' }).click();
  await expect.element(screen.getByText('Monitor paused')).toBeVisible();
  await expect.element(screen.getByText('Checkout webhook')).toBeVisible();
});

test('runs the action, which closes the toast', async () => {
  const onUndo = vi.fn();
  const screen = await render(
    <DesignSystemProvider>
      <Trigger onUndo={onUndo} />
    </DesignSystemProvider>,
  );
  await screen.getByRole('button', { name: 'Pause' }).click();
  await screen.getByRole('button', { name: 'Undo' }).click();
  expect(onUndo).toHaveBeenCalledOnce();
  await expect.element(screen.getByText('Monitor paused')).not.toBeInTheDocument();
});

test('can be dismissed', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <Trigger />
    </DesignSystemProvider>,
  );
  await screen.getByRole('button', { name: 'Pause' }).click();
  // The dismiss button is hidden from assistive tech until the region is hovered or focused.
  await screen.getByText('Monitor paused').hover();
  await screen.getByRole('button', { name: 'Dismiss' }).click();
  await expect.element(screen.getByText('Monitor paused')).not.toBeInTheDocument();
});
