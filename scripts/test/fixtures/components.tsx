// Fixture for scripts/test/check-components.test.mjs: components with closed and open props.
import type { ReactNode } from 'react';

import type { ClosedProps, NoStyleProps } from '../../../src/lib/types.ts';

export function Closed(_props: ClosedProps<'div', { children?: ReactNode }>) {
  return null;
}

export function ClosedOwn(_props: NoStyleProps & { label: string }) {
  return null;
}

export function OpenClass(_props: { className?: string; children?: ReactNode }) {
  return null;
}

export function OpenStyle(_props: { style?: Record<string, string> }) {
  return null;
}

export function OpenNative(_props: React.ComponentProps<'div'>) {
  return null;
}

export function useThing() {
  return 1;
}
