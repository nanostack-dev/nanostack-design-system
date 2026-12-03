import { Combobox as BaseCombobox } from '@base-ui/react/combobox';
import { Check, CaretDown } from '@phosphor-icons/react';
import { useMemo, type ReactNode, type Ref } from 'react';

import type { NoStyleProps, Size, Width } from '../../lib/types';
import { usePortalContainer } from '../../provider/provider';

export interface ComboboxOption {
  /** Identifies the option. Reported by `onValueChange` and submitted with the form. */
  value: string;
  /** The option's name. It is matched against what people type and shown in the input once selected. */
  label: string;
  /** A second line under the label in the list, such as a slug or an owner. */
  description?: ReactNode;
  /** Icon before the label in the list. Give every option an icon, or none. */
  icon?: ReactNode;
  /**
   * Shows the option but blocks it; say why nearby when the reason is not obvious.
   * @default false
   */
  disabled?: boolean;
}

export interface ComboboxProps extends NoStyleProps {
  /** The options. With `clientFilter` off, pass only the results for the current search. */
  items: ComboboxOption[];
  /**
   * The option that is selected, when it may be missing from `items`. Server search needs it: the
   * current results page may not contain the selected record, and the input then shows its `label`
   * instead of the raw `value`.
   */
  selectedOption?: ComboboxOption;
  /** The selected value, when controlled. `null` clears the selection. */
  value?: string | null;
  /** The selected value on first render, when uncontrolled. */
  defaultValue?: string | null;
  /** Called with the value of the option people choose, or `null` when the selection is cleared. */
  onValueChange?: (value: string | null) => void;
  /** Called with the text in the input on every change. Use it to search on a server. */
  onInputValueChange?: (inputValue: string) => void;
  /**
   * Filters `items` by the typed text. Turn it off when `onInputValueChange` loads the matching
   * items, so the list shows exactly what you pass.
   * @default true
   */
  clientFilter?: boolean;
  /** Text shown in the input while nothing is selected or typed: "Search workspaces". */
  placeholder?: string;
  /**
   * Message shown in the list when no option matches: "No workspaces match".
   * @default 'No results'
   */
  emptyText?: ReactNode;
  /**
   * Height and text size. Follows the density of the provider.
   * @default 'md'
   */
  size?: Size;
  /**
   * `fill` takes the width of the field; `auto` fits its content.
   * @default 'fill'
   */
  width?: Width;
  /**
   * Blocks the control. A surrounding `Field` with `disabled` does the same.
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
  /** Accessible name, when the combobox has no `Field` label. */
  'aria-label'?: string;
  /** Id of the input, for a label that is not a `Field`. */
  id?: string;
  ref?: Ref<HTMLInputElement>;
}

/** A select with a search box, for long lists. Put it in a `Field` for its label. */
export function Combobox({
  items,
  selectedOption,
  value,
  defaultValue,
  onValueChange,
  onInputValueChange,
  clientFilter = true,
  placeholder,
  emptyText = 'No results',
  size = 'md',
  width = 'fill',
  disabled,
  required,
  name,
  id,
  ref,
  'aria-label': ariaLabel,
}: ComboboxProps) {
  const container = usePortalContainer();
  // The records the combobox knows: the shown results plus the selected record, so its label
  // stays available when a server search no longer returns it.
  const known = useMemo(
    () =>
      selectedOption && !items.some((option) => option.value === selectedOption.value)
        ? [...items, selectedOption]
        : items,
    [items, selectedOption],
  );
  const collection = useMemo(
    () =>
      BaseCombobox.createItems(known, {
        getValue: (option) => option.value,
        getLabel: (option) => option.label,
      }),
    [known],
  );

  return (
    <BaseCombobox.Root
      items={collection}
      filteredItems={clientFilter ? undefined : items}
      value={value}
      defaultValue={defaultValue}
      onValueChange={
        onValueChange ? (next) => onValueChange((next as string | null) ?? null) : undefined
      }
      onInputValueChange={onInputValueChange ? (next) => onInputValueChange(next) : undefined}
      filter={clientFilter ? undefined : null}
      disabled={disabled}
      required={required}
      name={name}
    >
      <BaseCombobox.InputGroup
        className="ns-control ns-combobox"
        data-size={size}
        data-width={width}
      >
        <BaseCombobox.Input
          ref={ref}
          id={id}
          className="ns-control-input"
          placeholder={placeholder}
          aria-label={ariaLabel}
        />
        <BaseCombobox.Trigger
          className="ns-combobox-trigger"
          aria-label="Show options"
          tabIndex={-1}
        >
          <CaretDown aria-hidden="true" />
        </BaseCombobox.Trigger>
      </BaseCombobox.InputGroup>
      <BaseCombobox.Portal container={container}>
        <BaseCombobox.Positioner
          className="ns-popup-positioner"
          sideOffset={6}
          collisionPadding={8}
        >
          <BaseCombobox.Popup className="ns-popup ns-combobox-popup">
            <BaseCombobox.Empty className="ns-combobox-empty">{emptyText}</BaseCombobox.Empty>
            <BaseCombobox.List className="ns-combobox-list">
              {(option: ComboboxOption) => (
                <BaseCombobox.Item
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  className="ns-popup-item ns-combobox-item"
                >
                  <span className="ns-popup-item-indicator" aria-hidden="true">
                    <BaseCombobox.ItemIndicator>
                      <Check weight="bold" />
                    </BaseCombobox.ItemIndicator>
                  </span>
                  {option.icon ? (
                    <span className="ns-popup-item-icon" aria-hidden="true">
                      {option.icon}
                    </span>
                  ) : null}
                  <span className="ns-combobox-item-body">
                    <span className="ns-combobox-item-label">{option.label}</span>
                    {option.description ? (
                      <span className="ns-combobox-item-description">{option.description}</span>
                    ) : null}
                  </span>
                </BaseCombobox.Item>
              )}
            </BaseCombobox.List>
          </BaseCombobox.Popup>
        </BaseCombobox.Positioner>
      </BaseCombobox.Portal>
    </BaseCombobox.Root>
  );
}
