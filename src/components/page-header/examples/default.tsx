import { Plus } from '@phosphor-icons/react';

import { ButtonLink, PageHeader } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <PageHeader
      title="Flows"
      description="Every flow that runs in this workspace, with its last result."
      actions={
        <ButtonLink
          href="/flows/new"
          variant="solid"
          tone="accent"
          leading={<Plus weight="bold" />}
        >
          Create flow
        </ButtonLink>
      }
    />
  );
}
