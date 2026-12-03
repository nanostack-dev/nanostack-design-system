import { Check, Copy, Warning } from '@phosphor-icons/react';
import { useEffect, useRef, useState } from 'react';

import type { NoStyleProps } from '../../lib/types';
import { IconButton } from '../button/button';

export interface CopyButtonProps extends NoStyleProps {
  /** The text written to the clipboard. */
  value: string;
  /**
   * Accessible name of the button. Name what is copied when several buttons share a view: "Copy webhook URL".
   * @default 'Copy'
   */
  label?: string;
  /**
   * Height. Follows the density of the provider.
   * @default 'md'
   */
  size?: 'sm' | 'md';
  /**
   * Visual weight: `ghost` inside tables and code blocks, `outline` next to an input.
   * @default 'ghost'
   */
  variant?: 'ghost' | 'outline';
  /** Called after the value reached the clipboard. */
  onCopy?: (value: string) => void;
}

const FEEDBACK_MS = 2000;

/** An icon button that copies a value and confirms it, or reports the failure, with an icon and an announcement. */
export function CopyButton({
  value,
  label = 'Copy',
  size = 'md',
  variant = 'ghost',
  onCopy,
}: CopyButtonProps) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copied = state === 'copied';
  const failed = state === 'failed';
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let next: 'copied' | 'failed' = 'copied';
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      next = 'failed';
    }
    setState(next);
    if (next === 'copied') onCopy?.(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('idle'), FEEDBACK_MS);
  }

  return (
    <span
      className="ns-copy-button"
      data-copied={copied || undefined}
      data-failed={failed || undefined}
    >
      <IconButton
        icon={copied ? <Check weight="bold" /> : failed ? <Warning weight="bold" /> : <Copy />}
        label={failed ? 'Copy failed' : label}
        size={size}
        variant={variant}
        onClick={() => void copy()}
      />
      <span className="ns-visually-hidden" role="status">
        {copied ? 'Copied' : failed ? 'Copy failed' : ''}
      </span>
    </span>
  );
}
