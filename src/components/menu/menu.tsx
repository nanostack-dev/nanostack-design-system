import { Menu as BaseMenu } from '@base-ui/react/menu';
import { CaretRight, Check } from '@phosphor-icons/react';
import type { ReactElement, ReactNode } from 'react';

import type { NoStyleProps } from '../../lib/types';
import { useDesignSystem, usePortalContainer } from '../../provider/provider';
import type { PopupAlign, PopupSide } from '../popover/popover';

export interface MenuProps extends NoStyleProps {
  /** The element that opens the menu: a `Button` or an `IconButton`. */
  trigger: ReactElement;
  /** `MenuItem`, `MenuLinkItem`, `MenuCheckboxItem`, `MenuRadioGroup`, `MenuGroup`, `MenuSeparator`, `MenuSubmenu`. */
  children: ReactNode;
  /**
   * Side of the trigger to open on. Flips when there is no room.
   * @default 'bottom'
   */
  side?: PopupSide;
  /**
   * Alignment along that side. `end` suits a "More" button at the end of a row.
   * @default 'start'
   */
  align?: PopupAlign;
  /** Controlled open state. */
  open?: boolean;
  /** Called when the menu opens or closes. */
  onOpenChange?: (open: boolean) => void;
}

/** A list of actions or options that opens from a button. */
export function Menu({
  trigger,
  children,
  side = 'bottom',
  align = 'start',
  open,
  onOpenChange,
}: MenuProps) {
  const container = usePortalContainer();
  return (
    <BaseMenu.Root
      open={open}
      onOpenChange={onOpenChange ? (next) => onOpenChange(next) : undefined}
    >
      <BaseMenu.Trigger render={trigger} />
      <BaseMenu.Portal container={container}>
        <BaseMenu.Positioner
          className="ns-popup-positioner"
          side={side}
          align={align}
          sideOffset={6}
          collisionPadding={8}
        >
          <BaseMenu.Popup className="ns-popup ns-menu">{children}</BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  );
}

interface ItemContentProps {
  icon?: ReactNode;
  hint?: ReactNode;
  children: ReactNode;
}

