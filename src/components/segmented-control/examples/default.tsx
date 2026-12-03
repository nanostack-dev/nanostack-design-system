import { SegmentedControl } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <SegmentedControl
      label="Time range"
      defaultValue="7d"
      items={[
        { value: '24h', label: '24h', 'aria-label': 'Last 24 hours' },
        { value: '7d', label: '7d', 'aria-label': 'Last 7 days' },
        { value: '30d', label: '30d', 'aria-label': 'Last 30 days' },
      ]}
    />
  );
}
