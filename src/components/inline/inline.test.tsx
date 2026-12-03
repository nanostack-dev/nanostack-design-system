import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import { Inline } from '@nanostackorg/design-system';

test('wraps by default and can stay on one line', async () => {
  const screen = await render(
    <>
      <Inline aria-label="wrapping">a</Inline>
      <Inline aria-label="single" wrap={false}>
        b
      </Inline>
    </>,
  );
  const [wrapping, single] = screen.container.querySelectorAll('.ns-inline');
  expect(getComputedStyle(wrapping!).flexWrap).toBe('wrap');
  expect(getComputedStyle(single!).flexWrap).toBe('nowrap');
});
