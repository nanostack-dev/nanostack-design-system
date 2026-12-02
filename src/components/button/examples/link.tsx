import { Plus } from '@phosphor-icons/react';

import { ButtonLink, Inline } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Inline gap={2}>
      <ButtonLink href="#monitors/new" variant="solid" tone="accent" leading={<Plus />}>
        Create monitor
      </ButtonLink>
      <ButtonLink href="#docs">Read the docs</ButtonLink>
    </Inline>
  );
}
