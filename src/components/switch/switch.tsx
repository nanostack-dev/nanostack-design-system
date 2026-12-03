import { Switch as BaseSwitch } from '@base-ui/react/switch';
import { useId, type ReactNode } from 'react';

import type { ControlProps, NoStyleProps } from '../../lib/types';

export interface SwitchProps extends NoStyleProps, ControlProps<HTMLSpanElement> {
  /** Id of the hidden form input, the target of a `<label for>` or an anchor link. The element with the role is the `ref`. */
  id?: string;
  /**
   * What the switch turns on, as a short phrase: "Pause monitor". Required, except inside a
   * `Field`: leave it out there and the `Field` label names the switch. With both, the switch's own
   * label is its name, so do not wrap it in a `Field` that has a label.
   */
  label?: ReactNode;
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
  'aria-describedby': ariaDescribedBy,
  ...control
}: SwitchProps) {
  const textId = useId();
  const descriptionId = useId();
  const hasLabel = label !== undefined && label !== null && label !== false;
  const describedBy =
    [description ? descriptionId : undefined, ariaDescribedBy].filter(Boolean).join(' ') ||
    undefined;
  const Wrapper = hasLabel ? 'label' : 'span';
  return (
    <Wrapper className="ns-switch" data-size={size} data-disabled={disabled || undefined}>
      {hasLabel || description ? (
        <span className="ns-switch-body">
          {hasLabel ? (
            <span className="ns-switch-text" id={textId}>
              {label}
            </span>
          ) : null}
          {description ? (
            <span className="ns-switch-description" id={descriptionId}>
              {description}
            </span>
          ) : null}
        </span>
      ) : null}
      <BaseSwitch.Root
        {...control}
        className="ns-switch-track ns-focus-ring"
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={onCheckedChange ? (next) => onCheckedChange(next) : undefined}
        disabled={disabled}
        aria-labelledby={hasLabel ? textId : undefined}
        aria-describedby={describedBy}
      >
        <BaseSwitch.Thumb className="ns-switch-thumb" />
      </BaseSwitch.Root>
    </Wrapper>
  );
}
