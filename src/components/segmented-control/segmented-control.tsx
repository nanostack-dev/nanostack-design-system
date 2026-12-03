import { Toggle as BaseToggle } from '@base-ui/react/toggle';
import { ToggleGroup as BaseToggleGroup } from '@base-ui/react/toggle-group';
import { useState, type ReactNode } from 'react';

import type { ControlProps, NoStyleProps, Width } from '../../lib/types';

interface SegmentedControlItemBase {
  /** Identifies the item. Reported by `onValueChange`. */
  value: string;
  /**
   * Shows the item but blocks it; say why nearby when the reason is not obvious.
   * @default false
   */
  disabled?: boolean;
}

export type SegmentedControlItem = SegmentedControlItemBase &
  (
    | {
        /** The item's name: one or two words, such as "Table" or "7d". */
        label: string;
        /** Icon before the label. Use icons on every item or on none. */
        icon?: ReactNode;
        iconOnly?: false;
        /**
         * What screen readers read instead of a short visible label, also shown as the browser
         * tooltip: "Last 24 hours" for "24h". Leave it out when the label is already a word.
         */
        'aria-label'?: string;
      }
    | {
        /** The item's name. It is not shown, but read by screen readers and shown as the browser tooltip. */
        label: string;
        /** The icon that stands for the item. */
        icon: ReactNode;
        /** Shows only the icon. The `label` still names the item. */
        iconOnly: true;
        'aria-label'?: never;
      }
  );

export interface SegmentedControlProps
  extends NoStyleProps, Omit<ControlProps<HTMLDivElement>, 'name'> {
  /** Names the group for screen readers: "View mode", "Time range". */
  label: string;
  /** The items, two to five, in order. */
  items: SegmentedControlItem[];
  /** The selected value, when controlled. */
  value?: string;
  /** The selected value on first render, when uncontrolled. Defaults to the first item. */
  defaultValue?: string;
  /** Called with the value of the item people select. One item is always selected. */
  onValueChange?: (value: string) => void;
  /**
   * Height and text size.
   * @default 'md'
   */
  size?: 'sm' | 'md';
  /**
   * `fill` stretches the control and gives every item the same width.
   * @default 'auto'
   */
  width?: Width;
  /**
   * Blocks every item.
   * @default false
   */
  disabled?: boolean;
}

/** Switches a view or a range in place: Table or Board, 24h or 7d. It is not navigation. */
export function SegmentedControl({
  label,
  items,
  value,
  defaultValue,
  onValueChange,
  size = 'md',
  width = 'auto',
  disabled,
  ...control
}: SegmentedControlProps) {
  const [inner, setInner] = useState(defaultValue ?? items[0]?.value);
  const current = value ?? inner;
  return (
    <BaseToggleGroup
      {...control}
      className="ns-segmented-control"
      data-size={size}
      data-width={width}
      aria-label={label}
      value={current === undefined ? [] : [current]}
      disabled={disabled}
      onValueChange={(next) => {
        const chosen = next[0];
        if (chosen === undefined) return;
        if (value === undefined) setInner(chosen);
        onValueChange?.(chosen);
      }}
    >
      {items.map((item) => (
        <BaseToggle
          key={item.value}
          value={item.value}
          disabled={item.disabled}
          className="ns-segmented-control-item ns-focus-ring"
          aria-label={item.iconOnly ? item.label : item['aria-label']}
          title={item.iconOnly ? item.label : item['aria-label']}
        >
          {item.icon ? (
            <span className="ns-segmented-control-icon" aria-hidden="true">
              {item.icon}
            </span>
          ) : null}
          {item.iconOnly ? null : <span className="ns-segmented-control-label">{item.label}</span>}
        </BaseToggle>
      ))}
    </BaseToggleGroup>
  );
}
