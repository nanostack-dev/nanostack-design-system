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

test('keeps the dialog open and shows the error when the action rejects', async () => {
  const onError = vi.fn();
  const failure = new Error('Key is still used by 2 monitors');
  const screen = await render(
    <DesignSystemProvider>
      <ConfirmDialog
        open
        title="Revoke key?"
        description="Calls fail at once."
        confirmLabel="Revoke key"
        onConfirm={() => Promise.reject(failure)}
        onError={onError}
      />
    </DesignSystemProvider>,
  );
  await screen.getByRole('button', { name: 'Revoke key' }).click();
  await expect
    .element(screen.getByRole('alert'))
    .toHaveTextContent('Key is still used by 2 monitors');
  expect(onError).toHaveBeenCalledWith(failure);
  await expect.element(screen.getByRole('alertdialog')).toBeVisible();
  await expect
    .element(screen.getByRole('button', { name: 'Revoke key' }))
    .not.toHaveAttribute('aria-busy', 'true');
});

test('awaits any thenable before closing', async () => {
  let finish = () => {};
  const thenable = { then: (resolve: () => void) => void (finish = resolve) };
  const screen = await render(
    <DesignSystemProvider>
      <ConfirmDialog
        trigger={<Button>Revoke</Button>}
        title="Revoke key?"
        description="Calls fail at once."
        confirmLabel="Revoke key"
        onConfirm={() => thenable as unknown as PromiseLike<void>}
      />
    </DesignSystemProvider>,
  );
  await screen.getByRole('button', { name: 'Revoke', exact: true }).click();
  await screen.getByRole('button', { name: 'Revoke key' }).click();
  await expect.element(screen.getByRole('alertdialog')).toBeVisible();
  finish();
  await expect.element(screen.getByRole('alertdialog')).not.toBeInTheDocument();
});
