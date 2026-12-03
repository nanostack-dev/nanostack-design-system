import { CaretDown, DotsThree, Play, Plus, Trash } from '@phosphor-icons/react';

import { Button, IconButton, Inline } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Inline gap={2} align="center">
      <Button variant="solid" tone="accent" leading={<Play weight="fill" />}>
        Run flow
      </Button>
      <Button leading={<Plus />}>New monitor</Button>
      <Button trailing={<CaretDown />}>production</Button>
      <IconButton icon={<DotsThree weight="bold" />} label="More actions" />
      <IconButton icon={<Trash />} label="Delete run" tone="critical" />
    </Inline>
  );
}
