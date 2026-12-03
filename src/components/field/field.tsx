import { Field as BaseField } from '@base-ui/react/field';
import { Fieldset as BaseFieldset } from '@base-ui/react/fieldset';
import type { ReactNode, Ref } from 'react';

import type { NoStyleProps } from '../../lib/types';

export interface FieldProps extends NoStyleProps {
  /** Visible label. Every control needs one; hide it only with `labelHidden` when the context names the field. */
  label: ReactNode;
  /** Help text under the label: format, limits, what the value is used for. */
  description?: ReactNode;
  /**
   * Error message. When set, the field is invalid, the control turns red and the message is
   * announced. Without it, the browser's own validation message shows after a failed submit.
   */
  error?: ReactNode;
  /**
   * Adds "(optional)" after the label. Mark the optional fields, not the required ones.
   * @default false
   */
  optional?: boolean;
  /**
   * Disables the control and dims the label.
   * @default false
   */
  disabled?: boolean;
  /**
   * Keeps the label for screen readers only, such as a search input with a visible icon.
   * @default false
   */
  labelHidden?: boolean;
  /** Field name for form submission and validation. */
  name?: string;
  /** Custom validation. Return an error message, or nothing when the value is valid. */
  validate?: (
    value: unknown,
  ) => string | string[] | null | void | Promise<string | string[] | null | void>;
  /**
   * When validation runs.
   * @default 'onSubmit'
   */
  validationMode?: 'onSubmit' | 'onBlur' | 'onChange';
  /** One control: `Input`, `Textarea`, `Select`, `Combobox`, `Checkbox`, `Switch`. */
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

/** Labels a form control and shows its help text and error. */
export function Field({
  label,
  description,
  error,
  optional = false,
  disabled = false,
  labelHidden = false,
  children,
  ...rest
}: FieldProps) {
  const invalid = error !== undefined && error !== null && error !== false;
  return (
    <BaseField.Root
      {...rest}
      className="ns-field"
      disabled={disabled}
      invalid={invalid || undefined}
    >
      <BaseField.Label className={labelHidden ? 'ns-visually-hidden' : 'ns-field-label'}>
        {label}
        {optional ? <span className="ns-field-optional"> (optional)</span> : null}
      </BaseField.Label>
      {description ? (
        <BaseField.Description className="ns-field-description">
          {description}
        </BaseField.Description>
      ) : null}
      {children}
      {invalid ? (
        <BaseField.Error className="ns-field-error" match>
          {error}
        </BaseField.Error>
      ) : (
        <BaseField.Error className="ns-field-error" />
      )}
    </BaseField.Root>
  );
}

export interface FieldGroupProps extends NoStyleProps {
  /** Name of the group, read before each control: "Notify on", "Retry policy". */
  legend: ReactNode;
  /** Help text for the whole group. */
  description?: ReactNode;
  /**
   * Disables every control in the group.
   * @default false
   */
  disabled?: boolean;
  /** Checkboxes, radios, or several related fields. */
  children: ReactNode;
  ref?: Ref<HTMLFieldSetElement>;
}

/** Groups related controls under one legend, such as a set of checkboxes. */
export function FieldGroup({ legend, description, disabled, children, ...rest }: FieldGroupProps) {
  return (
    <BaseFieldset.Root {...rest} className="ns-field-group" disabled={disabled}>
      <BaseFieldset.Legend className="ns-field-label">{legend}</BaseFieldset.Legend>
      {description ? <p className="ns-field-description">{description}</p> : null}
      <div className="ns-field-group-body">{children}</div>
    </BaseFieldset.Root>
  );
}
