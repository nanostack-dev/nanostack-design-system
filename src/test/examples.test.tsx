// Renders every example of every component in the four themes and runs axe on it.
// Examples are the single source for the website and this suite.
import type { ComponentType } from 'react';
import { describe, expect, test } from 'vitest';

import { renderInTheme, THEMES, violations } from './render';

const modules = import.meta.glob<{ default: ComponentType }>('../components/*/examples/*.tsx', {
  eager: true,
});

const examples = Object.entries(modules).map(([path, module]) => {
  const [, slug, file] = /components\/([^/]+)\/examples\/([^/]+)\.tsx$/.exec(path) ?? [];
  return { id: `${slug}/${file}`, Example: module.default };
});

for (const theme of THEMES) {
  describe(`examples in ${theme.name}`, () => {
    test.each(examples)('$id has no axe violations', async ({ Example }) => {
      const screen = await renderInTheme(<Example />, theme);
      await document.fonts.ready;
      // Let enter animations settle so contrast is measured on final colours.
      await new Promise((resolve) => setTimeout(resolve, 0));
      expect(await violations(screen.container)).toEqual([]);
    });
  });
}
