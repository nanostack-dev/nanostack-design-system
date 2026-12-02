import { useEffect } from 'react';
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

test('useToast is stable: an effect that depends on it and shows a toast runs once', async () => {
  const runs = vi.fn();
  function Notifier() {
    const toast = useToast();
    useEffect(() => {
      runs();
      toast.show({ title: 'Connected' });
    }, [toast]);
    return null;
  }
  const screen = await render(
    <DesignSystemProvider>
      <Notifier />
    </DesignSystemProvider>,
  );
  await expect.element(screen.getByText('Connected')).toBeVisible();
  await new Promise((resolve) => setTimeout(resolve, 100));
  expect(runs).toHaveBeenCalledOnce();
});

test('the action of a promise toast closes that toast', async () => {
  const onUndo = vi.fn();
  function Runner() {
    const toast = useToast();
    return (
      <Button
        onClick={() =>
          void toast.promise(Promise.resolve('ok'), {
            loading: { title: 'Saving' },
            success: { title: 'Saved', action: { label: 'Undo', onClick: onUndo } },
            error: { title: 'Failed' },
          })
        }
      >
        Save
      </Button>
    );
  }
  const screen = await render(
    <DesignSystemProvider>
      <Runner />
    </DesignSystemProvider>,
  );
  await screen.getByRole('button', { name: 'Save' }).click();
  await expect.element(screen.getByText('Saved')).toBeVisible();
  await screen.getByRole('button', { name: 'Undo' }).click();
  expect(onUndo).toHaveBeenCalledOnce();
  await expect.element(screen.getByText('Saved')).not.toBeInTheDocument();
});
