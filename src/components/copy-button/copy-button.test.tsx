import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { CopyButton } from '@nanostackorg/design-system';

const writeText = vi.fn(() => Promise.resolve());

beforeEach(() => {
  writeText.mockClear();
  vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

test('copies the value and announces it, from the keyboard', async () => {
  const onCopy = vi.fn();
  const screen = await render(
    <CopyButton value="whsec_9f2a" label="Copy signing secret" onCopy={onCopy} />,
  );
  await userEvent.tab();
  await userEvent.keyboard('{Enter}');
  expect(writeText).toHaveBeenCalledWith('whsec_9f2a');
  expect(onCopy).toHaveBeenCalledWith('whsec_9f2a');
  await expect.element(screen.getByRole('status')).toHaveTextContent('Copied');
  await expect
    .element(screen.getByRole('button', { name: 'Copy signing secret' }))
    .toBeInTheDocument();
});

test('defaults the label to Copy', async () => {
  const screen = await render(<CopyButton value="run_2f9" />);
  await expect.element(screen.getByRole('button', { name: 'Copy' })).toBeInTheDocument();
});

test('the confirmation goes away after two seconds', async () => {
  const screen = await render(<CopyButton value="run_2f9" />);
  await screen.getByRole('button', { name: 'Copy' }).click();
  await expect.element(screen.getByRole('status')).toHaveTextContent('Copied');
  await expect
    .poll(() => screen.getByRole('status').element().textContent, { timeout: 3500 })
    .toBe('');
});

test('reports a failure when the clipboard refuses', async () => {
  writeText.mockRejectedValueOnce(new Error('denied'));
  const onCopy = vi.fn();
  const screen = await render(<CopyButton value="run_2f9" onCopy={onCopy} />);
  await screen.getByRole('button', { name: 'Copy' }).click();
  expect(onCopy).not.toHaveBeenCalled();
  await expect.element(screen.getByRole('status')).toHaveTextContent('Copy failed');
  await expect.element(screen.getByRole('button', { name: 'Copy failed' })).toBeVisible();
});
