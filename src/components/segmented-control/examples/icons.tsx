import { SegmentedControl, Stack } from '@nanostackorg/design-system';
import { Kanban, Rows } from '@phosphor-icons/react';

export default function Example() {
  return (
    <Stack gap={4}>
      <SegmentedControl
        label="View mode"
        items={[
          { value: 'table', label: 'Table', icon: <Rows /> },
          { value: 'board', label: 'Board', icon: <Kanban /> },
        ]}
      />
      <SegmentedControl
        label="View mode, icons only"
        items={[
          { value: 'table', label: 'Table', icon: <Rows />, iconOnly: true },
          { value: 'board', label: 'Board', icon: <Kanban />, iconOnly: true },
        ]}
      />
    </Stack>
  );
}
