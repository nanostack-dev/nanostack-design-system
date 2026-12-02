import type { ReactNode, Ref } from 'react';

import type { NoStyleProps } from '../../lib/types';

export interface TableProps extends NoStyleProps {
  /** Names the table for screen readers. Shown as a caption only with `captionVisible`. */
  caption: string;
  /**
   * Shows the caption above the table.
   * @default false
   */
  captionVisible?: boolean;
  /**
   * Keeps the header visible while the table scrolls inside its container.
   * @default false
   */
  stickyHeader?: boolean;
  /**
   * `fixed` uses the column widths you set and truncates; `auto` sizes columns to their content.
   * @default 'auto'
   */
  layout?: 'auto' | 'fixed';
  /** `TableHeader`, `TableBody` and optionally `TableFooter`. */
  children: ReactNode;
  ref?: Ref<HTMLTableElement>;
}

/** A semantic table for a small, static set of rows. For sorting and selection, use DataTable. */
export function Table({
  caption,
  captionVisible = false,
  stickyHeader = false,
  layout = 'auto',
  children,
  ...rest
}: TableProps) {
  return (
    <div className="ns-table-scroll" data-sticky={stickyHeader || undefined}>
      <table {...rest} className="ns-table" data-layout={layout}>
        <caption className={captionVisible ? 'ns-table-caption' : 'ns-visually-hidden'}>
          {caption}
        </caption>
        {children}
      </table>
    </div>
  );
}

export interface TableSectionProps extends NoStyleProps {
  /** `TableRow` elements. */
  children: ReactNode;
}

/** The header rows. */
export function TableHeader({ children }: TableSectionProps) {
  return <thead className="ns-table-header">{children}</thead>;
}

/** The body rows. */
export function TableBody({ children }: TableSectionProps) {
  return <tbody className="ns-table-body">{children}</tbody>;
}

/** Totals or a summary row. */
export function TableFooter({ children }: TableSectionProps) {
  return <tfoot className="ns-table-footer">{children}</tfoot>;
}

export interface TableRowProps extends NoStyleProps {
  /** `TableHead` or `TableCell` elements. */
  children: ReactNode;
  /**
   * Highlights the row, such as the one open in a side sheet.
   * @default false
   */
  selected?: boolean;
  ref?: Ref<HTMLTableRowElement>;
}

/** One row. */
export function TableRow({ children, selected = false, ...rest }: TableRowProps) {
  return (
    <tr
      {...rest}
      className="ns-table-row"
      data-selected={selected || undefined}
      aria-selected={selected || undefined}
    >
      {children}
    </tr>
  );
}

export type TableAlign = 'start' | 'center' | 'end';
export type TableColumnWidth = 'xs' | 'sm' | 'md' | 'lg' | 'fill';

interface CellOwnProps extends NoStyleProps {
  /** The content. */
  children?: ReactNode;
  /**
   * Horizontal alignment. Numbers align to the end.
   * @default 'start'
   */
  align?: TableAlign;
  /**
   * Same-width digits and end alignment, for numbers and durations.
   * @default false
   */
  numeric?: boolean;
  /**
   * Monospace, for IDs and paths.
   * @default false
   */
  mono?: boolean;
  /**
   * Cuts the content to one line. Pair it with a `title` or a tooltip that shows the full value.
   * @default false
   */
  truncate?: boolean;
  /** Full value shown by the browser on hover; use it with `truncate`. */
  title?: string;
  /** Number of columns the cell spans. */
  colSpan?: number;
}

export interface TableHeadProps extends CellOwnProps {
  /**
   * Column width with `layout="fixed"`: xs 64, sm 120, md 180, lg 280 px, or `fill` for the rest.
   */
  width?: TableColumnWidth;
  /**
   * `col` for a column header; `row` for the first cell of a row that names it.
   * @default 'col'
   */
  scope?: 'col' | 'row';
  /** Current sort, announced to screen readers. DataTable sets it. */
  sort?: 'ascending' | 'descending' | 'none';
}

/** A header cell. */
export function TableHead({
  children,
  align = 'start',
  numeric = false,
  mono = false,
  truncate = false,
  width,
  scope = 'col',
  sort,
  title,
  colSpan,
}: TableHeadProps) {
  return (
    <th
      className="ns-table-head"
      scope={scope}
      aria-sort={sort}
      title={title}
      colSpan={colSpan}
      data-align={numeric ? 'end' : align}
      data-mono={mono || undefined}
      data-truncate={truncate || undefined}
      data-width={width}
    >
      {children}
    </th>
  );
}

export type TableCellProps = CellOwnProps;

/** A data cell. */
export function TableCell({
  children,
  align = 'start',
  numeric = false,
  mono = false,
  truncate = false,
  title,
  colSpan,
}: TableCellProps) {
  return (
    <td
      className="ns-table-cell"
      title={title}
      colSpan={colSpan}
      data-align={numeric ? 'end' : align}
      data-numeric={numeric || undefined}
      data-mono={mono || undefined}
      data-truncate={truncate || undefined}
    >
      {children}
    </td>
  );
}
