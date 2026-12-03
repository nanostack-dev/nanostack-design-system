import type { Ref } from 'react';

import type { ClosedProps } from '../../lib/types';

export type SkeletonWidth = '1/4' | '1/2' | '3/4' | 'full';
export type SkeletonHeight = 'sm' | 'md' | 'lg' | 'xl';
export type SkeletonSize = 'xs' | 'sm' | 'md' | 'lg';

interface SkeletonOwnProps {
  /**
   * What is loading: `text` for lines of copy, `rect` for a block such as a card or an image, `circle` for an avatar.
   * @default 'text'
   */
  shape?: 'text' | 'rect' | 'circle';
  /**
   * Width as a share of the container. Text defaults to `full` with a shorter last line; a rect defaults to `full`.
   * Ignored for `circle`.
   * @default 'full'
   */
  width?: SkeletonWidth;
  /** Height of a `rect`: sm 36 px (a control), md 64 px, lg 80 px, xl 160 px. Text and circle ignore it. */
  height?: SkeletonHeight;
  /**
   * Diameter of a `circle`, the same sizes as `Avatar`: xs 24, sm 30, md 36, lg 44 px.
   * @default 'md'
   */
  size?: SkeletonSize;
  /**
   * Number of lines for `text`. With more than one, the last line is shorter, like real copy.
   * @default 1
   */
  lines?: number;
  ref?: Ref<HTMLSpanElement>;
}

export type SkeletonProps = ClosedProps<'span', SkeletonOwnProps>;

/**
 * A placeholder shaped like the content that is loading. It is hidden from screen readers:
 * set `aria-busy="true"` on the container that loads, and remove it when the content arrives.
 */
export function Skeleton({
  shape = 'text',
  width = 'full',
  height = 'md',
  size = 'md',
  lines = 1,
  ...rest
}: SkeletonProps) {
  if (shape === 'text') {
    const count = Math.max(1, Math.floor(lines));
    return (
      <span {...rest} className="ns-skeleton-lines" aria-hidden="true" data-width={width}>
        {Array.from({ length: count }, (_, index) => (
          <span
            key={index}
            className="ns-skeleton"
            data-shape="text"
            data-last={count > 1 && index === count - 1 ? '' : undefined}
          />
        ))}
      </span>
    );
  }
  return (
    <span
      {...rest}
      className="ns-skeleton"
      aria-hidden="true"
      data-shape={shape}
      data-width={shape === 'rect' ? width : undefined}
      data-height={shape === 'rect' ? height : undefined}
      data-size={shape === 'circle' ? size : undefined}
    />
  );
}
