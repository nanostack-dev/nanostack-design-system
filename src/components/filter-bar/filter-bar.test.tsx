import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { FilterBar } from '@nanostackorg/design-system';

test('searches, and clears when filters are set', async () => {
  const onChange = vi.fn();
  const onClear = vi.fn();
  const screen = await render(
    <FilterBar
      label="Filter runs"
      search={{ value: '', onChange, placeholder: 'Search runs' }}
      activeCount={1}
      onClear={onClear}
    />,
  );
  await expect.element(screen.getByRole('search', { name: 'Filter runs' })).toBeInTheDocument();
  await userEvent.type(screen.getByRole('searchbox', { name: 'Search runs' }), 'r');
  expect(onChange).toHaveBeenCalledWith('r');
  await screen.getByRole('button', { name: 'Clear filters' }).click();
  expect(onClear).toHaveBeenCalledOnce();
});

test('hides Clear filters when nothing is filtered', async () => {
  const screen = await render(<FilterBar label="Filter runs" onClear={() => {}} />);
  await expect
    .element(screen.getByRole('button', { name: 'Clear filters' }))
    .not.toBeInTheDocument();
});
