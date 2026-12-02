import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import { Progress } from '@nanostackorg/design-system';

test('is a progressbar named by its label with the value', async () => {
  const screen = await render(<Progress label="Importing runs" value={62} />);
  const bar = screen.getByRole('progressbar', { name: 'Importing runs' });
  await expect.element(bar).toHaveAttribute('aria-valuenow', '62');
  await expect.element(bar).toHaveAttribute('aria-valuemax', '100');
  await expect.element(bar).toHaveAttribute('aria-valuetext', '62%');
  await expect.element(screen.getByText('62%')).toBeVisible();
});

test('valueLabel text is shown and read', async () => {
  const screen = await render(
    <Progress
      label="Importing runs"
      value={4200}
      max={12000}
      valueLabel={(value, max) => `${value} of ${max} runs`}
    />,
  );
  await expect
    .element(screen.getByRole('progressbar'))
    .toHaveAttribute('aria-valuetext', '4200 of 12000 runs');
  await expect.element(screen.getByText('4200 of 12000 runs')).toBeVisible();
});

test('a null value is indeterminate with no number', async () => {
  const screen = await render(<Progress label="Waiting for a runner" value={null} />);
  const bar = screen.getByRole('progressbar', { name: 'Waiting for a runner' });
  await expect.element(bar).not.toHaveAttribute('aria-valuenow');
  expect(screen.container.querySelector('.ns-progress-value')).toBeNull();
});

test('labelHidden keeps the accessible name but hides the text', async () => {
  const screen = await render(<Progress label="Exporting report" labelHidden value={30} />);
  await expect
    .element(screen.getByRole('progressbar', { name: 'Exporting report' }))
    .toBeInTheDocument();
  expect(
    screen.container.querySelector('.ns-progress-label')?.classList.contains('ns-visually-hidden'),
  ).toBe(true);
});
