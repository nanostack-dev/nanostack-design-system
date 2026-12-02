import { Switch as BaseSwitch } from '@base-ui/react/switch';
import { useId, type ReactNode } from 'react';

import type { NoStyleProps } from '../../lib/types';

export interface SwitchProps extends NoStyleProps {
  /** What the switch turns on, as a short phrase: "Pause monitor". */
  label: ReactNode;
  /** Help text under the label: what happens when it is on. */
  description?: ReactNode;
  /** Controlled on state. */
  checked?: boolean;
  /**
   * On state on first render, when uncontrolled.
   * @default false
   */
  defaultChecked?: boolean;
  /** Called with the new state. The change should apply at once. */
  onCheckedChange?: (checked: boolean) => void;
  /**
   * Control size: `sm` for dense rows and tables, `md` elsewhere.
   * @default 'md'
   */
  size?: 'sm' | 'md';
  /**
   * Shows the switch but blocks it; say why nearby when the reason is not obvious.
   * @default false
   */
  disabled?: boolean;
  /** Field name for form submission. */
  name?: string;
}

/** A setting that is on or off and takes effect as soon as it changes. */
export function Switch({
  label,
  description,
  checked,
  defaultChecked,
  onCheckedChange,
  size = 'md',
  disabled,
  name,
}: SwitchProps) {
  const textId = useId();
  const descriptionId = useId();
  return (
    <label className="ns-switch" data-size={size} data-disabled={disabled || undefined}>
      <span className="ns-switch-body">
        <span className="ns-switch-text" id={textId}>
          {label}
        </span>
        {description ? (
          <span className="ns-switch-description" id={descriptionId}>
            {description}
          </span>
        ) : null}
      </span>
      <BaseSwitch.Root
        className="ns-switch-track ns-focus-ring"
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={onCheckedChange ? (next) => onCheckedChange(next) : undefined}
        disabled={disabled}
        name={name}
        aria-labelledby={textId}
        aria-describedby={description ? descriptionId : undefined}
      >
        <BaseSwitch.Thumb className="ns-switch-thumb" />
      </BaseSwitch.Root>
    </label>
  );
}
