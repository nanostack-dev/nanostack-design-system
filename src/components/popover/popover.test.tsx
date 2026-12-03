import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { Button, DesignSystemProvider, Popover, PopoverClose } from '@nanostackorg/design-system';

test('opens, is named by its title, and closes with Escape', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <Popover trigger={<Button>Retry policy</Button>} title="Retry policy">
        <PopoverClose>
          <Button>Apply</Button>
        </PopoverClose>
      </Popover>
    </DesignSystemProvider>,
  );
  const trigger = screen.getByRole('button', { name: 'Retry policy' });
  await trigger.click();
  await expect.element(screen.getByRole('dialog', { name: 'Retry policy' })).toBeVisible();
  await expect.element(trigger).toHaveAttribute('aria-expanded', 'true');
  await userEvent.keyboard('{Escape}');
  await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument();
  await trigger.click();
  await screen.getByRole('button', { name: 'Apply' }).click();
  await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument();
});