function ItemContent({ icon, hint, children }: ItemContentProps) {
  return (
    <>
      {icon ? (
        <span className="ns-popup-item-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className="ns-popup-item-label">{children}</span>
      {hint ? <span className="ns-popup-item-hint">{hint}</span> : null}
    </>
  );
}

export interface MenuItemProps extends NoStyleProps {
  /** The action, as a verb: "Duplicate", "Delete flow". */
  children: ReactNode;
  /** Runs the action. The menu closes afterwards. */
  onClick?: () => void;
  /** Icon before the label. Give every item in a menu an icon, or none. */
  icon?: ReactNode;
  /** Keyboard shortcut or short hint, shown at the end of the row. */
  hint?: ReactNode;
  /**
   * `critical` for destructive actions. Put them last, after a separator.
   * @default 'neutral'
   */
  tone?: 'neutral' | 'critical';
  /**
   * Shows the item but blocks it; say why nearby when the reason is not obvious.
   * @default false
   */
  disabled?: boolean;
  /**
   * Keeps the menu open after the click, for actions that change the menu itself.
   * @default false
   */
  keepOpen?: boolean;
}

/** An action in a menu. */
export function MenuItem({
  children,
  onClick,
  icon,
  hint,
  tone = 'neutral',
  disabled,
  keepOpen = false,
}: MenuItemProps) {
  return (
    <BaseMenu.Item
      className="ns-popup-item"
      data-tone={tone}
      onClick={onClick}
      disabled={disabled}
      closeOnClick={!keepOpen}
    >
      <ItemContent icon={icon} hint={hint}>
        {children}
      </ItemContent>
    </BaseMenu.Item>
  );
}

export interface MenuLinkItemProps extends NoStyleProps {
  /** Destination. Rendered with the provider's `linkComponent`. */
  href: string;
  /** Where the link goes: "Open run". */
  children: ReactNode;
  /** Icon before the label. */
  icon?: ReactNode;
  /** Short hint at the end of the row. */
  hint?: ReactNode;
}

/** A menu row that navigates. */
export function MenuLinkItem({ href, children, icon, hint }: MenuLinkItemProps) {
  const { linkComponent: Link } = useDesignSystem();
  return (
    <BaseMenu.LinkItem className="ns-popup-item" render={<Link href={href} />}>
      <ItemContent icon={icon} hint={hint}>
        {children}
      </ItemContent>
    </BaseMenu.LinkItem>
  );
}

export interface MenuCheckboxItemProps extends NoStyleProps {
  /** What the option turns on: "Show skipped steps". */
  children: ReactNode;
  /** Controlled checked state. */
  checked?: boolean;
  /**
   * Checked state on first render, when uncontrolled.
   * @default false
   */
  defaultChecked?: boolean;
  /** Called with the new state. */
  onCheckedChange?: (checked: boolean) => void;
  /**
   * Shows the item but blocks it; say why nearby when the reason is not obvious.
   * @default false
   */
  disabled?: boolean;
}

/** An option in a menu that turns on and off. The menu stays open. */
export function MenuCheckboxItem({
  children,
  checked,
  defaultChecked,
  onCheckedChange,
  disabled,
}: MenuCheckboxItemProps) {
  return (
    <BaseMenu.CheckboxItem
      className="ns-popup-item"
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={onCheckedChange ? (next) => onCheckedChange(next) : undefined}
      disabled={disabled}
      closeOnClick={false}
    >
      <span className="ns-popup-item-indicator" aria-hidden="true">
        <BaseMenu.CheckboxItemIndicator>
          <Check weight="bold" />
        </BaseMenu.CheckboxItemIndicator>
      </span>
      <span className="ns-popup-item-label">{children}</span>
    </BaseMenu.CheckboxItem>
  );
}

export interface MenuRadioGroupProps extends NoStyleProps {
  /** Name of the choice, shown above the options: "Sort by". */
  label: ReactNode;
  /** The selected value, when controlled. */
  value?: string;
  /** The selected value on first render, when uncontrolled. */
  defaultValue?: string;
  /** Called with the selected value. */
  onValueChange?: (value: string) => void;
  /** `MenuRadioItem` elements. */
  children: ReactNode;
}

/** A set of options in a menu where one is selected. */
export function MenuRadioGroup({
  label,
  value,
  defaultValue,
  onValueChange,
  children,
}: MenuRadioGroupProps) {
  return (
    <BaseMenu.RadioGroup
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (next) => onValueChange(next as string) : undefined}
    >
      <BaseMenu.GroupLabel className="ns-popup-group-label">{label}</BaseMenu.GroupLabel>
      {children}
    </BaseMenu.RadioGroup>
  );
}

export interface MenuRadioItemProps extends NoStyleProps {
  /** Value reported to the group. */
  value: string;
  /** The option: "Newest first". */
  children: ReactNode;
  /**
   * Shows the item but blocks it; say why nearby when the reason is not obvious.
   * @default false
   */
  disabled?: boolean;
}

/** One option in a `MenuRadioGroup`. */
export function MenuRadioItem({ value, children, disabled }: MenuRadioItemProps) {
  return (
    <BaseMenu.RadioItem
      className="ns-popup-item"
      value={value}
      disabled={disabled}
      closeOnClick={false}
    >
      <span className="ns-popup-item-indicator" aria-hidden="true">
        <BaseMenu.RadioItemIndicator>
          <Check weight="bold" />
        </BaseMenu.RadioItemIndicator>
      </span>
      <span className="ns-popup-item-label">{children}</span>
    </BaseMenu.RadioItem>
  );
}

export interface MenuGroupProps extends NoStyleProps {
  /** Name of the group, shown above its items. */
  label: ReactNode;
  /** The items of the group. */
  children: ReactNode;
}

/** Groups related items under a label. */
export function MenuGroup({ label, children }: MenuGroupProps) {
  return (
    <BaseMenu.Group>
      <BaseMenu.GroupLabel className="ns-popup-group-label">{label}</BaseMenu.GroupLabel>
      {children}
    </BaseMenu.Group>
  );
}

/** A line between groups of items. */
export function MenuSeparator(_props: NoStyleProps) {
  return <BaseMenu.Separator className="ns-popup-separator" />;
}

export interface MenuSubmenuProps extends NoStyleProps {
  /** Label of the row that opens the submenu: "Move to". */
  label: ReactNode;
  /** Icon before the label. */
  icon?: ReactNode;
  /** The items of the submenu. */
  children: ReactNode;
  /**
   * Shows the item but blocks it; say why nearby when the reason is not obvious.
   * @default false
   */
  disabled?: boolean;
}

/** A row that opens a nested menu. Use one level at most. */
export function MenuSubmenu({ label, icon, children, disabled }: MenuSubmenuProps) {
  const container = usePortalContainer();
  return (
    <BaseMenu.SubmenuRoot>
      <BaseMenu.SubmenuTrigger className="ns-popup-item" disabled={disabled}>
        <ItemContent icon={icon} hint={<CaretRight aria-hidden="true" />}>
          {label}
        </ItemContent>
      </BaseMenu.SubmenuTrigger>
      <BaseMenu.Portal container={container}>
        <BaseMenu.Positioner
          className="ns-popup-positioner"
          side="inline-end"
          align="start"
          sideOffset={2}
          alignOffset={-4}
        >
          <BaseMenu.Popup className="ns-popup ns-menu">{children}</BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.SubmenuRoot>
  );
}
