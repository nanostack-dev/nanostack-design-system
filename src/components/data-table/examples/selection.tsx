import { Button, DataTable } from '@nanostackorg/design-system';
import { useState } from 'react';

const keys = [
  { id: 'key_ci', name: 'ci-production', lastUsed: '2 minutes ago' },
  { id: 'key_local', name: 'alex-laptop', lastUsed: '3 days ago' },
  { id: 'key_old', name: 'staging-2025', lastUsed: '4 months ago' },
];

type Key = (typeof keys)[number];

const columns = [
  { id: 'name', header: 'Name', cell: (key: Key) => key.name, mono: true },
  { id: 'lastUsed', header: 'Last used', cell: (key: Key) => key.lastUsed },
];

export default function Example() {
  const [selection, setSelection] = useState<string[]>(['key_old']);
  return (
    <DataTable
      caption="API keys"
      data={keys}
      columns={columns}
      getRowId={(key) => key.id}
      rowLabel={(key) => key.name}
      selectable
      selection={selection}
      onSelectionChange={setSelection}
      bulkActions={() => (
        <Button size="sm" tone="critical" variant="solid">
          Revoke
        </Button>
      )}
    />
  );
}
