import { MagnifyingGlass } from '@phosphor-icons/react';
import type { ReactNode } from 'react';

import type { NoStyleProps } from '../../lib/types';
import { Button } from '../button/button';
import { Input } from '../input/input';

export interface FilterBarSearch {
  /** The query. */
  value: string;
  /** Called on every keystroke; debounce the fetch, not the input. */
  onChange: (value: string) => void;
  /** Says what is searched: "Search runs by ID or trigger". Also the input's accessible name. */
  placeholder: string;
}

export interface FilterBarProps extends NoStyleProps {
  /** A search input at the start of the bar. */
  search?: FilterBarSearch;
  /** Filter triggers: Buttons that open a Popover or Menu, Selects, a SegmentedControl. */
  children?: ReactNode;
  /**
   * How many filters are set. Above zero, a "Clear filters" button appears.
   * @default 0
   */
  activeCount?: number;
  /** Clears every filter and the search. */
  onClear?: () => void;
  /** At the end of the bar: a View menu, Export. Never the page's primary action. */
  actions?: ReactNode;
  /** Names the filter group for screen readers: "Filter runs". */
  label: string;
}

/** The row of search, filters and view options above a data table. */
export function FilterBar({
  search,
  children,
  activeCount = 0,
  onClear,
  actions,
  label,
}: FilterBarProps) {
  return (
    <div className="ns-filter-bar" role="search" aria-label={label}>
      {search ? (
        <div className="ns-filter-bar-search">
          <Input
            type="search"
            size="sm"
            leading={<MagnifyingGlass />}
            value={search.value}
            onValueChange={(value) => search.onChange(value)}
            placeholder={search.placeholder}
            aria-label={search.placeholder}
          />
        </div>
      ) : null}
      {children ? <div className="ns-filter-bar-filters">{children}</div> : null}
      {activeCount > 0 && onClear ? (
        <Button size="sm" variant="ghost" onClick={onClear}>
          Clear filters
        </Button>
      ) : null}
      {actions ? <div className="ns-filter-bar-actions">{actions}</div> : null}
    </div>
  );
}
