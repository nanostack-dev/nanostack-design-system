import { Funnel } from '@phosphor-icons/react';

import {
  Button,
  Field,
  Inline,
  Input,
  Popover,
  PopoverClose,
  Stack,
} from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Popover
      trigger={<Button leading={<Funnel />}>Duration</Button>}
      size="sm"
      title="Filter by duration"
    >
      <Stack gap={4}>
        <Field label="Longer than">
          <Input type="number" defaultValue={2} trailing="seconds" />
        </Field>
        <Inline gap={2} justify="end">
          <PopoverClose>
            <Button size="sm">Cancel</Button>
          </PopoverClose>
          <PopoverClose>
            <Button size="sm" variant="solid" tone="accent">
              Apply
            </Button>
          </PopoverClose>
        </Inline>
      </Stack>
    </Popover>
  );
}
