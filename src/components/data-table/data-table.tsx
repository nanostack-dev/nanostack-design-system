import { ArrowDown, ArrowUp, ArrowsDownUp } from '@phosphor-icons/react';
import {
  Children,
  isValidElement,
  useId,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';

import type { NoStyleProps } from '../../lib/types';
import { useDesignSystem } from '../../provider/provider';
import { Button, ButtonLink, IconButton } from '../button/button';
import { Checkbox } from '../checkbox/checkbox';
import { Link } from '../link/link';
import {
  TableCell,
  TableHead,
  useScrollFrame,
  type TableAlign,
  type TableColumnWidth,
} from '../table/table';

export interface DataTableColumn<Row> {
  /** Stable id, used for sorting state. */
  id: string;
  /** Column header text; also the column's accessible name. */
  header: string;
  /** Renders the cell. */
  cell: (row: Row) => ReactNode;
  /** Value to sort by when `sortMode` is `client`. Setting it makes the column sortable. */
  sortValue?: (row: Row) => string | number | Date | null | undefined;
  /**
   * Whether people can sort by this column. With `sortMode="server"` a column is sortable when this is
   * true, even without `sortValue`. Only sortable columns get a sort button and `aria-sort`.
   * @default true when `sortValue` is set, otherwise false
   */
  sortable?: boolean;
  /** Horizontal alignment; numbers align to the end. */
  align?: TableAlign;
  /** Same-width digits and end alignment. */
  numeric?: boolean;
  /** Monospace, for IDs. */
  mono?: boolean;
  /** Cuts the cell to one line. */
  truncate?: boolean;
  /** Column width: xs 64, sm 120, md 180, lg 280 px, or fill. */
  width?: TableColumnWidth;
}

export interface DataTableSort {
  /** Column id. */
  id: string;
  /** Sort direction. */
  direction: 'ascending' | 'descending';
}

export interface DataTableProps<Row> extends NoStyleProps {
  /** The rows. Keep the array stable between renders. */
  data: readonly Row[];
  /** The columns, in display order. The first one names the row and opens it. */
  columns: readonly DataTableColumn<Row>[];
  /** Returns a stable, unique id for a row. */
  getRowId: (row: Row) => string;
  /** Names the table for screen readers: "Runs of Checkout webhook". */
  caption: string;
  /** Sort, when controlled. `null` means unsorted. */
  sort?: DataTableSort | null;
  /** Sort on first render, when uncontrolled. */
  defaultSort?: DataTableSort | null;
  /** Called when people change the sort. */
  onSortChange?: (sort: DataTableSort | null) => void;
  /**
   * `server`: only report the sort through `onSortChange`; the data arrives sorted. `client`: sort `data` here.
   * @default 'client'
   */
  sortMode?: 'client' | 'server';
  /**
   * Adds a checkbox column for selecting rows.
   * @default false
   */
  selectable?: boolean;
  /** Selected row ids, when controlled. */
  selection?: readonly string[];
  /** Called with the new selected row ids. */
  onSelectionChange?: (ids: string[]) => void;
  /** Actions for the selected rows, shown in a bar above the table while rows are selected. */
  bulkActions?: (ids: string[]) => ReactNode;
  /** Accessible label of a row's checkbox, such as the run id. Defaults to the row id. */
  rowLabel?: (row: Row) => string;
  /**
   * Opens a row, usually in a side sheet. The first cell becomes a button and the whole row is clickable.
   * With `rowHref` it is not used for the link; it still runs for rows whose first cell holds its own link or button.
   */
  onRowOpen?: (row: Row) => void;
  /**
   * Opens a row as a page. The first cell renders a real link through the provider's `linkComponent`,
   * so middle-click, copy link and open in a new tab work, and a click elsewhere on the row follows that
   * link. If the first cell's content already holds a link or a button, it is left as it is.
   */
  rowHref?: (row: Row) => string;
  /** Id of the row that is open, marked with an accent bar and `aria-current` while its sheet shows. */
  activeRowId?: string;
  /**
   * Shows placeholder rows while the data loads.
   * @default false
   */
  loading?: boolean;
  /** Shown instead of the rows when `data` is empty, usually an `EmptyState`. */
  empty?: ReactNode;
  /** Below the table, usually a `Pagination`. */
  footer?: ReactNode;
  /**
   * Keeps the header visible while the table scrolls inside its container.
   * @default false
   */
  stickyHeader?: boolean;
}

function compare(a: unknown, b: unknown): number {
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
}

const isMissing = (value: unknown) =>
  value === null || value === undefined || (typeof value === 'number' && Number.isNaN(value));

/** Stable: missing values always come last, ties keep the order of `data`. */
function sortRows<Row>(
  data: readonly Row[],
  value: (row: Row) => string | number | Date | null | undefined,
  direction: 'ascending' | 'descending',
): Row[] {
  const sign = direction === 'descending' ? -1 : 1;
  return data
    .map((row, index) => ({ row, index, key: value(row) }))
    .sort((a, b) => {
      const missingA = isMissing(a.key);
      const missingB = isMissing(b.key);
      if (missingA || missingB) {
        if (missingA && missingB) return a.index - b.index;
        return missingA ? 1 : -1;
      }
      return sign * compare(a.key, b.key) || a.index - b.index;
    })
    .map((entry) => entry.row);
}

const INTERACTIVE = [Link, Button, ButtonLink, IconButton];

/** Whether a node already holds a link or a button, which must not be wrapped in another. */
function holdsInteractive(node: ReactNode): boolean {
  let found = false;
  Children.forEach(node, (child) => {
    if (found || !isValidElement(child)) return;
    const type = child.type;
    if (
      type === 'a' ||
      type === 'button' ||
      type === 'input' ||
      INTERACTIVE.some((component) => component === type)
    ) {
      found = true;
      return;
    }
    const props = child.props as { children?: ReactNode };
    if (props.children) found = holdsInteractive(props.children);
  });
  return found;
}

const LOADING_ROWS = [0, 1, 2, 3, 4];

/** A table of records people sort, select and open. */
export function DataTable<Row>({
  data,
  columns,
  getRowId,
  caption,
  sort: sortProp,
  defaultSort = null,
  onSortChange,
  sortMode = 'client',
  selectable = false,
  selection: selectionProp,
  onSelectionChange,
  bulkActions,
  rowLabel,
  onRowOpen,
  rowHref,
  activeRowId,
  loading = false,
  empty,
  footer,
  stickyHeader = false,
}: DataTableProps<Row>) {
  const [sortState, setSortState] = useState<DataTableSort | null>(defaultSort);
  const [selectionState, setSelectionState] = useState<readonly string[]>([]);
  const { linkComponent: LinkComponent } = useDesignSystem();
  const headerRef = useRef<HTMLTableSectionElement>(null);
  const sort = sortProp === undefined ? sortState : sortProp;
  const captionId = useId();
  const frame = useScrollFrame(caption);

  // Ids that left `data` (after a bulk delete, a page change or a refetch) are not selected any more.
  const dataIds = useMemo(() => new Set(data.map(getRowId)), [data, getRowId]);
  const rawSelection = selectionProp ?? selectionState;
  const selection = useMemo(
    () => rawSelection.filter((id) => dataIds.has(id)),
    [rawSelection, dataIds],
  );
  const selected = useMemo(() => new Set(selection), [selection]);

  const isSortable = (column: DataTableColumn<Row>) =>
    (column.sortable ?? Boolean(column.sortValue)) &&
    (sortMode === 'server' || Boolean(column.sortValue));

  const rows = useMemo(() => {
    if (!sort || sortMode === 'server') return data;
    const column = columns.find((item) => item.id === sort.id);
    if (!column?.sortValue || column.sortable === false) return data;
    return sortRows(data, column.sortValue, sort.direction);
  }, [data, columns, sort, sortMode]);

  const setSort = (next: DataTableSort | null) => {
    setSortState(next);
    onSortChange?.(next);
  };
  const cycleSort = (id: string) => {
    if (sort?.id !== id) setSort({ id, direction: 'ascending' });
    else if (sort.direction === 'ascending') setSort({ id, direction: 'descending' });
    else setSort(null);
  };
  const setSelection = (ids: string[]) => {
    setSelectionState(ids);
    onSelectionChange?.(ids);
  };
  const clearSelection = () => {
    setSelection([]);
    // The bar unmounts with the button that has focus; keep focus in the table.
    headerRef.current?.querySelector<HTMLElement>('[role="checkbox"]')?.focus();
  };

  const ids = rows.map(getRowId);
  const selectedHere = ids.filter((id) => selected.has(id));
  const allSelected = ids.length > 0 && selectedHere.length === ids.length;
  const someSelected = selectedHere.length > 0 && !allSelected;

  const openFromRow = (event: MouseEvent<HTMLTableRowElement>, row: Row) => {
    // React events bubble through portals: a menu or dialog opened from a cell is not part of the row.
    if (!event.currentTarget.contains(event.target as Node)) return;
    if (!onRowOpen && !rowHref) return;
    if (
      (event.target as Element).closest(
        'a, button, input, label, [role="checkbox"], [role="menuitem"], [data-no-row-open]',
      )
    )
      return;
    if (window.getSelection()?.toString()) return;
    const link = rowHref
      ? event.currentTarget.querySelector<HTMLAnchorElement>('a[data-row-link]')
      : null;
    if (link) {
      // A real click on the link, so the router (or a new tab on a modifier key) handles it.
      link.dispatchEvent(
        new MouseEvent('click', {
          bubbles: true,
          cancelable: true,
          button: 0,
          ctrlKey: event.ctrlKey,
          metaKey: event.metaKey,
          shiftKey: event.shiftKey,
          altKey: event.altKey,
        }),
      );
      return;
    }
    onRowOpen?.(row);
  };

  const columnCount = columns.length + (selectable ? 1 : 0);
  const showEmpty = !loading && rows.length === 0 && empty;

  return (
    <div className="ns-data-table">
      {selectable ? (
        <span className="ns-visually-hidden" role="status" aria-live="polite">
          {selection.length > 0
            ? `${selection.length} ${selection.length === 1 ? 'row' : 'rows'} selected`
            : ''}
        </span>
      ) : null}
      {selectable && selection.length > 0 ? (
        <div className="ns-data-table-bulk" role="region" aria-label="Selected rows">
          <span className="ns-data-table-bulk-count" aria-hidden="true">
            {selection.length} selected
          </span>
          <div className="ns-data-table-bulk-actions">{bulkActions?.([...selection])}</div>
          <button
            type="button"
            className="ns-data-table-bulk-clear ns-focus-ring"
            onClick={clearSelection}
          >
            Clear selection
          </button>
        </div>
      ) : null}
      <div
        {...frame}
        className="ns-table-scroll ns-focus-ring"
        data-sticky={stickyHeader || undefined}
      >
        <table className="ns-table" aria-labelledby={captionId} aria-busy={loading || undefined}>
          <caption id={captionId} className="ns-visually-hidden">
            {caption}
          </caption>
          <thead className="ns-table-header" ref={headerRef}>
            <tr className="ns-table-row">
              {selectable ? (
                <th className="ns-table-head ns-data-table-check" scope="col">
                  <Checkbox
                    label="Select all rows"
                    labelHidden
                    checked={allSelected}
                    indeterminate={someSelected}
                    disabled={ids.length === 0}
                    onCheckedChange={(checked) =>
                      setSelection(
                        checked
                          ? [...new Set([...selection, ...ids])]
                          : selection.filter((id) => !ids.includes(id)),
                      )
                    }
                  />
                </th>
              ) : null}
              {columns.map((column) => {
                const sortable = isSortable(column);
                const active = sort?.id === column.id ? sort.direction : undefined;
                return (
                  <TableHead
                    key={column.id}
                    sort={sortable ? (active ?? 'none') : undefined}
                    align={column.align}
                    numeric={column.numeric}
                    width={column.width}
                  >
                    {sortable ? (
                      <button
                        type="button"
                        className="ns-data-table-sort ns-focus-ring"
                        data-active={active ? '' : undefined}
                        onClick={() => cycleSort(column.id)}
                      >
                        <span>{column.header}</span>
                        <span className="ns-data-table-sort-icon" aria-hidden="true">
                          {active === 'ascending' ? (
                            <ArrowUp />
                          ) : active === 'descending' ? (
                            <ArrowDown />
                          ) : (
                            <ArrowsDownUp />
                          )}
                        </span>
                      </button>
                    ) : (
                      column.header
                    )}
                  </TableHead>
                );
              })}
            </tr>
          </thead>
          <tbody className="ns-table-body">
            {loading
              ? LOADING_ROWS.map((index) => (
                  <tr key={`loading-${index}`} className="ns-table-row" aria-hidden="true">
                    {Array.from({ length: columnCount }, (_, cell) => (
                      <TableCell key={cell}>
                        <span
                          className="ns-data-table-placeholder"
                          data-short={cell % 3 === 1 || undefined}
                        />
                      </TableCell>
                    ))}
                  </tr>
                ))
              : null}
            {showEmpty ? (
              <tr className="ns-table-row">
                <td className="ns-table-cell ns-data-table-empty" colSpan={columnCount}>
                  {empty}
                </td>
              </tr>
            ) : null}
            {!loading
              ? rows.map((row) => {
                  const id = getRowId(row);
                  const isSelected = selected.has(id);
                  const isActive = id === activeRowId;
                  const href = rowHref?.(row);
                  const label = rowLabel?.(row) ?? id;
                  return (
                    <tr
                      key={id}
                      className="ns-table-row"
                      data-selected={isSelected || undefined}
                      data-active={isActive || undefined}
                      aria-current={isActive ? 'true' : undefined}
                      data-openable={onRowOpen || rowHref ? '' : undefined}
                      onClick={
                        onRowOpen || rowHref ? (event) => openFromRow(event, row) : undefined
                      }
                    >
                      {selectable ? (
                        <td className="ns-table-cell ns-data-table-check">
                          <Checkbox
                            label={`Select ${label}`}
                            labelHidden
                            checked={isSelected}
                            onCheckedChange={(checked) =>
                              setSelection(
                                checked
                                  ? [...selection, id]
                                  : selection.filter((item) => item !== id),
                              )
                            }
                          />
                        </td>
                      ) : null}
                      {columns.map((column, index) => {
                        const content = column.cell(row);
                        const primary = index === 0;
                        let inner = content;
                        if (primary && href !== undefined && !holdsInteractive(content)) {
                          inner = (
                            <LinkComponent
                              href={href}
                              className="ns-data-table-open ns-focus-ring"
                              data-row-link=""
                            >
                              {content}
                            </LinkComponent>
                          );
                        } else if (
                          primary &&
                          href === undefined &&
                          onRowOpen &&
                          !holdsInteractive(content)
                        ) {
                          inner = (
                            <button
                              type="button"
                              className="ns-data-table-open ns-focus-ring"
                              onClick={() => onRowOpen(row)}
                            >
                              {content}
                            </button>
                          );
                        }
                        return (
                          <TableCell
                            key={column.id}
                            rowHeader={primary}
                            align={column.align}
                            numeric={column.numeric}
                            mono={column.mono}
                            truncate={column.truncate}
                          >
                            {inner}
                          </TableCell>
                        );
                      })}
                    </tr>
                  );
                })
              : null}
          </tbody>
        </table>
      </div>
      {footer ? <div className="ns-data-table-footer">{footer}</div> : null}
    </div>
  );
}
