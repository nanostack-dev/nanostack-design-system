import { Radio as BaseRadio } from '@base-ui/react/radio';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
import { useId, type ReactNode } from 'react';

import type { NoStyleProps } from '../../lib/types';

export interface RadioGroupProps extends NoStyleProps {
  /** The selected value, when controlled. */
  value?: string;
  /** The selected value on first render, when uncontrolled. */
  defaultValue?: string;
  /** Called with the value of the option people select. */
  onValueChange?: (value: string) => void;
  /**
   * `horizontal` puts short options on one line; `vertical` stacks them.
   * @default 'vertical'
   */
  orientation?: 'vertical' | 'horizontal';
  /**
   * `card` shows each option as a bordered tile, for choices that need a description such as a plan or an environment.
   * @default 'default'
   */
  variant?: 'default' | 'card';
  /**
   * Blocks every option in the group.
   * @default false
   */
  disabled?: boolean;
  /**
   * Requires a choice before the form can be submitted.
   * @default false
   */
  required?: boolean;
  /** Field name for form submission. */
  name?: string;
  /** Accessible name, when the group has no `Field` or `FieldGroup` label. */
  'aria-label'?: string;
  /** `Radio` elements. */
  children: ReactNode;
}

/** A set of options where exactly one is chosen. Put it in a `Field` or `FieldGroup` for its label. */
export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  orientation = 'vertical',
  variant = 'default',
  disabled,
  required,
  name,
  'aria-label': ariaLabel,
  children,
}: RadioGroupProps) {
  return (
    <BaseRadioGroup
      className="ns-radio-group"
      data-orientation={orientation}
      data-variant={variant}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (next) => onValueChange(next as string) : undefined}
      disabled={disabled}
      required={required}
      name={name}
      aria-label={ariaLabel}
    >
      {children}
    </BaseRadioGroup>
  );
}

export interface RadioProps extends NoStyleProps {
  /** Identifies the option in the group and in the submitted form. */
  value: string;
  /** The option's name: "Production". */
  label: ReactNode;
  /** Help text under the label: what changes with this option. */
  description?: ReactNode;
  /**
   * Shows the option but blocks it; say why nearby when the reason is not obvious.
   * @default false
   */
  disabled?: boolean;
}

/** One option in a `RadioGroup`, with its own label and description. */
export function Radio({ value, label, description, disabled }: RadioProps) {
  const textId = useId();
  const descriptionId = useId();
  return (
    <div className="ns-radio" data-disabled={disabled || undefined}>
      <label className="ns-radio-label" data-disabled={disabled || undefined}>
        <BaseRadio.Root
          className="ns-radio-button ns-focus-ring"
          value={value}
          disabled={disabled}
          aria-labelledby={textId}
          aria-describedby={description ? descriptionId : undefined}
        >
          <BaseRadio.Indicator className="ns-radio-indicator" />
        </BaseRadio.Root>
        <span className="ns-radio-body">
          <span className="ns-radio-text" id={textId}>
            {label}
          </span>
          {description ? (
            <span className="ns-radio-description" id={descriptionId}>
              {description}
            </span>
          ) : null}
        </span>
      </label>
    </div>
  );
}
