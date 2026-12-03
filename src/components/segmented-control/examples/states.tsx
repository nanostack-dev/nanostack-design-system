import { SegmentedControl, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={4}>
      <SegmentedControl
        label="Time range, one segment disabled"
        items={[
          { value: '24h', label: '24h' },
          { value: '7d', label: '7d' },
          { value: '90d', label: '90d', disabled: true },
        ]}
      />
      <SegmentedControl
        label="Time range, disabled"
        disabled
        defaultValue="7d"
        items={[
          { value: '24h', label: '24h' },
          { value: '7d', label: '7d' },
        ]}
      />
    </Stack>
  );
}
