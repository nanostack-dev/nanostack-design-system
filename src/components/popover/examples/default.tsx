import { CaretDown } from '@phosphor-icons/react';

import { Button, Field, Input, Popover, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Popover trigger={<Button trailing={<CaretDown />}>Retry policy</Button>} title="Retry policy">
      <Stack gap={4}>
        <Field label="Attempts">
          <Input type="number" defaultValue={3} width="auto" />
        </Field>
        <Field label="Wait between attempts">
          <Input type="number" defaultValue={10} trailing="seconds" width="auto" />
        </Field>
      </Stack>
    </Popover>
  );
}
