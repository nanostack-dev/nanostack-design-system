import { WarningCircle } from '@phosphor-icons/react';

import { Button, EmptyState } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <EmptyState
      icon={<WarningCircle />}
      title="Could not load runs"
      description="Echopoint did not answer in time. Your data is safe; check your connection and try again."
      actions={
        <Button variant="solid" tone="accent">
          Try again
        </Button>
      }
    />
  );
}
