import { Heading, Stack, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={6}>
      <Stack gap={1}>
        <Heading level={4}>Schedule</Heading>
        <Text tone="muted">Every 5 minutes, at most 30 seconds per run.</Text>
      </Stack>
      <Stack gap={1}>
        <Heading level={4}>Alerts</Heading>
        <Text tone="muted">After 2 failures in a row, to the on-call channel.</Text>
      </Stack>
    </Stack>
  );
}
