import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import { Spinner } from '@nanostackorg/design-system';

test('announces itself as a status with its label', async () => {
  const screen = await render(<Spinner label="Loading runs" />);
  await expect.element(screen.getByRole('status', { name: 'Loading runs' })).toBeInTheDocument();
});

test('is hidden from assistive technology with an empty label', async () => {
  const screen = await render(<Spinner label="" />);
  expect(screen.container.querySelector('[role="status"]')).toBeNull();
  expect(screen.container.querySelector('.ns-spinner')?.getAttribute('aria-hidden')).toBe('true');
});
