import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import { Code } from '@nanostackorg/design-system';

test('renders a code element', async () => {
  const screen = await render(<Code>run_id</Code>);
  await expect.element(screen.getByText('run_id')).toHaveProperty('tagName', 'CODE');
});
