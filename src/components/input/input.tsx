import { Input as BaseInput } from '@base-ui/react/input';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import { cx } from '../../lib/cx';
import type { NoStyleProps, Size, Width } from '../../lib/types';

type BaseInputProps = ComponentPropsWithRef<typeof BaseInput>;

export interface InputProps
  extends NoStyleProps,
    Omit<BaseInputProps, 'className' | 'style' | 'render' | 'size'> {
  /**
   * Height and text size. Follows the density of the provider.
   * @default 'md'
   */
  size?: Size;
  /**
   * `fill` takes the width of the field; `auto` fits short values such as a port number.
   * @default 'fill'
   */
  width?: Width;
  /** Icon or short text before the value, such as a search icon or `https://`. */
  leading?: ReactNode;
  /** Icon, unit or small action after the value, such as `ms` or a copy button. */
  trailing?: ReactNode;
  /** Called with the new value on every change. */
  onValueChange?: BaseInputProps['onValueChange'];
}

/** A single-line text input. Put it in a `Field` for its label. */
export function Input({ size = 'md', width = 'fill', leading, trailing, disabled, readOnly, ...rest }: InputProps) {
  return (
    <span
      className="ns-control ns-input"
      data-size={size}
      data-width={width}
      data-disabled={disabled || undefined}
      data-readonly={readOnly || undefined}
    >
      {leading ? (
        <span className="ns-control-adornment" aria-hidden={typeof leading === 'string' ? undefined : true}>
          {leading}
        </span>
      ) : null}
      <BaseInput {...rest} disabled={disabled} readOnly={readOnly} className={cx('ns-control-input')} />
      {trailing ? <span className="ns-control-adornment">{trailing}</span> : null}
    </span>
  );
}
