import { useState } from 'react';
import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import {
  DataTable,
  DesignSystemProvider,
  Menu,
  MenuItem,
  Button,
} from '@nanostackorg/design-system';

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

test('a click inside portaled cell content does not open the row', async () => {
  const onRowOpen = vi.fn();
  const onDelete = vi.fn();
  const screen = await render(
    <DesignSystemProvider>
      <DataTable
        caption="Runs"
        data={runs}
        columns={[
          ...columns,
          {
            id: 'actions',
            header: 'Actions',
            cell: (run: Run) => (
              <Menu trigger={<Button variant="ghost">{`Actions for ${run.id}`}</Button>}>
                <MenuItem onClick={onDelete}>Delete</MenuItem>
              </Menu>
            ),
          },
        ]}
        getRowId={(run) => run.id}
        onRowOpen={onRowOpen}
      />
    </DesignSystemProvider>,
  );
  await screen.getByRole('button', { name: 'Actions for run_b' }).click();
  await screen.getByRole('menuitem', { name: 'Delete' }).click();
  expect(onDelete).toHaveBeenCalledTimes(1);
  expect(onRowOpen).not.toHaveBeenCalled();
});

test('ids that left the data are dropped from the count and the callbacks', async () => {
  const bulkActions = vi.fn(() => null);
  const onSelectionChange = vi.fn();
  function Table() {
    const [data, setData] = useState(runs);
    return (
      <>
        <button type="button" onClick={() => setData(runs.slice(2))}>
          Remove two
        </button>
        <DataTable
          caption="Runs"
          data={data}
          columns={columns}
          getRowId={(run) => run.id}
          selectable
          onSelectionChange={onSelectionChange}
          bulkActions={bulkActions}
        />
      </>
    );
  }
  const screen = await render(<Table />);
  await screen.getByRole('checkbox', { name: 'Select all rows' }).click();
  await expect.element(screen.getByText('3 selected')).toBeVisible();
  await screen.getByRole('button', { name: 'Remove two' }).click();
  await expect.element(screen.getByText('1 selected')).toBeVisible();
  expect(bulkActions).toHaveBeenLastCalledWith(['run_c']);
  await screen.getByRole('checkbox', { name: 'Select run_c' }).click();
  expect(onSelectionChange).toHaveBeenLastCalledWith([]);
});

test('only sortable columns have a sort button and aria-sort', async () => {
  const screen = await render(
    <DataTable
      caption="Runs"
      data={runs}
      columns={[
        { id: 'id', header: 'Run', cell: (run: Run) => run.id },
        { ...columns[1]!, sortable: false, id: 'duration', header: 'Duration' },
        { id: 'server', header: 'Server', cell: () => '-', sortable: true },
      ]}
      getRowId={(run) => run.id}
      sortMode="server"
    />,
  );
  await expect
    .element(screen.getByRole('columnheader', { name: 'Run' }))
    .not.toHaveAttribute('aria-sort');
  await expect
    .element(screen.getByRole('columnheader', { name: 'Duration' }))
    .not.toHaveAttribute('aria-sort');
  await expect
    .element(screen.getByRole('columnheader', { name: 'Server' }))
    .toHaveAttribute('aria-sort', 'none');
  await expect.element(screen.getByRole('button', { name: 'Server' })).toBeVisible();
  await expect.element(screen.getByRole('button', { name: 'Duration' })).not.toBeInTheDocument();
});

test('sorts stably with missing values last in both directions', async () => {
  const rows = [
    { id: 'a', value: 2 as number | null },
    { id: 'b', value: null },
    { id: 'c', value: 1 },
    { id: 'd', value: 2 },
    { id: 'e', value: null },
  ];
  const screen = await render(
    <DataTable
      caption="Values"
      data={rows}
      columns={[
        { id: 'id', header: 'Id', cell: (row) => row.id },
        {
          id: 'value',
          header: 'Value',
          cell: (row) => String(row.value),
          sortValue: (row) => row.value,
        },
      ]}
      getRowId={(row) => row.id}
    />,
  );
  await screen.getByRole('button', { name: 'Value' }).click();
  expect(firstCells(screen.container)).toEqual(['c', 'a', 'd', 'b', 'e']);
  await screen.getByRole('button', { name: 'Value' }).click();
  expect(firstCells(screen.container)).toEqual(['a', 'd', 'c', 'b', 'e']);
});

test('keeps a status region mounted and moves focus when the selection is cleared', async () => {
  const screen = await render(
    <DataTable
      caption="Runs"
      data={runs}
      columns={columns}
      getRowId={(run) => run.id}
      selectable
    />,
  );
  const status = screen.getByRole('status');
  await expect.element(status).toHaveAttribute('aria-live', 'polite');
  await expect.element(status).toHaveTextContent('');
  await screen.getByRole('checkbox', { name: 'Select run_a' }).click();
  await expect.element(status).toHaveTextContent('1 row selected');
  await screen.getByRole('button', { name: 'Clear selection' }).click();
  await expect.element(screen.getByRole('checkbox', { name: 'Select all rows' })).toHaveFocus();
  await expect.element(status).toHaveTextContent('');
});

test('the active row differs from checked rows and plain rows carry no aria-selected', async () => {
  const screen = await render(
    <DataTable
      caption="Runs"
      data={runs}
      columns={columns}
      getRowId={(run) => run.id}
      selectable
      activeRowId="run_a"
    />,
  );
  await screen.getByRole('checkbox', { name: 'Select run_b' }).click();
  const active = screen.getByRole('row', { name: /run_a/ });
  const checked = screen.getByRole('row', { name: /run_b/ });
  await expect.element(active).toHaveAttribute('data-active');
  await expect.element(active).toHaveAttribute('aria-current', 'true');
  await expect.element(active).not.toHaveAttribute('data-selected');
  await expect.element(checked).toHaveAttribute('data-selected');
  await expect.element(checked).not.toHaveAttribute('aria-selected');
  await expect.element(checked).not.toHaveAttribute('data-active');
});

test('rowHref renders a real link and a click elsewhere on the row follows it', async () => {
  const followed = vi.fn((event: MouseEvent) => event.preventDefault());
  window.addEventListener('click', followed, { capture: true });
  const screen = await render(
    <DataTable
      caption="Runs"
      data={runs}
      columns={columns}
      getRowId={(run) => run.id}
      rowHref={(run) => `/runs/${run.id}`}
    />,
  );
  const link = screen.getByRole('link', { name: 'run_a' });
  await expect.element(link).toHaveAttribute('href', '/runs/run_a');
  followed.mockClear();
  await screen.getByText('10 s').click();
  const anchorClicks = followed.mock.calls.filter(
    ([event]) => (event.target as HTMLElement).tagName === 'A',
  );
  expect(anchorClicks.length).toBeGreaterThan(0);
  window.removeEventListener('click', followed, { capture: true });
});

test('rowHref leaves a first cell that holds its own link or button alone', async () => {
  const screen = await render(
    <DataTable
      caption="Runs"
      data={runs}
      columns={[
        {
          id: 'id',
          header: 'Run',
          cell: (run: Run) => <a href={`/own/${run.id}`}>{run.id}</a>,
        },
      ]}
      getRowId={(run) => run.id}
      rowHref={(run) => `/runs/${run.id}`}
    />,
  );
  await expect
    .element(screen.getByRole('link', { name: 'run_a' }))
    .toHaveAttribute('href', '/own/run_a');
  expect(screen.container.querySelectorAll('a a')).toHaveLength(0);
  expect(screen.container.querySelectorAll('a')).toHaveLength(3);
});
