import { Progress as BaseProgress } from '@base-ui/react/progress';

import { cx } from '../../lib/cx';
import type { NoStyleProps } from '../../lib/types';

export interface ProgressProps extends NoStyleProps {
  /** Completed amount between 0 and `max`. Pass `null` when the total is unknown: the bar then moves continuously. */
  value: number | null;
  /**
   * The amount that means done.
   * @default 100
   */
  max?: number;
  /** Names what is progressing: "Importing runs". Required, because a bar alone says nothing to a screen reader. */
  label: string;
  /**
   * Hides the label visually and keeps it for screen readers, when a heading or the layout already names the task.
   * @default false
   */
  labelHidden?: boolean;
  /**
   * Formats the text shown at the end of the label row and read by screen readers, such as "4,200 of 12,000 runs".
   * Defaults to a rounded percentage.
   */
  valueLabel?: (value: number, max: number) => string;
  /**
   * Meaning of the bar: `accent` for work in progress, `success` for finished work, `warning` and `critical` for trouble.
   * @default 'accent'
   */
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'critical';
  /**
   * Bar thickness: sm 4 px, md 8 px.
   * @default 'md'
   */
  size?: 'sm' | 'md';
}

const percent = (value: number, max: number) => `${Math.round((value / max) * 100)}%`;

/** Shows how far a long task has come, such as an import or an export. */
export function Progress({
  value,
  max = 100,
  label,
  labelHidden = false,
  valueLabel = percent,
  tone = 'accent',
  size = 'md',
  ...rest
}: ProgressProps) {
  const indeterminate = value === null;
  return (
    <BaseProgress.Root
      {...rest}
      className="ns-progress"
      value={value}
      max={max}
      getAriaValueText={(_formatted, current) =>
        current === null ? 'Loading' : valueLabel(current, max)
      }
      data-tone={tone}
      data-size={size}
    >
      <div className="ns-progress-header">
        <BaseProgress.Label
          className={cx('ns-progress-label', labelHidden && 'ns-visually-hidden')}
        >
          {label}
        </BaseProgress.Label>
        {indeterminate ? null : (
          <BaseProgress.Value className="ns-progress-value">
            {(_formatted, current) => (current === null ? null : valueLabel(current, max))}
          </BaseProgress.Value>
        )}
      </div>
      <BaseProgress.Track className="ns-progress-track">
        <BaseProgress.Indicator className="ns-progress-indicator" />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}
