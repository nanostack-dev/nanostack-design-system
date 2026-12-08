import { Badge, DataTable, Text } from '@nanostackorg/design-system';

const runs = [
  { id: 'run_8f3a1c', status: 'passed', trigger: 'Monitor', duration: 2841 },
  { id: 'run_7b2e90', status: 'failed', trigger: 'Manual', duration: 30012 },
  { id: 'run_6c1d55', status: 'passed', trigger: 'CI', duration: 1904 },
  { id: 'run_5a0f12', status: 'passed', trigger: 'Monitor', duration: 3120 },
] as const;

type Run = (typeof runs)[number];

// A finished run that passed is the normal outcome: plain text. Only the failure gets a badge.
const STATUS = {
  passed: 'Passed',
  failed: <Badge tone="critical">Failed</Badge>,
};

const columns = [
  {
    id: 'id',
    header: 'Run',
    cell: (run: Run) => run.id,
    mono: true,
    sortValue: (run: Run) => run.id,
  },
  {
    id: 'status',
    header: 'Status',
    cell: (run: Run) => STATUS[run.status],
    sortValue: (run: Run) => run.status,
  },
  {
    id: 'trigger',
    header: 'Trigger',
    cell: (run: Run) => (
      <Text as="span" tone="muted">
        {run.trigger}
      </Text>
    ),
  },
  {
    id: 'duration',
    header: 'Duration',
    numeric: true,
    cell: (run: Run) => `${(run.duration / 1000).toFixed(1)} s`,
    sortValue: (run: Run) => run.duration,
  },
];

export default function Example() {
  return (
    <DataTable
      caption="Runs of Checkout webhook"
      data={runs}
      columns={columns}
      getRowId={(run) => run.id}
      defaultSort={{ id: 'duration', direction: 'descending' }}
    />
  );
}
