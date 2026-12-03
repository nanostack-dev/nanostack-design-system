import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import { Text } from '@nanostackorg/design-system';

test('renders a label connected to a control', async () => {
  const screen = await render(
    <>
      <Text as="label" htmlFor="name">
        Name
      </Text>
      <input id="name" />
    </>,
  );
  await expect.element(screen.getByLabelText('Name')).toBeInTheDocument();
});
