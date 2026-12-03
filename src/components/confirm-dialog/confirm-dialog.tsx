import { AlertDialog } from '@base-ui/react/alert-dialog';
import { useId, useState, type ReactElement, type ReactNode } from 'react';

import type { NoStyleProps } from '../../lib/types';
import { PortalNesting, usePortalContainer } from '../../provider/provider';
import { Alert } from '../alert/alert';
import { Button } from '../button/button';

export interface ConfirmDialogProps extends NoStyleProps {
  /** The question, naming the object: "Delete Checkout webhook?" */
  title: ReactNode;
  /** What will be lost and whether it can be undone. */
  description: ReactNode;
  /** The verb of the action, repeated from the title: "Delete flow". */
  confirmLabel: string;
  /**
   * Label of the button that keeps things as they are.
   * @default 'Cancel'
   */
  cancelLabel?: string;
  /**
   * `critical` for destructive actions; `accent` for irreversible but safe ones, such as publishing.
   * @default 'critical'
   */
  tone?: 'critical' | 'accent';
  /**
   * Runs the action. Return a promise to keep the dialog open with a busy button until it settles;
   * the dialog closes when it resolves and stays open when it rejects.
   */
  onConfirm: () => void | PromiseLike<void>;
  /**
   * Called with the error when `onConfirm` throws or rejects. The dialog stays open and shows the
   * error message; use this to report it to your logging.
   */
  onError?: (error: unknown) => void;
  /**
   * Asks people to type this text, usually the object's name, before the action is allowed.
   * Use it only when a lot is lost.
   */
  confirmationText?: string;
  /** The element that opens the dialog. Omit it to control the dialog with `open`. */
  trigger?: ReactElement;
  /** Extra detail between the description and the buttons, such as a list of what will be removed. */
  children?: ReactNode;
  /** Controlled open state. */
  open?: boolean;
  /** Called when the dialog opens or closes. */
  onOpenChange?: (open: boolean) => void;
}

/** Asks for confirmation before a destructive or irreversible action. */
export function ConfirmDialog({
  title,
  description,
  confirmLabel,
  cancelLabel = 'Cancel',
  tone = 'critical',
  onConfirm,
  onError,
  confirmationText,
  trigger,
  children,
  open: openProp,
  onOpenChange,
}: ConfirmDialogProps) {
  const container = usePortalContainer();
  const [openState, setOpenState] = useState(false);
  const [busy, setBusy] = useState(false);
  const [typed, setTyped] = useState('');
  const [error, setError] = useState<string | null>(null);
  const inputId = useId();
  const open = openProp ?? openState;

  const setOpen = (next: boolean) => {
    if (busy && !next) return;
    if (!next) {
      setTyped('');
      setError(null);
    }
    setOpenState(next);
    onOpenChange?.(next);
  };

  const confirm = async () => {
    setError(null);
    setBusy(true);
    try {
      await onConfirm();
    } catch (caught) {
      setBusy(false);
      setError(
        caught instanceof Error && caught.message ? caught.message : 'The action did not complete.',
      );
      onError?.(caught);
      return;
    }
    setBusy(false);
    setOpen(false);
  };

  const blocked = confirmationText !== undefined && typed !== confirmationText;

  return (
    <AlertDialog.Root open={open} onOpenChange={(next) => setOpen(next)}>
      {trigger ? <AlertDialog.Trigger render={trigger} /> : null}
      <AlertDialog.Portal container={container}>
        <PortalNesting>
          <AlertDialog.Backdrop className="ns-backdrop" />
          <AlertDialog.Viewport className="ns-dialog-viewport">
            <AlertDialog.Popup className="ns-dialog ns-confirm-dialog" data-size="sm">
              <div className="ns-dialog-header">
                <div className="ns-dialog-heading">
                  <AlertDialog.Title className="ns-dialog-title">{title}</AlertDialog.Title>
                  <AlertDialog.Description className="ns-dialog-description">
                    {description}
                  </AlertDialog.Description>
                </div>
              </div>
              {children || confirmationText !== undefined || error ? (
                <div className="ns-dialog-body">
                  {children}
                  {error ? <Alert tone="critical" live="assertive" title={error} /> : null}
                  {confirmationText !== undefined ? (
                    <div className="ns-confirm-dialog-type">
                      <label htmlFor={inputId} className="ns-field-label">
                        Type <strong className="ns-confirm-dialog-text">{confirmationText}</strong>{' '}
                        to confirm
                      </label>
                      <span className="ns-control" data-size="md" data-width="fill">
                        <input
                          id={inputId}
                          className="ns-control-input"
                          value={typed}
                          onChange={(event) => setTyped(event.target.value)}
                          autoComplete="off"
                          spellCheck={false}
                        />
                      </span>
                    </div>
                  ) : null}
                </div>
              ) : null}
              <div className="ns-dialog-footer">
                <AlertDialog.Close render={<Button disabled={busy}>{cancelLabel}</Button>} />
                <Button
                  variant="solid"
                  tone={tone}
                  loading={busy}
                  disabled={blocked}
                  onClick={confirm}
                >
                  {confirmLabel}
                </Button>
              </div>
            </AlertDialog.Popup>
          </AlertDialog.Viewport>
        </PortalNesting>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
