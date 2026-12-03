import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import { __Name__ } from '@nanostackorg/design-system';

test('renders its content', async () => {
  const screen = await render(<__Name__>Checkout webhook</__Name__>);
  await expect.element(screen.getByText('Checkout webhook')).toBeInTheDocument();
});
