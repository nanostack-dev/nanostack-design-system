import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { CheckboxGroup as BaseCheckboxGroup } from '@base-ui/react/checkbox-group';
import { Check, Minus } from '@phosphor-icons/react';
import { useId, type ReactNode } from 'react';

import type { ControlProps, NoStyleProps } from '../../lib/types';

export interface CheckboxProps extends NoStyleProps, ControlProps<HTMLSpanElement> {
  /** Id of the hidden form input, the target of a `<label for>` or an anchor link. The element with the role is the `ref`. */
  id?: string;
  /**
   * What the checkbox turns on, as a short phrase: "Email me when a run fails". Required, except
   * inside a `Field`: leave it out there and the `Field` label names the checkbox. With both, the
   * checkbox's own label is its name, so do not wrap it in a `Field` that has a label.
   */
  label?: ReactNode;
  /** Help text under the label: what changes, or a limit. */
  description?: ReactNode;
  /** Controlled checked state. */
  checked?: boolean;
  /**
   * Checked state on first render, when uncontrolled.
   * @default false
   */
  defaultChecked?: boolean;
  /** Called with the new checked state. */
  onCheckedChange?: (checked: boolean) => void;
  /**
   * Shows a dash for a mixed state, such as "Select all" when only some options are chosen. Activating it checks the box.
   * @default false
   */
  indeterminate?: boolean;
  /**
   * Makes this the "Select all" checkbox of the surrounding `CheckboxGroup`, which must list every value in `allValues`.
   * @default false
   */
  parent?: boolean;
  /** Identifies the checkbox in a `CheckboxGroup` and in the submitted form. */
  value?: string;
  /** Keeps the label for screen readers only, such as the row checkbox of a data table. */
  labelHidden?: boolean;
  /**
   * Shows the checkbox but blocks it; say why nearby when the reason is not obvious.
   * @default false
   */
  disabled?: boolean;
  /**
   * Shows the state but blocks changes, while the checkbox stays in the Tab order and is read as
   * read-only: a permission a role always has. Say why nearby, in `description`. Use `disabled`
   * when people do not need to reach it.
   * @default false
   */
  readOnly?: boolean;
  /**
   * Requires the box to be checked before the form can be submitted.
   * @default false
   */
  required?: boolean;
}

/** A box people tick to turn one option on. It carries its own label and description. */
export function Checkbox({
  label,
  description,
  checked,
  defaultChecked,
  onCheckedChange,
  indeterminate,
  parent,
  labelHidden = false,
  value,
  disabled,
  readOnly,
  required,
  'aria-describedby': ariaDescribedBy,
  ...control
}: CheckboxProps) {
  const descriptionId = useId();
  const textId = useId();
  const hasLabel = label !== undefined && label !== null && label !== false;
  const describedBy =
    [description ? descriptionId : undefined, ariaDescribedBy].filter(Boolean).join(' ') ||
    undefined;
  const box = (
    <BaseCheckbox.Root
      {...control}
      aria-labelledby={hasLabel ? textId : undefined}
      aria-describedby={describedBy}
      className="ns-checkbox-box ns-focus-ring"
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={onCheckedChange ? (next) => onCheckedChange(next) : undefined}
      indeterminate={indeterminate}
      parent={parent}
      value={value}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
    >
      <BaseCheckbox.Indicator className="ns-checkbox-indicator">
        <Check weight="bold" className="ns-checkbox-check" aria-hidden="true" />
        <Minus weight="bold" className="ns-checkbox-dash" aria-hidden="true" />
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
  return (
    <div className="ns-checkbox" data-disabled={disabled || undefined}>
      {hasLabel ? (
        <label
          className="ns-checkbox-label"
          data-disabled={disabled || undefined}
          data-readonly={readOnly || undefined}
        >
          {box}
          <span className={labelHidden ? 'ns-visually-hidden' : 'ns-checkbox-text'} id={textId}>
            {label}
          </span>
        </label>
      ) : (
        <span
          className="ns-checkbox-label"
          data-disabled={disabled || undefined}
          data-readonly={readOnly || undefined}
        >
          {box}
        </span>
      )}
      {description ? (
        <p
          className="ns-checkbox-description"
          id={descriptionId}
          data-disabled={disabled || undefined}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export interface CheckboxGroupProps
  extends NoStyleProps, Omit<ControlProps<HTMLDivElement>, 'name'> {
  /** The values of the checked boxes, when controlled. */
  value?: string[];
  /** The values of the checked boxes on first render, when uncontrolled. */
  defaultValue?: string[];
  /** Called with the values of every checked box. */
  onValueChange?: (value: string[]) => void;
  /** The values of every box in the group. Needed only for a `parent` checkbox. */
  allValues?: string[];
  /**
   * Blocks every checkbox in the group.
   * @default false
   */
  disabled?: boolean;
  /**
   * `horizontal` puts short options on one line.
   * @default 'vertical'
   */
  orientation?: 'vertical' | 'horizontal';
  /** Accessible name, when the group is not inside a `FieldGroup` that names it. */
  'aria-label'?: string;
  /** `Checkbox` elements, each with a `value`. */
  children: ReactNode;
}

/** Holds the value of several checkboxes as a list. Put it in a `FieldGroup` for its legend. */
export function CheckboxGroup({
  value,
  defaultValue,
  onValueChange,
  allValues,
  disabled,
  orientation = 'vertical',
  'aria-label': ariaLabel,
  children,
  ...control
}: CheckboxGroupProps) {
  return (
    <BaseCheckboxGroup
      {...control}
      className="ns-checkbox-group"
      data-orientation={orientation}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (next) => onValueChange(next) : undefined}
      allValues={allValues}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </BaseCheckboxGroup>
  );
}
