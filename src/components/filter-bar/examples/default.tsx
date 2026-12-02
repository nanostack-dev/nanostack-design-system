import { CaretDown, SlidersHorizontal } from '@phosphor-icons/react';
import { useState } from 'react';

import {
  Button,
  FilterBar,
  Menu,
  MenuRadioGroup,
  MenuRadioItem,
} from '@nanostackorg/design-system';

export default function Example() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  return (
    <FilterBar
      label="Filter runs"
      search={{ value: query, onChange: setQuery, placeholder: 'Search runs by ID or trigger' }}
      activeCount={(status === 'all' ? 0 : 1) + (query ? 1 : 0)}
      onClear={() => {
        setQuery('');
        setStatus('all');
      }}
      actions={
        <Button size="sm" leading={<SlidersHorizontal />}>
          View
        </Button>
      }
    >
      <Menu
        trigger={
          <Button size="sm" trailing={<CaretDown />}>
            {status === 'all' ? 'Status' : `Status: ${status}`}
          </Button>
        }
      >
        <MenuRadioGroup label="Status" value={status} onValueChange={setStatus}>
          <MenuRadioItem value="all">All</MenuRadioItem>
          <MenuRadioItem value="Passed">Passed</MenuRadioItem>
          <MenuRadioItem value="Failed">Failed</MenuRadioItem>
        </MenuRadioGroup>
      </Menu>
      <Button size="sm" trailing={<CaretDown />}>
        Trigger
      </Button>
    </FilterBar>
  );
}
