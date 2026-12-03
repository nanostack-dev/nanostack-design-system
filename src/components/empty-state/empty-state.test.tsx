import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { Button, EmptyState } from '@nanostackorg/design-system';

test('the title is a heading at the requested level and the description follows', async () => {
  const screen = await render(
    <EmptyState title="No flows yet" description="Create one to run it." headingLevel={2} />,
  );
  await expect
    .element(screen.getByRole('heading', { level: 2, name: 'No flows yet' }))
    .toBeVisible();
  await expect.element(screen.getByText('Create one to run it.')).toBeVisible();
});

test('the icon is hidden from assistive technology', async () => {
  const screen = await render(<EmptyState icon={<svg />} title="No flows yet" />);
  expect(screen.container.querySelector('.ns-empty-state-icon')?.getAttribute('aria-hidden')).toBe(
    'true',
  );
});

test('actions are reached in order with the keyboard and fire their handlers', async () => {
  const onClear = vi.fn();
  const onCancel = vi.fn();
  const screen = await render(
    <EmptyState
      title="No runs match these filters"
      actions={
        <>
          <Button onClick={onClear}>Clear filters</Button>
          <Button onClick={onCancel}>Cancel</Button>
        </>
      }
    />,
  );
  await userEvent.tab();
  await expect.element(screen.getByRole('button', { name: 'Clear filters' })).toHaveFocus();
  await userEvent.keyboard('{Enter}');
  await userEvent.tab();
  await userEvent.keyboard('{Enter}');
  expect(onClear).toHaveBeenCalledTimes(1);
  expect(onCancel).toHaveBeenCalledTimes(1);
});

test('size reaches the element', async () => {
  const screen = await render(<EmptyState size="sm" title="No API keys" />);
  expect(screen.container.querySelector('.ns-empty-state')?.getAttribute('data-size')).toBe('sm');
});
