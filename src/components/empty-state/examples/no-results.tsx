import { MagnifyingGlass } from '@phosphor-icons/react';

import { Button, EmptyState } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <EmptyState
      icon={<MagnifyingGlass />}
      title="No runs match these filters"
      description="Try a wider date range, or remove the status and environment filters."
      actions={<Button>Clear filters</Button>}
    />
  );
}
