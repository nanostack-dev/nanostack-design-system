import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import { Box } from '@nanostackorg/design-system';

test('renders the requested element with its label', async () => {
  const screen = await render(
    <Box as="section" aria-label="Usage">
      Content
    </Box>,
  );
  await expect.element(screen.getByRole('region', { name: 'Usage' })).toBeInTheDocument();
});
