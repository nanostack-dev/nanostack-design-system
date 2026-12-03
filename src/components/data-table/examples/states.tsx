import { Pulse } from '@phosphor-icons/react';

import { Button, DataTable, EmptyState, Stack } from '@nanostackorg/design-system';

type Monitor = { id: string; name: string };

const columns = [{ id: 'name', header: 'Monitor', cell: (monitor: Monitor) => monitor.name }];
const none: Monitor[] = [];

export default function Example() {
  return (
    <Stack gap={6}>
      <DataTable
        caption="Monitors, loading"
        data={none}
        columns={columns}
        getRowId={(monitor) => monitor.id}
        loading
      />
      <DataTable
        caption="Monitors"
        data={none}
        columns={columns}
        getRowId={(monitor) => monitor.id}
        empty={
          <EmptyState
            size="sm"
            icon={<Pulse />}
            title="No monitors yet"
            description="A monitor runs this flow on a schedule and alerts you when it fails."
            actions={
              <Button variant="solid" tone="accent">
                New monitor
              </Button>
            }
          />
        }
      />
    </Stack>
  );
}
