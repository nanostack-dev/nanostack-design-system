import { Plus, Path } from '@phosphor-icons/react';

import { Button, EmptyState } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <EmptyState
      icon={<Path />}
      title="No flows yet"
      description="A flow calls your API step by step and checks every response. Create one to run it on a schedule."
      actions={
        <>
          <Button variant="solid" tone="accent" leading={<Plus />}>
            Create flow
          </Button>
          <Button>Import OpenAPI</Button>
        </>
      }
    />
  );
}
