import { createRef } from 'react';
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

test('passes ref, id, onBlur and aria-describedby to the group', async () => {
  const ref = createRef<HTMLDivElement>();
  const onBlur = vi.fn();
  const screen = await render(
    <>
      <SegmentedControl
        ref={ref}
        id="range"
        label="Time range"
        items={ranges}
        aria-describedby="hint"
        onBlur={onBlur}
      />
      <p id="hint">External hint.</p>
    </>,
  );
  const group = screen.getByRole('group', { name: 'Time range' });
  await expect.element(group).toHaveAttribute('id', 'range');
  expect(ref.current).toBe(group.element());
  await expect.element(group).toHaveAccessibleDescription('External hint.');
  await userEvent.tab();
  await userEvent.tab();
  expect(onBlur).toHaveBeenCalled();
});

test('a text item can carry a longer accessible name than its visible label', async () => {
  const screen = await render(
    <SegmentedControl
      label="Time range"
      items={[
        { value: '24h', label: '24h', 'aria-label': 'Last 24 hours' },
        { value: '7d', label: '7d', 'aria-label': 'Last 7 days' },
        { value: '30d', label: '30d' },
      ]}
    />,
  );
  const day = screen.getByRole('button', { name: 'Last 24 hours' });
  await expect.element(day).toHaveAttribute('aria-pressed', 'true');
  await expect.element(day).toHaveTextContent('24h');
  await expect.element(day).toHaveAttribute('title', 'Last 24 hours');
  await expect.element(screen.getByRole('button', { name: 'Last 7 days' })).toBeVisible();
  await expect.element(screen.getByRole('button', { name: '30d' })).toBeVisible();
});
