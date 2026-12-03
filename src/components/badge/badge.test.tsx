import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import { Badge } from '@nanostackorg/design-system';

test('exposes the label and hides the dot', async () => {
  const screen = await render(
    <Badge tone="critical" dot>
      Failing
    </Badge>,
  );
  await expect.element(screen.getByText('Failing')).toBeVisible();
  expect(screen.container.querySelector('.ns-badge-dot')?.getAttribute('aria-hidden')).toBe('true');
});
