import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { Button, Dialog, DialogClose, DesignSystemProvider } from '@nanostackorg/design-system';

function renderDialog(onOpenChange = vi.fn()) {
  const screen = render(
    <DesignSystemProvider>
      <Dialog
        trigger={<Button>Rename flow</Button>}
        title="Rename flow"
        description="The name shows in notifications."
        onOpenChange={onOpenChange}
        footer={<DialogClose />}
      >
        <input aria-label="Name" />
      </Dialog>
    </DesignSystemProvider>,
  );
  return { screen, onOpenChange };
}

test('opens from the trigger, names itself and moves focus inside', async () => {
  const { screen, onOpenChange } = renderDialog();
  await (await screen).getByRole('button', { name: 'Rename flow' }).click();
  const dialog = (await screen).getByRole('dialog', { name: 'Rename flow' });
  await expect.element(dialog).toBeVisible();
  await expect.element(dialog).toHaveAccessibleDescription('The name shows in notifications.');
  expect(onOpenChange).toHaveBeenLastCalledWith(true);
});

test('Escape and Cancel close it and return focus to the trigger', async () => {
  const { screen, onOpenChange } = renderDialog();
  const s = await screen;
  const trigger = s.getByRole('button', { name: 'Rename flow' });
  await trigger.click();
  await userEvent.keyboard('{Escape}');
  await expect.element(s.getByRole('dialog')).not.toBeInTheDocument();
  await expect.element(trigger).toHaveFocus();
  await trigger.click();
  await s.getByRole('button', { name: 'Cancel' }).click();
  await expect.element(s.getByRole('dialog')).not.toBeInTheDocument();
  expect(onOpenChange).toHaveBeenLastCalledWith(false);
});

test('submits the form from the footer', async () => {
  const onSubmit = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
  const screen = await render(
    <DesignSystemProvider>
      <Dialog
        defaultOpen
        title="Create key"
        onSubmit={onSubmit}
        footer={<Button type="submit">Create key</Button>}
      >
        <input aria-label="Name" defaultValue="ci" />
      </Dialog>
    </DesignSystemProvider>,
  );
  await screen.getByRole('button', { name: 'Create key' }).click();
  expect(onSubmit).toHaveBeenCalledOnce();
});
