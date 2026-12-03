import { Badge, DataTable } from '@nanostackorg/design-system';

const runs = [
  { id: 'run_8f3a1c', status: 'passed', duration: 2841 },
  { id: 'run_7b2e90', status: 'failed', duration: 30012 },
  { id: 'run_6c1d55', status: 'passed', duration: 1904 },
] as const;

type Run = (typeof runs)[number];

const columns = [
  { id: 'id', header: 'Run', cell: (run: Run) => run.id, mono: true },
  {
    id: 'status',
    header: 'Status',
    cell: (run: Run) => (
      <Badge tone={run.status === 'passed' ? 'success' : 'critical'} dot>
        {run.status === 'passed' ? 'Passed' : 'Failed'}
      </Badge>
    ),
  },
  {
    id: 'duration',
    header: 'Duration',
    numeric: true,
    cell: (run: Run) => `${run.duration.toLocaleString('en-US')} ms`,
    sortValue: (run: Run) => run.duration,
  },
];

export default function Example() {
  return (
    <DataTable
      caption="Runs"
      data={runs}
      columns={columns}
      getRowId={(run) => run.id}
      rowHref={(run) => `#/runs/${run.id}`}
    />
  );
}
