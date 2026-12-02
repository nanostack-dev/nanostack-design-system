import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import { Stat } from '@nanostackorg/design-system';

test('pairs the label with the value in a description list', async () => {
  const screen = await render(
    <Stat label="Success rate" value="99.2%" change="-1%" trend="negative" />,
  );
  await expect.element(screen.getByRole('term')).toHaveTextContent('Success rate');
  await expect.element(screen.getByText('-1%')).toHaveAttribute('data-trend', 'negative');
});
