import type { CSSProperties, ElementType, ReactNode, Ref } from 'react';

import { cx } from '../../lib/cx';
import { spaceVar, type Space } from '../../lib/types';

export type BoxBackground = 'canvas' | 'subtle' | 'surface' | 'raised' | 'sunken';
export type BoxMaxWidth = 'xs' | 'sm' | 'md' | 'lg' | 'form' | 'reading' | 'page';

export interface BoxProps {
  /**
   * Element to render.
   * @default 'div'
   */
  as?: ElementType;
  /** Padding on all sides, from the spacing scale. */
  padding?: Space;
  /** Horizontal padding; overrides `padding` on that axis. */
  paddingX?: Space;
  /** Vertical padding; overrides `padding` on that axis. */
  paddingY?: Space;
  /** Background from the surface tokens. */
  background?: BoxBackground;
  /** Draws a border with the given token. */
  border?: 'subtle' | 'default' | 'strong';
  /** Corner radius token. */
  radius?: 'sm' | 'md' | 'lg' | 'xl';
  /** Shadow token. */
  shadow?: 'xs' | 'sm' | 'md' | 'lg';
  /** Caps the width: xs 320, sm 480, md 640, lg 960, form 640, reading 68ch, page 1440. */
  maxWidth?: BoxMaxWidth;
  /**
   * Escape hatch for product component files: tokens only. Box is the one
   * component that accepts a class. Pages never use it.
   */
  className?: string;
  /** Escape hatch for product component files: CSS custom properties only. */
  style?: CSSProperties;
  ref?: Ref<HTMLElement>;
  children?: ReactNode;
  id?: string;
  role?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
}

/** A plain element with token-based padding, background, border, radius and width. */
export function Box({
  as: Element = 'div',
  padding,
  paddingX,
  paddingY,
  background,
  border,
  radius,
  shadow,
  maxWidth,
  className,
  style,
  children,
  ...rest
}: BoxProps) {
  const vars = {
    '--_px': spaceVar(paddingX ?? padding),
    '--_py': spaceVar(paddingY ?? padding),
    ...style,
  } as CSSProperties;
  return (
    <Element
      {...rest}
      className={cx('ns-box', className)}
      style={vars}
      data-background={background}
      data-border={border}
      data-radius={radius}
      data-shadow={shadow}
      data-max-width={maxWidth}
    >
      {children}
    </Element>
  );
}
