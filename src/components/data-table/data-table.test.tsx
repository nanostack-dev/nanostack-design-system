import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { DataTable } from '@nanostackorg/design-system';

type Run = { id: string; duration: number };
const runs: Run[] = [
  { id: 'run_b', duration: 30 },
  { id: 'run_a', duration: 10 },
  { id: 'run_c', duration: 20 },
];
const columns = [
  { id: 'id', header: 'Run', cell: (run: Run) => run.id },
  {
    id: 'duration',
    header: 'Duration',
    numeric: true,
    cell: (run: Run) => `${run.duration} s`,
    sortValue: (run: Run) => run.duration,
  },
];

const firstCells = (container: HTMLElement) =>
  [...container.querySelectorAll('tbody th')].map((cell) => cell.textContent);

test('sorts by a column and announces it', async () => {
  const onSortChange = vi.fn();
  const screen = await render(
    <DataTable
      caption="Runs"
      data={runs}
      columns={columns}
      getRowId={(run) => run.id}
      onSortChange={onSortChange}
    />,
  );
  await expect.element(screen.getByRole('table', { name: 'Runs' })).toBeInTheDocument();
  const header = screen.getByRole('columnheader', { name: 'Duration' });
  await expect.element(header).toHaveAttribute('aria-sort', 'none');
  await screen.getByRole('button', { name: 'Duration' }).click();
  await expect.element(header).toHaveAttribute('aria-sort', 'ascending');
  expect(firstCells(screen.container)).toEqual(['run_a', 'run_c', 'run_b']);
  await screen.getByRole('button', { name: 'Duration' }).click();
  expect(firstCells(screen.container)).toEqual(['run_b', 'run_c', 'run_a']);
  expect(onSortChange).toHaveBeenLastCalledWith({ id: 'duration', direction: 'descending' });
});

test('selects rows and all rows', async () => {
  const onSelectionChange = vi.fn();
  const screen = await render(
    <DataTable
      caption="Runs"
      data={runs}
      columns={columns}
      getRowId={(run) => run.id}
      selectable
      onSelectionChange={onSelectionChange}
    />,
  );
  await screen.getByRole('checkbox', { name: 'Select run_a' }).click();
  expect(onSelectionChange).toHaveBeenLastCalledWith(['run_a']);
  await expect.element(screen.getByText('1 selected')).toBeVisible();
  await screen.getByRole('checkbox', { name: 'Select all rows' }).click();
  expect(onSelectionChange.mock.lastCall?.[0]).toHaveLength(3);
  await screen.getByRole('button', { name: 'Clear selection' }).click();
  expect(onSelectionChange).toHaveBeenLastCalledWith([]);
});

test('opens a row from the keyboard and by clicking the row', async () => {
  const onRowOpen = vi.fn();
  const screen = await render(
    <DataTable
      caption="Runs"
      data={runs}
      columns={columns}
      getRowId={(run) => run.id}
      onRowOpen={onRowOpen}
    />,
  );
  (screen.getByRole('button', { name: 'run_b' }).element() as HTMLElement).focus();
  await userEvent.keyboard('{Enter}');
  expect(onRowOpen).toHaveBeenLastCalledWith(runs[0]);
  await screen.getByText('20 s').click();
  expect(onRowOpen).toHaveBeenLastCalledWith(runs[2]);
});
