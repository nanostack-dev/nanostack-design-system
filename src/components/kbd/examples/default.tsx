import { Inline, Kbd, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Inline gap={2} align="center">
      <Text tone="muted">Search everything</Text>
      <Kbd keys={['⌘', 'K']} label="Command K" />
    </Inline>
  );
}
