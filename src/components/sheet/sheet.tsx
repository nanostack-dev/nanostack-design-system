import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { X } from '@phosphor-icons/react';
import type { ReactElement, ReactNode, RefObject } from 'react';

import type { NoStyleProps } from '../../lib/types';
import { PortalNesting, usePortalContainer } from '../../provider/provider';
import { IconButton } from '../button/button';

export interface SheetProps extends NoStyleProps {
  /** Names the thing inspected: "Run 2f9a41". Rendered as the sheet's h2 and its accessible name. */
  title: ReactNode;
  /** One line under the title: status, owner or when it happened. */
  description?: ReactNode;
  /**
   * The element that opens the sheet, usually a `Button` or a row action. Omit it to control the
   * sheet with `open` and `onOpenChange`, for example from the URL of the open row.
   */
  trigger?: ReactElement;
  /** The body: details of the row, or a short form to edit it. */
  children?: ReactNode;
  /** Actions, right-aligned: `Close` or Cancel first, the one primary `Button` last. */
  footer?: ReactNode;
  /**
   * Width: sm 400 px for a few fields, md 520 px for details, lg 720 px for a request and response
   * side by side.
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Space around the body. `none` lets a list, a table or sectioned content touch the sheet's
   * edges, so its dividers run from edge to edge; the header and footer keep their padding.
   * @default 'md'
   */
  padding?: 'none' | 'md';
  /**
   * `true` dims the page, locks its scroll and traps focus. `false` keeps the list behind usable, so
   * people can open another row without closing the sheet first; a click outside does not close it.
   * @default true
   */
  modal?: boolean;
  /** Controlled open state. */
  open?: boolean;
  /**
   * Open state on first render, when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean;
  /** Called when the sheet opens or closes, from the trigger, Escape, the close button or a click on the backdrop. */
  onOpenChange?: (open: boolean) => void;
  /** Element to focus on open. Defaults to the close button, the first focusable element. Point it at the first field of a quick edit. */
  initialFocus?: RefObject<HTMLElement | null>;
}

/** A panel that slides in from the end side to inspect or quickly edit a row without leaving the list. */
export function Sheet({
  title,
  description,
  trigger,
  children,
  footer,
  size = 'md',
  padding = 'md',
  modal = true,
  open,
  defaultOpen,
  onOpenChange,
  initialFocus,
}: SheetProps) {
  const container = usePortalContainer();
  return (
    <BaseDialog.Root
      open={open}
      defaultOpen={defaultOpen}
      modal={modal}
      disablePointerDismissal={!modal}
      onOpenChange={onOpenChange ? (next) => onOpenChange(next) : undefined}
    >
      {trigger ? <BaseDialog.Trigger render={trigger} /> : null}
      <BaseDialog.Portal container={container}>
        <PortalNesting>
          {modal ? <BaseDialog.Backdrop className="ns-backdrop" /> : null}
          <BaseDialog.Popup
            className="ns-sheet"
            data-size={size}
            data-modal={modal || undefined}
            initialFocus={initialFocus}
          >
            <div className="ns-dialog-header ns-sheet-header">
              <div className="ns-dialog-heading">
                <BaseDialog.Title className="ns-dialog-title">{title}</BaseDialog.Title>
                {description ? (
                  <BaseDialog.Description className="ns-dialog-description">
                    {description}
                  </BaseDialog.Description>
                ) : null}
              </div>
              <BaseDialog.Close
                render={<IconButton icon={<X />} label="Close" size="sm" variant="ghost" />}
              />
            </div>
            {children ? (
              <div className="ns-dialog-body ns-sheet-body" data-padding={padding}>
                {children}
              </div>
            ) : null}
            {footer ? <div className="ns-dialog-footer">{footer}</div> : null}
          </BaseDialog.Popup>
        </PortalNesting>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
