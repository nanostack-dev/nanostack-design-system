import { cx } from '../../lib/cx';
import type { ClosedProps, Size } from '../../lib/types';

interface SpinnerOwnProps {
  /**
   * Diameter: 14, 16 or 20 px.
   * @default 'md'
   */
  size?: Size;
  /**
   * What is loading, read by screen readers. Pass an empty string when a parent
   * already announces the busy state (a loading button does).
   * @default 'Loading'
   */
  label?: string;
}

export type SpinnerProps = ClosedProps<'span', SpinnerOwnProps>;

/** Shows that something is loading when its duration is unknown and short. */
export function Spinner({ size = 'md', label = 'Loading', ...rest }: SpinnerProps) {
  return (
    <span
      {...rest}
      className={cx('ns-spinner')}
      data-size={size}
      role={label ? 'status' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
    >
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="2" opacity="0.25" />
        <path
          d="M14.5 8A6.5 6.5 0 0 0 8 1.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
