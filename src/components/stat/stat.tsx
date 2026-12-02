import type { ReactNode, Ref } from 'react';

import type { NoStyleProps } from '../../lib/types';

export interface StatProps extends NoStyleProps {
  /** What the number measures, such as "Success rate". */
  label: ReactNode;
  /** The value, already formatted with its unit: "99.2%", "1.4 s". */
  value: ReactNode;
  /** Change against the previous period, already formatted: "+2.1%". */
  change?: ReactNode;
  /**
   * Whether the change is good, bad or neither. Decides the colour of `change`;
   * an increase in errors is `negative`.
   * @default 'neutral'
   */
  trend?: 'positive' | 'negative' | 'neutral';
  /** Short context under the value, such as "Last 7 days". */
  description?: ReactNode;
  /**
   * Value size: md for a row of stats, lg for the single headline number of a page.
   * @default 'md'
   */
  size?: 'md' | 'lg';
  ref?: Ref<HTMLDivElement>;
}

/** A key figure with its label and, optionally, its change. */
export function Stat({
  label,
  value,
  change,
  trend = 'neutral',
  description,
  size = 'md',
  ...rest
}: StatProps) {
  return (
    <div {...rest} className="ns-stat" data-size={size}>
      <dl className="ns-stat-list">
        <dt className="ns-stat-label">{label}</dt>
        <dd className="ns-stat-value">{value}</dd>
        {change !== undefined ? (
          <dd className="ns-stat-change" data-trend={trend}>
            {change}
          </dd>
        ) : null}
      </dl>
      {description ? <p className="ns-stat-description">{description}</p> : null}
    </div>
  );
}
