import { ScrollArea as BaseScrollArea } from '@base-ui/react/scroll-area';
import { useEffect, useRef, useState, type ReactNode, type Ref } from 'react';

import type { NoStyleProps } from '../../lib/types';

export type ScrollAreaOrientation = 'vertical' | 'horizontal' | 'both';
export type ScrollAreaMaxHeight = 'none' | 'sm' | 'md' | 'lg';
export type ScrollAreaHeight = 'auto' | 'fill';

export interface ScrollAreaProps extends NoStyleProps {
  /** Names the scrolling region for screen readers: "Run log", "Request headers". */
  label: string;
  /**
   * Which directions scroll. `horizontal` and `both` let the content keep its natural width.
   * @default 'vertical'
   */
  orientation?: ScrollAreaOrientation;
  /**
   * Height limit: sm 320 px, md 480 px, lg 640 px. `none` lets the area grow, so it scrolls only
   * when a parent limits its height.
   * @default 'none'
   */
  maxHeight?: ScrollAreaMaxHeight;
  /**
   * `fill` takes the height its parent gives it, such as the rest of a flex column or a grid row,
   * and scrolls inside it: a side panel's list, a log under a toolbar. In a flex column or grid
   * that sizes to its content the area is as tall as its content, and with a max height it scrolls
   * once it reaches it. A child with `height: 100%` is at least as tall as the area, and exactly as
   * tall in a horizontal area, so columns that scroll on their own run to its bottom. `auto` grows
   * with the content.
   * @default 'auto'
   */
  height?: ScrollAreaHeight;
  /**
   * Receives the scrolling element, for code that needs it: a virtualizer's scroll element, a
   * scroll listener, `scrollTop`. Never style it.
   */
  viewportRef?: Ref<HTMLDivElement>;
  /** The scrolling content. */
  children: ReactNode;
}

function assignRef<T>(ref: Ref<T> | undefined, value: T | null) {
  if (typeof ref === 'function') ref(value);
  else if (ref) (ref as { current: T | null }).current = value;
}

/** A scroll container with thin overlay scrollbars that appear on hover and while scrolling. */
export function ScrollArea({
  label,
  orientation = 'vertical',
  maxHeight = 'none',
  height = 'auto',
  viewportRef: externalViewportRef,
  children,
}: ScrollAreaProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  // Hands the scrolling element to the caller once it exists, and takes it back on unmount.
  useEffect(() => {
    assignRef(externalViewportRef, viewportRef.current);
    return () => assignRef(externalViewportRef, null);
  }, [externalViewportRef]);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport) return;
    const measure = () => {
      setScrolls(
        viewport.scrollHeight > viewport.clientHeight + 1 ||
          viewport.scrollWidth > viewport.clientWidth + 1,
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    if (content) observer.observe(content);
    return () => observer.disconnect();
  }, []);

  const vertical = orientation !== 'horizontal';
  const horizontal = orientation !== 'vertical';
  return (
    <BaseScrollArea.Root
      className="ns-scroll-area"
      data-orientation={orientation}
      data-max-height={maxHeight}
      data-height={height}
    >
      <BaseScrollArea.Viewport
        ref={viewportRef}
        className="ns-scroll-area-viewport ns-focus-ring"
        role={scrolls ? 'region' : undefined}
        aria-label={scrolls ? label : undefined}
        tabIndex={scrolls ? 0 : undefined}
      >
        <BaseScrollArea.Content
          ref={contentRef}
          className="ns-scroll-area-content"
          // Base UI sizes the content to fit its widest line. A vertical area must keep its
          // container's width instead, or one truncated row widens the whole area.
          style={horizontal ? undefined : { minWidth: 0 }}
        >
          {children}
        </BaseScrollArea.Content>
      </BaseScrollArea.Viewport>
      {vertical ? (
        <BaseScrollArea.Scrollbar className="ns-scroll-area-scrollbar" orientation="vertical">
          <BaseScrollArea.Thumb className="ns-scroll-area-thumb" />
        </BaseScrollArea.Scrollbar>
      ) : null}
      {horizontal ? (
        <BaseScrollArea.Scrollbar className="ns-scroll-area-scrollbar" orientation="horizontal">
          <BaseScrollArea.Thumb className="ns-scroll-area-thumb" />
        </BaseScrollArea.Scrollbar>
      ) : null}
      {vertical && horizontal ? <BaseScrollArea.Corner /> : null}
    </BaseScrollArea.Root>
  );
}
