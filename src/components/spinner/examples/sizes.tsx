import { Inline, Spinner, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Inline gap={4} align="center">
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <Inline gap={2} align="center">
        <Spinner size="sm" label="" />
        <Text tone="muted">Refreshing monitors</Text>
      </Inline>
    </Inline>
  );
}
