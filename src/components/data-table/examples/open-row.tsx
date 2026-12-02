import {
  Badge,
  DataTable,
  DescriptionItem,
  DescriptionList,
  Sheet,
} from '@nanostackorg/design-system';
import { useState } from 'react';

const flows = [
  { id: 'flw_checkout', name: 'Checkout webhook', environment: 'production', monitors: 3 },
  { id: 'flw_refund', name: 'Refund lifecycle', environment: 'staging', monitors: 1 },
  { id: 'flw_signup', name: 'Signup email', environment: 'production', monitors: 0 },
];

type Flow = (typeof flows)[number];

const columns = [
  {
    id: 'name',
    header: 'Flow',
    cell: (flow: Flow) => flow.name,
    sortValue: (flow: Flow) => flow.name,
  },
  {
    id: 'environment',
    header: 'Environment',
    cell: (flow: Flow) => <Badge variant="outline">{flow.environment}</Badge>,
  },
  {
    id: 'monitors',
    header: 'Monitors',
    numeric: true,
    cell: (flow: Flow) => flow.monitors,
    sortValue: (flow: Flow) => flow.monitors,
  },
];

export default function Example() {
  const [open, setOpen] = useState<Flow | null>(null);
  return (
    <>
      <DataTable
        caption="Flows"
        data={flows}
        columns={columns}
        getRowId={(flow) => flow.id}
        onRowOpen={setOpen}
        activeRowId={open?.id}
      />
      <Sheet
        open={open !== null}
        onOpenChange={(next) => !next && setOpen(null)}
        title={open?.name ?? 'Flow'}
        description="Flow details"
      >
        <DescriptionList>
          <DescriptionItem term="Flow ID">{open?.id}</DescriptionItem>
          <DescriptionItem term="Environment">{open?.environment}</DescriptionItem>
          <DescriptionItem term="Monitors">{open?.monitors}</DescriptionItem>
        </DescriptionList>
      </Sheet>
    </>
  );
}
