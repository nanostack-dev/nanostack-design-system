import { ScrollArea as BaseScrollArea } from '@base-ui/react/scroll-area';
import { useEffect, useRef, useState, type ReactNode } from 'react';

import type { NoStyleProps } from '../../lib/types';

export type ScrollAreaOrientation = 'vertical' | 'horizontal' | 'both';
export type ScrollAreaMaxHeight = 'none' | 'sm' | 'md' | 'lg';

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
  /** The scrolling content. */
  children: ReactNode;
}

/** A scroll container with thin overlay scrollbars that appear on hover and while scrolling. */
export function ScrollArea({
  label,
  orientation = 'vertical',
  maxHeight = 'none',
  children,
}: ScrollAreaProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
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
    >
      <BaseScrollArea.Viewport
        ref={viewportRef}
        className="ns-scroll-area-viewport ns-focus-ring"
        role={scrolls ? 'region' : undefined}
        aria-label={scrolls ? label : undefined}
        tabIndex={scrolls ? 0 : undefined}
      >
        <BaseScrollArea.Content ref={contentRef} className="ns-scroll-area-content">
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
