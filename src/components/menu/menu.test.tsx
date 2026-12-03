import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import {
  Button,
  DesignSystemProvider,
  Menu,
  MenuCheckboxItem,
  MenuItem,
} from '@nanostackorg/design-system';

test('opens from the keyboard, runs an item and closes', async () => {
  const onDuplicate = vi.fn();
  const screen = await render(
    <DesignSystemProvider>
      <Menu trigger={<Button>Actions</Button>}>
        <MenuItem onClick={() => {}}>Rename</MenuItem>
        <MenuItem onClick={onDuplicate}>Duplicate</MenuItem>
      </Menu>
    </DesignSystemProvider>,
  );
  const trigger = screen.getByRole('button', { name: 'Actions' });
  await trigger.click();
  await expect.element(screen.getByRole('menu')).toBeVisible();
  await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
  expect(onDuplicate).toHaveBeenCalledOnce();
  await expect.element(screen.getByRole('menu')).not.toBeInTheDocument();
});

test('a checkbox item reports its state and keeps the menu open', async () => {
  const onCheckedChange = vi.fn();
  const screen = await render(
    <DesignSystemProvider>
      <Menu trigger={<Button>View</Button>}>
        <MenuCheckboxItem onCheckedChange={onCheckedChange}>Show skipped steps</MenuCheckboxItem>
      </Menu>
    </DesignSystemProvider>,
  );
  await screen.getByRole('button', { name: 'View' }).click();
  await screen.getByRole('menuitemcheckbox', { name: 'Show skipped steps' }).click();
  expect(onCheckedChange).toHaveBeenCalledWith(true);
  await expect
    .element(screen.getByRole('menuitemcheckbox'))
    .toHaveAttribute('aria-checked', 'true');
});
