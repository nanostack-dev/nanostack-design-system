import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import { Skeleton } from '@nanostackorg/design-system';

test('every shape is hidden from assistive technology', async () => {
  const screen = await render(
    <div aria-busy="true">
      <Skeleton />
      <Skeleton shape="rect" />
      <Skeleton shape="circle" />
    </div>,
  );
  const hidden = screen.container.querySelectorAll('[aria-hidden="true"]');
  expect(hidden.length).toBe(3);
  expect(screen.container.firstElementChild?.getAttribute('aria-busy')).toBe('true');
});

test('text renders one block per line with a shorter last line', async () => {
  const screen = await render(<Skeleton lines={3} />);
  const lines = screen.container.querySelectorAll('.ns-skeleton');
  expect(lines.length).toBe(3);
  expect(lines[2]?.hasAttribute('data-last')).toBe(true);
  expect(lines[0]?.hasAttribute('data-last')).toBe(false);
});

test('a single line is not shortened and lines below 1 still render one', async () => {
  const screen = await render(<Skeleton lines={0} />);
  const lines = screen.container.querySelectorAll('.ns-skeleton');
  expect(lines.length).toBe(1);
  expect(lines[0]?.hasAttribute('data-last')).toBe(false);
});

test('shape, size and height reach the element as data attributes', async () => {
  const screen = await render(
    <>
      <Skeleton shape="circle" size="lg" />
      <Skeleton shape="rect" height="xl" width="1/2" />
    </>,
  );
  expect(screen.container.querySelector('[data-shape="circle"]')?.getAttribute('data-size')).toBe(
    'lg',
  );
  const rect = screen.container.querySelector('[data-shape="rect"]');
  expect(rect?.getAttribute('data-height')).toBe('xl');
  expect(rect?.getAttribute('data-width')).toBe('1/2');
});
