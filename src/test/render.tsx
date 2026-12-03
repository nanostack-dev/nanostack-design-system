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
