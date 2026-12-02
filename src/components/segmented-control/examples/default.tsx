import { SegmentedControl } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <SegmentedControl
      label="Time range"
      defaultValue="7d"
      items={[
        { value: '24h', label: '24h' },
        { value: '7d', label: '7d' },
        { value: '30d', label: '30d' },
      ]}
    />
  );
}
