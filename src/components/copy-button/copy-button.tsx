import { Check, Copy } from '@phosphor-icons/react';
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

/** An icon button that copies a value and confirms it with a check and an announcement. */
export function CopyButton({
  value,
  label = 'Copy',
  size = 'md',
  variant = 'ghost',
  onCopy,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return;
    }
    setCopied(true);
    onCopy?.(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), FEEDBACK_MS);
  }

  return (
    <span className="ns-copy-button" data-copied={copied || undefined}>
      <IconButton
        icon={copied ? <Check weight="bold" /> : <Copy />}
        label={label}
        size={size}
        variant={variant}
        onClick={() => void copy()}
      />
      <span className="ns-visually-hidden" role="status">
        {copied ? 'Copied' : ''}
      </span>
    </span>
  );
}
