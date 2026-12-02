import { Box, SegmentedControl, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Stack gap={4}>
        <SegmentedControl
          label="Environment, long names"
          width="fill"
          items={[
            { value: 'a', label: 'payments-production-eu-central-1' },
            { value: 'b', label: 'staging-blue-green-candidate' },
          ]}
        />
        <SegmentedControl
          label="Counts"
          items={[
            { value: 'a', label: '1,204,883 runs' },
            { value: 'b', label: '99+' },
            { value: 'c', label: '—' },
          ]}
        />
      </Stack>
    </Box>
  );
}
