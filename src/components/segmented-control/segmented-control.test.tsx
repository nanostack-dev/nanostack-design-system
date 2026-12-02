import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { SegmentedControl } from '@nanostackorg/design-system';

const ranges = [
  { value: '24h', label: '24h' },
  { value: '7d', label: '7d' },
  { value: '30d', label: '30d' },
];

test('is a named group with the first item selected by default', async () => {
  const screen = await render(<SegmentedControl label="Time range" items={ranges} />);
  await expect.element(screen.getByRole('group', { name: 'Time range' })).toBeVisible();
  await expect
    .element(screen.getByRole('button', { name: '24h' }))
    .toHaveAttribute('aria-pressed', 'true');
  await expect
    .element(screen.getByRole('button', { name: '7d' }))
    .toHaveAttribute('aria-pressed', 'false');
});

test('arrow keys move focus and Space selects', async () => {
  const onValueChange = vi.fn();
  const screen = await render(
    <SegmentedControl label="Time range" items={ranges} onValueChange={onValueChange} />,
  );
  await userEvent.tab();
  await expect.element(screen.getByRole('button', { name: '24h' })).toHaveFocus();
  await userEvent.keyboard('{ArrowRight}');
  await expect.element(screen.getByRole('button', { name: '7d' })).toHaveFocus();
  await userEvent.keyboard(' ');
  expect(onValueChange).toHaveBeenLastCalledWith('7d');
  await expect
    .element(screen.getByRole('button', { name: '7d' }))
    .toHaveAttribute('aria-pressed', 'true');
  await expect
    .element(screen.getByRole('button', { name: '24h' }))
    .toHaveAttribute('aria-pressed', 'false');
});

test('pressing the selected item keeps it selected', async () => {
  const onValueChange = vi.fn();
  const screen = await render(
    <SegmentedControl
      label="Time range"
      items={ranges}
      defaultValue="7d"
      onValueChange={onValueChange}
    />,
  );
  await screen.getByRole('button', { name: '7d' }).click();
  expect(onValueChange).not.toHaveBeenCalled();
  await expect
    .element(screen.getByRole('button', { name: '7d' }))
    .toHaveAttribute('aria-pressed', 'true');
});

test('a controlled value wins until the parent changes it', async () => {
  const onValueChange = vi.fn();
  const screen = await render(
    <SegmentedControl
      label="Time range"
      items={ranges}
      value="30d"
      onValueChange={onValueChange}
    />,
  );
  await screen.getByRole('button', { name: '7d' }).click();
  expect(onValueChange).toHaveBeenCalledWith('7d');
  await expect
    .element(screen.getByRole('button', { name: '30d' }))
    .toHaveAttribute('aria-pressed', 'true');
});

test('icon-only items are named by their label and disabled items cannot be pressed', async () => {
  const onValueChange = vi.fn();
  const screen = await render(
    <SegmentedControl
      label="View mode"
      onValueChange={onValueChange}
      items={[
        { value: 'table', label: 'Table', icon: <svg />, iconOnly: true },
        { value: 'board', label: 'Board', icon: <svg />, iconOnly: true },
        { value: 'graph', label: 'Graph', icon: <svg />, iconOnly: true, disabled: true },
      ]}
    />,
  );
  await expect.element(screen.getByRole('button', { name: 'Board' })).toBeVisible();
  await expect.element(screen.getByRole('button', { name: 'Graph' })).toBeDisabled();
});
