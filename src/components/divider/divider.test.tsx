import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import { Divider } from '@nanostackorg/design-system';

test('exposes its orientation', async () => {
  const screen = await render(<Divider orientation="vertical" />);
  await expect
    .element(screen.getByRole('separator'))
    .toHaveAttribute('aria-orientation', 'vertical');
});
