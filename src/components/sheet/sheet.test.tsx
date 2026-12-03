import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { Button, DesignSystemProvider, Sheet } from '@nanostackorg/design-system';

function renderSheet(onOpenChange = vi.fn()) {
  return render(
    <DesignSystemProvider>
      <Sheet
        trigger={<Button>Inspect run</Button>}
        title="Run 2f9a41"
        description="Passed in 6.4 s"
        onOpenChange={onOpenChange}
        footer={
          <Button variant="solid" tone="accent">
            Re-run flow
          </Button>
        }
      >
        <input aria-label="Note" />
      </Sheet>
    </DesignSystemProvider>,
  );
}

test('opens from the trigger, names itself and moves focus inside', async () => {
  const onOpenChange = vi.fn();
  const screen = await renderSheet(onOpenChange);
  await screen.getByRole('button', { name: 'Inspect run' }).click();
  const dialog = screen.getByRole('dialog', { name: 'Run 2f9a41' });
  await expect.element(dialog).toBeVisible();
  await expect.element(dialog).toHaveAccessibleDescription('Passed in 6.4 s');
  expect(onOpenChange).toHaveBeenLastCalledWith(true);
  await expect.element(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
});

test('Escape closes it and returns focus to the trigger', async () => {
  const screen = await renderSheet();
  const trigger = screen.getByRole('button', { name: 'Inspect run' });
  await trigger.click();
  await userEvent.keyboard('{Escape}');
  await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument();
  await expect.element(trigger).toHaveFocus();
});

test('the close button closes it', async () => {
  const onOpenChange = vi.fn();
  const screen = await renderSheet(onOpenChange);
  await screen.getByRole('button', { name: 'Inspect run' }).click();
  await screen.getByRole('button', { name: 'Close' }).click();
  await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument();
  expect(onOpenChange).toHaveBeenLastCalledWith(false);
});

test('can be controlled from outside', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <Sheet open title="Delivery d_81" onOpenChange={vi.fn()}>
        <p>Responded 502</p>
      </Sheet>
    </DesignSystemProvider>,
  );
  await expect.element(screen.getByRole('dialog', { name: 'Delivery d_81' })).toBeVisible();
});

test('a non-modal sheet keeps the page usable and ignores clicks outside', async () => {
  const onRowClick = vi.fn();
  const screen = await render(
    <DesignSystemProvider>
      <button onClick={onRowClick}>Open run 8c1d07</button>
      <Sheet defaultOpen modal={false} title="Run 2f9a41">
        <p>Passed</p>
      </Sheet>
    </DesignSystemProvider>,
  );
  await screen.getByRole('button', { name: 'Open run 8c1d07' }).click();
  expect(onRowClick).toHaveBeenCalledOnce();
  await expect.element(screen.getByRole('dialog', { name: 'Run 2f9a41' })).toBeVisible();
  await userEvent.keyboard('{Escape}');
  await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument();
});
