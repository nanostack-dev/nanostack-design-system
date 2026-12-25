import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { X } from '@phosphor-icons/react';
import type { FormEvent, ReactElement, ReactNode, RefObject } from 'react';

import type { NoStyleProps } from '../../lib/types';
import { PortalNesting, usePortalContainer } from '../../provider/provider';
import { Button, IconButton, type ButtonProps } from '../button/button';

export interface DialogProps extends NoStyleProps {
  /** Names the task: "Create API key". Rendered as the dialog's h2 and its accessible name. */
  title: ReactNode;
  /** One or two sentences under the title: what happens, what to expect. */
  description?: ReactNode;
  /**
   * The element that opens the dialog, usually a `Button`. Omit it to control the dialog
   * with `open` and `onOpenChange`.
   */
  trigger?: ReactElement;
  /** The body: a few fields, a short message. */
  children?: ReactNode;
  /** Actions, right-aligned: `DialogClose` first, the primary `Button` last. */
  footer?: ReactNode;
  /**
   * Width: sm 400 px for a message or one field, md 520 px for up to three fields, lg 720 px
   * for a preview or a short table.
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  /** Controlled open state. */
  open?: boolean;
  /**
   * Open state on first render, when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean;
  /** Called when the dialog opens or closes, from the trigger, Escape, the close button or a click outside. */
  onOpenChange?: (open: boolean) => void;
  /**
   * Closes on a click outside. Turn it off for dialogs that hold typed input people would lose.
   * @default true
   */
  dismissible?: boolean;
  /**
   * Wraps the content in a form, so a `type="submit"` button in the footer submits it and Enter in
   * a field submits too. Call `event.preventDefault()` and close the dialog when done.
   */
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
  /** Element to focus on open. Defaults to the close button, the first focusable element. Point it at the first field of a form. */
  initialFocus?: RefObject<HTMLElement | null>;
}

/** A modal window for a short task that must finish before people move on. */
export function Dialog({
  title,
  description,
  trigger,
  children,
  footer,
  size = 'md',
  open,
  defaultOpen,
  onOpenChange,
  dismissible = true,
  onSubmit,
  initialFocus,
}: DialogProps) {
  const container = usePortalContainer();
  const content = (
    <>
      <div className="ns-dialog-header">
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
      {children ? <div className="ns-dialog-body">{children}</div> : null}
      {footer ? <div className="ns-dialog-footer">{footer}</div> : null}
    </>
  );
  return (
    <BaseDialog.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (next) => onOpenChange(next) : undefined}
      disablePointerDismissal={!dismissible}
    >
      {trigger ? <BaseDialog.Trigger render={trigger} /> : null}
      <BaseDialog.Portal container={container}>
        <PortalNesting>
          <BaseDialog.Backdrop className="ns-backdrop" />
          <BaseDialog.Viewport className="ns-dialog-viewport">
            <BaseDialog.Popup className="ns-dialog" data-size={size} initialFocus={initialFocus}>
              {onSubmit ? (
                <form className="ns-dialog-form" onSubmit={onSubmit} noValidate={false}>
                  {content}
                </form>
              ) : (
                content
              )}
            </BaseDialog.Popup>
          </BaseDialog.Viewport>
        </PortalNesting>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}

export type DialogCloseProps = ButtonProps;

/** A button that closes the surrounding dialog. Use it for Cancel. */
export function DialogClose({ children = 'Cancel', ...props }: Partial<DialogCloseProps>) {
  return <BaseDialog.Close render={<Button {...props}>{children}</Button>} />;
}
