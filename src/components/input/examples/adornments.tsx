import { MagnifyingGlass } from '@phosphor-icons/react';

import { Field, Input, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={5}>
      <Field label="Search flows" labelHidden>
        <Input type="search" leading={<MagnifyingGlass />} placeholder="Search flows" />
      </Field>
      <Field label="Time limit per run">
        <Input type="number" defaultValue={30} trailing="seconds" width="auto" />
      </Field>
    </Stack>
  );
}
