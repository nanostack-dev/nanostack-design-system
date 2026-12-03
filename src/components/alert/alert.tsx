import { CheckCircle, Info, Warning, WarningOctagon, X } from '@phosphor-icons/react';
import type { ReactNode } from 'react';

import type { ClosedProps, StatusTone } from '../../lib/types';
import { IconButton } from '../button/button';

export type AlertLive = 'off' | 'polite' | 'assertive';

interface AlertOwnProps {
  /**
   * Meaning, shown by the icon and the soft background. Pick the tone from the message, not the look.
   * @default 'info'
   */
  tone?: StatusTone;
  /** A short summary in one line: "Monitor paused". The details go in `children`. */
  title: ReactNode;
  /**
   * How a screen reader announces the alert. `polite` (role `status`) waits for a pause and suits
   * messages on the page at load; `assertive` (role `alert`) interrupts, so use it only for a
   * `critical` or `warning` message that appears after an action; `off` adds no live role.
   * @default 'polite'
   */
  live?: AlertLive;
  /** A button the person can press to fix or follow up, such as "Retry". Pass a `Button` with `size="sm"`. */
  action?: ReactNode;
  /** Shows a close button when set, and calls it when pressed. The parent removes the alert. */
  onDismiss?: () => void;
  /**
   * Accessible name of the close button; translate it for other languages.
   * @default 'Dismiss'
   */
  dismissLabel?: string;
  /** The description: one or two sentences that say what happened and what to do. */
  children?: ReactNode;
}

export type AlertProps = ClosedProps<'div', AlertOwnProps>;

const ICONS = {
  neutral: Info,
  info: Info,
  success: CheckCircle,
  warning: Warning,
  critical: WarningOctagon,
} as const;

const ROLES = { off: undefined, polite: 'status', assertive: 'alert' } as const;

/** An inline message about the page or a section of it, with an optional action. */
export function Alert({
  tone = 'info',
  title,
  live = 'polite',
  action,
  onDismiss,
  dismissLabel = 'Dismiss',
  children,
  ...rest
}: AlertProps) {
  const Icon = ICONS[tone];
  return (
    <div {...rest} className="ns-alert" role={ROLES[live]} data-tone={tone}>
      <span className="ns-alert-icon" aria-hidden="true">
        <Icon weight="fill" />
      </span>
      <div className="ns-alert-body">
        <p className="ns-alert-title">{title}</p>
        {children ? <div className="ns-alert-description">{children}</div> : null}
        {action ? <div className="ns-alert-action">{action}</div> : null}
      </div>
      {onDismiss ? (
        <span className="ns-alert-dismiss">
          <IconButton icon={<X />} label={dismissLabel} size="sm" onClick={onDismiss} />
        </span>
      ) : null}
    </div>
  );
}
