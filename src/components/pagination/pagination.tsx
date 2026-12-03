import { CaretLeft, CaretRight } from '@phosphor-icons/react';
import type { ReactNode } from 'react';

import type { NoStyleProps } from '../../lib/types';
import { IconButton } from '../button/button';

export interface PaginationProps extends NoStyleProps {
  /** The current page, starting at 1. */
  page: number;
  /** Called with the new page when people press Previous or Next. */
  onPageChange: (page: number) => void;
  /** Number of items in the whole list. With `pageSize`, it gives the page count and the "1–50 of 1,284" summary. */
  total?: number;
  /** Items per page. Used with `total`. */
  pageSize?: number;
  /** Number of pages, when the total is unknown or the list is paged by something else. The summary reads "Page 1 of 12". */
  pageCount?: number;
  /**
   * Names the navigation landmark for screen readers.
   * @default 'Pagination'
   */
  label?: string;
  /** A control for the page size, such as a `Select`, shown before the summary. */
  pageSizeSlot?: ReactNode;
}

/** The summary and the Previous and Next buttons under a long list. */
export function Pagination({
  page,
  onPageChange,
  total,
  pageSize,
  pageCount,
  label = 'Pagination',
  pageSizeSlot,
}: PaginationProps) {
  const format = (value: number) => value.toLocaleString();
  const hasRange = total !== undefined && pageSize !== undefined && pageSize > 0;
  const pages = Math.max(1, pageCount ?? (hasRange ? Math.ceil(total / pageSize) : 1));
  const current = Math.min(Math.max(1, page), pages);

  let summary: string;
  if (hasRange) {
    const start = total === 0 ? 0 : (current - 1) * pageSize + 1;
    const end = Math.min(current * pageSize, total);
    summary = `${format(start)}–${format(end)} of ${format(total)}`;
  } else {
    summary = `Page ${format(current)} of ${format(pages)}`;
  }

  return (
    <nav className="ns-pagination" aria-label={label}>
      {pageSizeSlot ? <div className="ns-pagination-size">{pageSizeSlot}</div> : null}
      <p className="ns-pagination-summary" aria-live="polite">
        {summary}
      </p>
      <div className="ns-pagination-buttons">
        <IconButton
          icon={<CaretLeft />}
          label="Previous page"
          variant="outline"
          disabled={current <= 1}
          onClick={() => onPageChange(current - 1)}
        />
        <IconButton
          icon={<CaretRight />}
          label="Next page"
          variant="outline"
          disabled={current >= pages}
          onClick={() => onPageChange(current + 1)}
        />
      </div>
    </nav>
  );
}
