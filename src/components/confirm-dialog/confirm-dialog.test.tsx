import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { Button, ConfirmDialog, DesignSystemProvider } from '@nanostackorg/design-system';

test('confirms and closes', async () => {
  const onConfirm = vi.fn();
  const screen = await render(
    <DesignSystemProvider>
      <ConfirmDialog
        trigger={<Button>Delete</Button>}
        title="Delete flow?"
        description="Gone for good."
        confirmLabel="Delete flow"
        onConfirm={onConfirm}
      />
    </DesignSystemProvider>,
  );
  await screen.getByRole('button', { name: 'Delete' }).click();
  await expect.element(screen.getByRole('alertdialog', { name: 'Delete flow?' })).toBeVisible();
  await screen.getByRole('button', { name: 'Delete flow' }).click();
  expect(onConfirm).toHaveBeenCalledOnce();
  await expect.element(screen.getByRole('alertdialog')).not.toBeInTheDocument();
});

test('blocks the action until the confirmation text is typed', async () => {
  const onConfirm = vi.fn();
  const screen = await render(
    <DesignSystemProvider>
      <ConfirmDialog
        open
        title="Delete workspace?"
        description="Everything goes."
        confirmLabel="Delete workspace"
        confirmationText="payments"
        onConfirm={onConfirm}
      />
    </DesignSystemProvider>,
  );
  const confirm = screen.getByRole('button', { name: 'Delete workspace' });
  await expect.element(confirm).toBeDisabled();
  await userEvent.type(
    screen.getByRole('textbox', { name: /Type payments to confirm/ }),
    'payments',
  );
  await expect.element(confirm).toBeEnabled();
});

test('stays open while the action runs', async () => {
  let finish = () => {};
  const screen = await render(
    <DesignSystemProvider>
      <ConfirmDialog
        open
        title="Revoke key?"
        description="Calls fail at once."
        confirmLabel="Revoke key"
        onConfirm={() => new Promise<void>((resolve) => (finish = resolve))}
      />
    </DesignSystemProvider>,
  );
  await screen.getByRole('button', { name: 'Revoke key' }).click();
  await expect
    .element(screen.getByRole('button', { name: 'Revoke key' }))
    .toHaveAttribute('aria-busy', 'true');
  await userEvent.keyboard('{Escape}');
  await expect.element(screen.getByRole('alertdialog')).toBeVisible();
  finish();
});
