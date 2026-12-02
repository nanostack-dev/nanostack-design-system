import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import type { ReactElement, ReactNode } from 'react';

import type { NoStyleProps } from '../../lib/types';
import { usePortalContainer } from '../../provider/provider';
import type { PopupSide } from '../popover/popover';

export interface TooltipProps extends NoStyleProps {
  /** A few words that name or explain the trigger. Plain text only; nothing interactive. */
  content: ReactNode;
  /** The element it describes: usually an `IconButton`. Must be focusable. */
  children: ReactElement;
  /** Keyboard shortcut shown after the text, such as `⌘K`. */
  shortcut?: string;
  /**
   * Side of the trigger to show on. Flips when there is no room.
   * @default 'top'
   */
  side?: PopupSide;
}

/** A short label that appears on hover and focus. */
export function Tooltip({ content, children, shortcut, side = 'top' }: TooltipProps) {
  const container = usePortalContainer();
  return (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger render={children} />
      <BaseTooltip.Portal container={container}>
        <BaseTooltip.Positioner
          className="ns-tooltip-positioner"
          side={side}
          sideOffset={6}
          collisionPadding={8}
        >
          <BaseTooltip.Popup className="ns-tooltip">
            {content}
            {shortcut ? <span className="ns-tooltip-shortcut">{shortcut}</span> : null}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}
