// A label that ends in an ellipsis clips everything outside its line, letters included.
import { expect, test } from 'vitest';

import { Badge, Button, ButtonLink, SegmentedControl } from '@nanostackorg/design-system';

import { renderInTheme } from './render';

/** How far, in pixels, the letters of this text reach past the box that clips them. */
function clippedText(label: Element): number {
  const text = document.createRange();
  text.selectNodeContents(label);
  const letters = text.getBoundingClientRect();
  const box = label.getBoundingClientRect();
  return Math.max(box.top - letters.top, letters.bottom - box.bottom, 0);
}

const labels = {
  ...Object.fromEntries(
    (['sm', 'md', 'lg'] as const).flatMap((size) => [
      [`Button ${size}`, <Button size={size}>Copying</Button>],
      [
        `ButtonLink ${size}`,
        <ButtonLink size={size} href="/sign-up">
          Copying
        </ButtonLink>,
      ],
    ]),
  ),
  'Badge sm': <Badge size="sm">Copying</Badge>,
  'Badge md': <Badge>Copying</Badge>,
  SegmentedControl: (
    <SegmentedControl
      label="View"
      value="copying"
      onValueChange={() => {}}
      items={[{ value: 'copying', label: 'Copying' }]}
    />
  ),
};

test.each(Object.entries(labels))('%s shows the tails of g, p and y', async (_, element) => {
  const screen = await renderInTheme(element);
  await document.fonts.ready;
  expect(clippedText(screen.getByText('Copying').element())).toBe(0);
});
