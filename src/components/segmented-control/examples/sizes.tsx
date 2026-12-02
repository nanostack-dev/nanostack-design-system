import { Box, SegmentedControl, Stack } from '@nanostackorg/design-system';

const items = [
  { value: 'runs', label: 'Runs' },
  { value: 'steps', label: 'Steps' },
  { value: 'errors', label: 'Errors' },
];

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Stack gap={4}>
        <SegmentedControl label="Group by, small" size="sm" items={items} />
        <SegmentedControl label="Group by, medium" items={items} />
        <SegmentedControl label="Group by, fill" width="fill" items={items} />
      </Stack>
    </Box>
  );
}
