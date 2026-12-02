import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import { Kbd } from '@nanostackorg/design-system';

test('reads the shortcut once from the label', async () => {
  const screen = await render(<Kbd keys={['⌘', 'K']} label="Command K" />);
  await expect.element(screen.getByText('Command K')).toBeInTheDocument();
});
