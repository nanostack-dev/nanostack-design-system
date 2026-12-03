import { Select as BaseSelect } from '@base-ui/react/select';
import { Check, CaretUpDown } from '@phosphor-icons/react';
import type { ReactNode, Ref } from 'react';

import type { NoStyleProps, Size, Width } from '../../lib/types';
import { usePortalContainer } from '../../provider/provider';

export interface SelectOption {
  /** Identifies the option. Reported by `onValueChange` and submitted with the form. */
  value: string;
  /** What people read: a short name such as "Production". */
  label: ReactNode;
  /** A second line under the label in the list, such as what the option does. */
  description?: ReactNode;
  /** Icon before the label, in the list and in the trigger. Give every option an icon, or none. */
  icon?: ReactNode;
  /**
   * Shows the option but blocks it; say why nearby when the reason is not obvious.
   * @default false
   */
  disabled?: boolean;
}

export interface SelectGroup {
  /** Name of the group, shown above its options: "Regions". */
  label: string;
  /** The options of the group. */
  items: SelectOption[];
}

export interface SelectProps extends NoStyleProps {
  /** The options, in order. Use `groups` instead when they fall into named sections. */
  items?: SelectOption[];
  /** Options in named sections. Takes the place of `items`. */
  groups?: SelectGroup[];
  /** The selected value, when controlled. `null` shows the placeholder. */
  value?: string | null;
  /** The selected value on first render, when uncontrolled. */
  defaultValue?: string | null;
  /** Called with the value of the option people choose. */
  onValueChange?: (value: string) => void;
  /** Text shown while nothing is selected: "Choose an environment". */
  placeholder?: string;
  /**
   * Height and text size. Follows the density of the provider.
   * @default 'md'
   */
  size?: Size;
  /**
   * `fill` takes the width of the field; `auto` fits the longest label.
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
  /** Accessible name, when the select has no `Field` label. */
  'aria-label'?: string;
  /** Id of the trigger, for a label that is not a `Field`. */
  id?: string;
  ref?: Ref<HTMLButtonElement>;
}

/** A dropdown for choosing one value from a short, known list. Put it in a `Field` for its label. */
export function Select({
  items = [],
  groups,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  size = 'md',
  width = 'fill',
  disabled,
  required,
  name,
  id,
  ref,
  'aria-label': ariaLabel,
}: SelectProps) {
  const container = usePortalContainer();
  const flat = groups ? groups.flatMap((group) => group.items) : items;
  const rootItems = groups
    ? groups.map((group) => ({ value: group.label, items: group.items }))
    : items;

  return (
    <BaseSelect.Root<string>
      items={rootItems}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (next) => onValueChange(next as string) : undefined}
      disabled={disabled}
      required={required}
      name={name}
      id={id}
    >
      <BaseSelect.Trigger
        ref={ref}
        className="ns-control ns-select"
        data-size={size}
        data-width={width}
        aria-label={ariaLabel}
      >
        <BaseSelect.Value className="ns-select-value" placeholder={placeholder}>
          {(current: string | null) => {
            const selected = flat.find((option) => option.value === current);
            if (!selected) return placeholder ?? null;
            return (
              <>
                {selected.icon ? (
                  <span className="ns-select-value-icon" aria-hidden="true">
                    {selected.icon}
                  </span>
                ) : null}
                <span className="ns-select-value-text">{selected.label}</span>
              </>
            );
          }}
        </BaseSelect.Value>
        <BaseSelect.Icon className="ns-control-adornment">
          <CaretUpDown aria-hidden="true" />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal container={container}>
        <BaseSelect.Positioner
          className="ns-popup-positioner"
          alignItemWithTrigger={false}
          sideOffset={6}
          collisionPadding={8}
        >
          <BaseSelect.Popup className="ns-popup ns-select-popup">
            <BaseSelect.List className="ns-select-list">
              {groups
                ? groups.map((group, index) => (
                    <BaseSelect.Group key={group.label}>
                      {index > 0 ? <BaseSelect.Separator className="ns-popup-separator" /> : null}
                      <BaseSelect.GroupLabel className="ns-popup-group-label">
                        {group.label}
                      </BaseSelect.GroupLabel>
                      {group.items.map((option) => (
                        <SelectRow key={option.value} option={option} />
                      ))}
                    </BaseSelect.Group>
                  ))
                : items.map((option) => <SelectRow key={option.value} option={option} />)}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}

function SelectRow({ option }: { option: SelectOption }) {
  return (
    <BaseSelect.Item
      className="ns-popup-item ns-select-item"
      value={option.value}
      disabled={option.disabled}
    >
      <span className="ns-popup-item-indicator" aria-hidden="true">
        <BaseSelect.ItemIndicator>
          <Check weight="bold" />
        </BaseSelect.ItemIndicator>
      </span>
      {option.icon ? (
        <span className="ns-popup-item-icon" aria-hidden="true">
          {option.icon}
        </span>
      ) : null}
      <span className="ns-select-item-body">
        <BaseSelect.ItemText className="ns-select-item-label">{option.label}</BaseSelect.ItemText>
        {option.description ? (
          <span className="ns-select-item-description">{option.description}</span>
        ) : null}
      </span>
    </BaseSelect.Item>
  );
}
