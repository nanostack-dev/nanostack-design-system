import { Input as BaseInput } from '@base-ui/react/input';
import type { ComponentPropsWithRef, CSSProperties } from 'react';

import type { NoStyleProps, Size, Width } from '../../lib/types';

type NativeTextareaProps = ComponentPropsWithRef<'textarea'>;

export interface TextareaProps
  extends NoStyleProps, Omit<NativeTextareaProps, 'className' | 'style' | 'size'> {
  /**
   * Text size and padding. Follows the density of the provider.
   * @default 'md'
   */
  size?: Size;
  /**
   * `fill` takes the width of the field; `auto` keeps the native width.
   * @default 'fill'
   */
  width?: Width;
  /**
   * Lines shown when the field is empty. Where the browser supports it, the field then grows with its content.
   * @default 3
   */
  rows?: number;
  /** Largest height in lines before the field scrolls. Without it the field grows with its content. */
  maxRows?: number;
  /**
   * Monospace text, for JSON bodies, headers and other code-like values.
   * @default false
   */
  mono?: boolean;
  /** Called with the new value on every change. */
  onValueChange?: ComponentPropsWithRef<typeof BaseInput>['onValueChange'];
}

/** A multi-line text input that grows with its content. Put it in a `Field` for its label. */
export function Textarea({
  size = 'md',
  width = 'fill',
  rows = 3,
  maxRows,
  mono = false,
  ...rest
}: TextareaProps) {
  const vars = { '--_rows': rows, '--_max-rows': maxRows } as CSSProperties;
  return (
    <span
      className="ns-control ns-textarea"
      data-size={size}
      data-width={width}
      data-mono={mono || undefined}
      style={vars}
    >
      <BaseInput
        {...(rest as object)}
        render={<textarea rows={rows} />}
        className="ns-control-input ns-textarea-input"
      />
    </span>
  );
}
