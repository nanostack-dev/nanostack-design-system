import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { DesignSystemProvider, IconButton, Tooltip } from '@nanostackorg/design-system';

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
