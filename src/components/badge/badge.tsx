import type { ReactNode, Ref } from 'react';

import type { NoStyleProps, Tone } from '../../lib/types';

export interface BadgeProps extends NoStyleProps {
  /**
   * Meaning. Status tones pair with a word, never colour alone.
   * @default 'neutral'
   */
  tone?: Tone;
  /**
   * `soft` for most labels; `solid` for one strong signal, such as a count; `outline` for quiet metadata.
   * @default 'soft'
   */
  variant?: 'soft' | 'solid' | 'outline';
  /**
   * Height: md 24 px for most uses, sm 20 px inside dense table rows.
   * @default 'md'
   */
  size?: 'sm' | 'md';
  /**
   * Shows a dot before the label, for a live state that can change while the page is open (running, syncing, failing).
   * @default false
   */
  dot?: boolean;
  /** Icon before the label. */
  icon?: ReactNode;
  /** One or two words. */
  children: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

/** A short, non-interactive label for status or a category. */
export function Badge({
  tone = 'neutral',
  variant = 'soft',
  size = 'md',
  dot = false,
  icon,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span {...rest} className="ns-badge" data-tone={tone} data-variant={variant} data-size={size}>
      {dot ? <span className="ns-badge-dot" aria-hidden="true" /> : null}
      {icon ? (
        <span className="ns-badge-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className="ns-badge-label">{children}</span>
    </span>
  );
}
