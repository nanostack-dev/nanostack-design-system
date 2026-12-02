import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import {
  DesignSystemProvider,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
} from '@nanostackorg/design-system';

test('shows on keyboard focus and hides on Escape', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <Tooltip content="Copy run ID">
        <IconButton icon={<span />} label="Copy" />
      </Tooltip>
    </DesignSystemProvider>,
  );
  await userEvent.tab();
  await expect.element(screen.getByText('Copy run ID')).toBeVisible();
  await userEvent.keyboard('{Escape}');
  await expect.element(screen.getByText('Copy run ID')).not.toBeInTheDocument();
});

test('composes as the trigger of a Menu: the menu opens and the tooltip still shows', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <Menu
        trigger={
          <Tooltip content="More actions">
            <IconButton icon={<span />} label="More" />
          </Tooltip>
        }
      >
        <MenuItem onClick={() => {}}>Rename</MenuItem>
      </Menu>
    </DesignSystemProvider>,
  );
  await userEvent.tab();
  await expect.element(screen.getByText('More actions')).toBeVisible();
  await userEvent.keyboard('{Escape}');
  await screen.getByRole('button', { name: 'More' }).click();
  await expect.element(screen.getByRole('menu')).toBeVisible();
  await expect
    .element(screen.getByRole('button', { name: 'More' }))
    .toHaveAttribute('aria-expanded', 'true');
});
