import { Button as BaseButton } from '@base-ui/react/button';
import type { ReactNode } from 'react';

import { cx } from '../../lib/cx';
import type { ClosedProps, Size, Width } from '../../lib/types';
import { useDesignSystem } from '../../provider/provider';
import { Spinner } from '../spinner/spinner';

export type ButtonVariant = 'solid' | 'soft' | 'outline' | 'ghost';
export type ButtonTone = 'neutral' | 'accent' | 'critical';

interface ButtonOwnProps {
  /**
   * Visual weight. Use `solid` with `tone="accent"` for the one primary action of a view.
   * @default 'outline'
   */
  variant?: ButtonVariant;
  /**
   * Meaning. `critical` is for destructive actions.
   * @default 'neutral'
   */
  tone?: ButtonTone;
  /**
   * Height and text size. Follows the density of the provider.
   * @default 'md'
   */
  size?: Size;
  /**
   * `fill` stretches the button to the width of its container.
   * @default 'auto'
   */
  width?: Width;
  /** Icon before the label. Pass a Phosphor icon element. */
  leading?: ReactNode;
  /** Icon after the label, such as a caret for a menu. */
  trailing?: ReactNode;
  /**
   * Shows a spinner, keeps the width and blocks clicks. The button stays focusable
   * and announces itself as busy.
   * @default false
   */
  loading?: boolean;
  /** The label. Keep it a verb: "Save flow", not "OK". */
  children: ReactNode;
}

export type ButtonProps = ClosedProps<'button', ButtonOwnProps>;

/** Triggers an action. For navigation, use `ButtonLink`. */
export function Button({
  variant = 'outline',
  tone = 'neutral',
  size = 'md',
  width = 'auto',
  leading,
  trailing,
  loading = false,
  disabled,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <BaseButton
      {...rest}
      type={type}
      disabled={disabled || loading}
      focusableWhenDisabled={loading}
      aria-busy={loading || undefined}
      className={cx('ns-button', 'ns-focus-ring')}
      data-variant={variant}
      data-tone={tone}
      data-size={size}
      data-width={width}
      data-loading={loading || undefined}
    >
      <ButtonContent leading={leading} trailing={trailing} loading={loading}>
        {children}
      </ButtonContent>
    </BaseButton>
  );
}

function ButtonContent({
  leading,
  trailing,
  loading,
  children,
}: Pick<ButtonOwnProps, 'leading' | 'trailing' | 'loading' | 'children'>) {
  return (
    <>
      {loading ? (
        <span className="ns-button-spinner" aria-hidden="true">
          <Spinner size="sm" label="" />
        </span>
      ) : null}
      <span className="ns-button-content">
        {leading ? (
          <span className="ns-button-icon" aria-hidden="true">
            {leading}
          </span>
        ) : null}
        <span className="ns-button-label">{children}</span>
        {trailing ? (
          <span className="ns-button-icon" aria-hidden="true">
            {trailing}
          </span>
        ) : null}
      </span>
    </>
  );
}

export type ButtonLinkProps = ClosedProps<
  'a',
  Omit<ButtonOwnProps, 'loading'> & {
    /** Destination. Rendered with the provider's `linkComponent`. */
    href: string;
  }
>;

/** Looks like a button, navigates like a link. Uses the product router. */
export function ButtonLink({
  variant = 'outline',
  tone = 'neutral',
  size = 'md',
  width = 'auto',
  leading,
  trailing,
  children,
  href,
  ...rest
}: ButtonLinkProps) {
  const { linkComponent: LinkComponent } = useDesignSystem();
  return (
    <LinkComponent
      {...rest}
      href={href}
      className={cx('ns-button', 'ns-focus-ring')}
      data-variant={variant}
      data-tone={tone}
      data-size={size}
      data-width={width}
    >
      <ButtonContent leading={leading} trailing={trailing}>
        {children}
      </ButtonContent>
    </LinkComponent>
  );
}

export type IconButtonProps = ClosedProps<
  'button',
  Omit<ButtonOwnProps, 'leading' | 'trailing' | 'children' | 'width'> & {
    /** The icon. */
    icon: ReactNode;
    /** Accessible name, also shown as a tooltip by products that wrap it in `Tooltip`. Required. */
    label: string;
  }
>;

/** A square button with only an icon. `label` names it for screen readers. */
export function IconButton({
  variant = 'ghost',
  tone = 'neutral',
  size = 'md',
  icon,
  label,
  loading = false,
  disabled,
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <BaseButton
      {...rest}
      type={type}
      aria-label={label}
      disabled={disabled || loading}
      focusableWhenDisabled={loading}
      aria-busy={loading || undefined}
      className={cx('ns-button', 'ns-focus-ring')}
      data-variant={variant}
      data-tone={tone}
      data-size={size}
      data-icon-only=""
      data-loading={loading || undefined}
    >
      {loading ? (
        <span className="ns-button-spinner" aria-hidden="true">
          <Spinner size="sm" label="" />
        </span>
      ) : null}
      <span className="ns-button-content">
        <span className="ns-button-icon" aria-hidden="true">
          {icon}
        </span>
      </span>
    </BaseButton>
  );
}
