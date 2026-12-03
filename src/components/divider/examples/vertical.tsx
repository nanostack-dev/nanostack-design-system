import { Divider, Inline, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Inline gap={3}>
      <Text tone="muted">1,284 runs</Text>
      <Divider orientation="vertical" />
      <Text tone="muted">2 failed</Text>
    </Inline>
  );
}
