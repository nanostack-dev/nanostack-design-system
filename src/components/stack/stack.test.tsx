import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import { Stack } from '@nanostackorg/design-system';

test('keeps list semantics when rendered as a list', async () => {
  const screen = await render(
    <Stack as="ul" aria-label="Steps">
      <li>Create intent</li>
      <li>Confirm intent</li>
    </Stack>,
  );
  await expect.element(screen.getByRole('list', { name: 'Steps' })).toBeInTheDocument();
  expect(screen.getByRole('listitem').elements()).toHaveLength(2);
});
