import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import { Heading } from '@nanostackorg/design-system';

test('keeps the level while changing the size', async () => {
  const screen = await render(
    <Heading level={2} size={3}>
      Delete flow?
    </Heading>,
  );
  await expect
    .element(screen.getByRole('heading', { level: 2, name: 'Delete flow?' }))
    .toHaveAttribute('data-size', '3');
});
