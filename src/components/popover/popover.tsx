import { Popover as BasePopover } from '@base-ui/react/popover';
import type { ReactElement, ReactNode } from 'react';

import type { NoStyleProps } from '../../lib/types';
import { PortalNesting, usePortalContainer } from '../../provider/provider';

/**
 * Side of the trigger. `inline-start` and `inline-end` follow the reading direction, so they flip
 * in right-to-left layouts; prefer them to `left` and `right`.
 */
export type PopupSide = 'top' | 'bottom' | 'left' | 'right' | 'inline-start' | 'inline-end';
export type PopupAlign = 'start' | 'center' | 'end';

export interface PopoverProps extends NoStyleProps {
  /** The element that opens the popover, usually a `Button`. */
  trigger: ReactElement;
  /** Heading of the popover, also its accessible name. */
  title: ReactNode;
  /** The content: a filter, a short form, a few values. */
  children: ReactNode;
  /**
   * Width: sm 240 px, md 320 px, lg 400 px.
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Side of the trigger to open on. Flips when there is no room.
   * @default 'bottom'
   */
  side?: PopupSide;
  /**
   * Alignment along that side.
   * @default 'start'
   */
  align?: PopupAlign;
  /** Controlled open state. */
  open?: boolean;
  /** Called when the popover opens or closes. */
  onOpenChange?: (open: boolean) => void;
}

/** A floating panel anchored to a trigger, for choosing or editing a value in place. */
export function Popover({
  trigger,
  title,
  children,
  size = 'md',
  side = 'bottom',
  align = 'start',
  open,
  onOpenChange,
}: PopoverProps) {
  const container = usePortalContainer();
  return (
    <BasePopover.Root
      open={open}
      onOpenChange={onOpenChange ? (next) => onOpenChange(next) : undefined}
    >
      <BasePopover.Trigger render={trigger} />
      <BasePopover.Portal container={container}>
        <PortalNesting>
          <BasePopover.Positioner
            className="ns-popup-positioner"
            side={side}
            align={align}
            sideOffset={6}
            collisionPadding={8}
          >
            <BasePopover.Popup className="ns-popup ns-popover" data-size={size}>
              <BasePopover.Title className="ns-popover-title">{title}</BasePopover.Title>
              {children}
            </BasePopover.Popup>
          </BasePopover.Positioner>
        </PortalNesting>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}

export interface PopoverCloseProps extends NoStyleProps {
  /** A `Button` that closes the popover when clicked, such as Apply. */
  children: ReactElement;
}

/** Makes its child close the surrounding popover. */
export function PopoverClose({ children }: PopoverCloseProps) {
  return <BasePopover.Close render={children} />;
}
