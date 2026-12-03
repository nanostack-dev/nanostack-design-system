import type { Ref } from 'react';

import type { NoStyleProps } from '../../lib/types';

export interface KbdProps extends NoStyleProps {
  /**
   * Keys of the shortcut, in order. Use symbols for modifiers: `['⌘', 'K']`.
   * Each key renders in its own box.
   */
  keys: readonly string[];
  /**
   * Spoken form for screen readers, such as "Command K". Defaults to the keys joined by spaces.
   */
  label?: string;
  ref?: Ref<HTMLElement>;
}

/** A keyboard shortcut. */
export function Kbd({ keys, label, ...rest }: KbdProps) {
  return (
    <kbd {...rest} className="ns-kbd">
      <span className="ns-visually-hidden">{label ?? keys.join(' ')}</span>
      {keys.map((key, index) => (
        <kbd key={`${key}-${index}`} className="ns-kbd-key" aria-hidden="true">
          {key}
        </kbd>
      ))}
    </kbd>
  );
}
