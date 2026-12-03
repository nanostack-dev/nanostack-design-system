import { DataTable } from '@nanostackorg/design-system';

const rows = [
  {
    id: 'a',
    path: '/v1/payment_intents/pi_3NsK9LKj2eZvKYlo1a2b3c4d/confirm?expand[]=latest_charge.balance_transaction',
    calls: 12847302118,
  },
  { id: 'b', path: '', calls: 0 },
];

type Row = (typeof rows)[number];

const columns = [
  {
    id: 'path',
    header: 'Endpoint called by the flow in every environment',
    cell: (row: Row) => row.path || '—',
    mono: true,
    truncate: true,
  },
  {
    id: 'calls',
    header: 'Calls',
    numeric: true,
    width: 'sm' as const,
    cell: (row: Row) => row.calls.toLocaleString('en-US'),
    sortValue: (row: Row) => row.calls,
  },
];

export default function Example() {
  return <DataTable caption="Endpoints" data={rows} columns={columns} getRowId={(row) => row.id} />;
}
