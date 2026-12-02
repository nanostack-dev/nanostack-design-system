import { ArrowDown, ArrowUp, ArrowsDownUp } from '@phosphor-icons/react';
import { useId, useMemo, useState, type MouseEvent, type ReactNode } from 'react';

import type { NoStyleProps } from '../../lib/types';
import { Checkbox } from '../checkbox/checkbox';
import type { TableAlign, TableColumnWidth } from '../table/table';

export interface DataTableColumn<Row> {
  /** Stable id, used for sorting state. */
  id: string;
  /** Column header text; also the column's accessible name. */
  header: string;
  /** Renders the cell. */
  cell: (row: Row) => ReactNode;
  /** Value to sort by. Setting it makes the column sortable. */
  sortValue?: (row: Row) => string | number | Date | null | undefined;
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
   */
  onRowOpen?: (row: Row) => void;
  /** Id of the row that is open, highlighted while its sheet shows. */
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
  if (a === b) return 0;
  if (a === null || a === undefined) return 1;
  if (b === null || b === undefined) return -1;
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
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
  activeRowId,
  loading = false,
  empty,
  footer,
  stickyHeader = false,
}: DataTableProps<Row>) {
  const [sortState, setSortState] = useState<DataTableSort | null>(defaultSort);
  const [selectionState, setSelectionState] = useState<readonly string[]>([]);
  const sort = sortProp === undefined ? sortState : sortProp;
  const selection = selectionProp ?? selectionState;
  const selected = useMemo(() => new Set(selection), [selection]);
  const captionId = useId();

  const rows = useMemo(() => {
    if (!sort || sortMode === 'server') return data;
    const column = columns.find((item) => item.id === sort.id);
    if (!column?.sortValue) return data;
    const value = column.sortValue;
    const sorted = [...data].sort((a, b) => compare(value(a), value(b)));
    return sort.direction === 'descending' ? sorted.reverse() : sorted;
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

  const ids = rows.map(getRowId);
  const selectedHere = ids.filter((id) => selected.has(id));
  const allSelected = ids.length > 0 && selectedHere.length === ids.length;
  const someSelected = selectedHere.length > 0 && !allSelected;

  const openFromRow = (event: MouseEvent<HTMLTableRowElement>, row: Row) => {
    if (!onRowOpen) return;
    if (
      (event.target as Element).closest(
        'a, button, input, label, [role="checkbox"], [data-no-row-open]',
      )
    )
      return;
    if (window.getSelection()?.toString()) return;
    onRowOpen(row);
  };

  const columnCount = columns.length + (selectable ? 1 : 0);
  const showEmpty = !loading && rows.length === 0 && empty;

  return (
    <div className="ns-data-table">
      {selectable && selection.length > 0 ? (
        <div className="ns-data-table-bulk" role="region" aria-label="Selected rows">
          <span className="ns-data-table-bulk-count" aria-live="polite">
            {selection.length} selected
          </span>
          <div className="ns-data-table-bulk-actions">{bulkActions?.([...selection])}</div>
          <button
            type="button"
            className="ns-data-table-bulk-clear ns-focus-ring"
            onClick={() => setSelection([])}
          >
            Clear selection
          </button>
        </div>
      ) : null}
      <div className="ns-table-scroll" data-sticky={stickyHeader || undefined}>
        <table className="ns-table" aria-labelledby={captionId} aria-busy={loading || undefined}>
          <caption id={captionId} className="ns-visually-hidden">
            {caption}
          </caption>
          <thead className="ns-table-header">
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
                const active = sort?.id === column.id ? sort.direction : undefined;
                return (
                  <th
                    key={column.id}
                    className="ns-table-head"
                    scope="col"
                    aria-sort={
                      column.sortValue || sortMode === 'server' ? (active ?? 'none') : undefined
                    }
                    data-align={column.numeric ? 'end' : (column.align ?? 'start')}
                    data-width={column.width}
                  >
                    {column.sortValue ? (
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
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="ns-table-body">
            {loading
              ? LOADING_ROWS.map((index) => (
                  <tr key={`loading-${index}`} className="ns-table-row" aria-hidden="true">
                    {Array.from({ length: columnCount }, (_, cell) => (
                      <td key={cell} className="ns-table-cell">
                        <span
                          className="ns-data-table-placeholder"
                          data-short={cell % 3 === 1 || undefined}
                        />
                      </td>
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
                  const label = rowLabel?.(row) ?? id;
                  return (
                    <tr
                      key={id}
                      className="ns-table-row"
                      data-selected={isSelected || id === activeRowId || undefined}
                      aria-selected={selectable ? isSelected : undefined}
                      data-openable={onRowOpen ? '' : undefined}
                      onClick={onRowOpen ? (event) => openFromRow(event, row) : undefined}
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
                        const Cell = index === 0 ? 'th' : 'td';
                        return (
                          <Cell
                            key={column.id}
                            className="ns-table-cell"
                            scope={index === 0 ? 'row' : undefined}
                            data-align={column.numeric ? 'end' : (column.align ?? 'start')}
                            data-numeric={column.numeric || undefined}
                            data-mono={column.mono || undefined}
                            data-truncate={column.truncate || undefined}
                          >
                            {index === 0 && onRowOpen ? (
                              <button
                                type="button"
                                className="ns-data-table-open ns-focus-ring"
                                onClick={() => onRowOpen(row)}
                              >
                                {content}
                              </button>
                            ) : (
                              content
                            )}
                          </Cell>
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
