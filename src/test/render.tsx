import axe from 'axe-core';
import type { ReactNode } from 'react';
import { render } from 'vitest-browser-react';

import { DesignSystemProvider, type Contrast, type ThemeName } from '../provider';

export interface ThemeCase {
  name: string;
  theme: Exclude<ThemeName, 'system'>;
  contrast: Contrast;
}

/** The four themes every example is checked in. */
export const THEMES: ThemeCase[] = [
  { name: 'light', theme: 'light', contrast: 'standard' },
  { name: 'dark', theme: 'dark', contrast: 'standard' },
  { name: 'light-contrast', theme: 'light', contrast: 'more' },
  { name: 'dark-contrast', theme: 'dark', contrast: 'more' },
];

export function renderInTheme(ui: ReactNode, theme: ThemeCase = THEMES[0]!) {
  return render(
    <DesignSystemProvider theme={theme.theme} contrast={theme.contrast}>
      {ui}
    </DesignSystemProvider>,
  );
}

/** The axe violations under `node`, one readable line each. */
export async function violations(node: Element) {
  const result = await axe.run(node, {
    resultTypes: ['violations'],
    rules: {
      // Tests render fragments, not pages.
      region: { enabled: false },
      'landmark-one-main': { enabled: false },
      'page-has-heading-one': { enabled: false },
      'heading-order': { enabled: false },
    },
  });
  return result.violations.map(
    (violation) =>
      `${violation.id}: ${violation.help}\n` +
      violation.nodes
        .map((node) => `  ${node.target.join(' ')} ${node.failureSummary ?? ''}`)
        .join('\n'),
  );
}
