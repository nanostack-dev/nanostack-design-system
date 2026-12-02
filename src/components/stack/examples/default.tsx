import { Button, Heading, Stack, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={3} align="start">
      <Heading level={3}>No monitors yet</Heading>
      <Text tone="muted">A monitor runs a flow on a schedule and tells you when it fails.</Text>
      <Button variant="solid" tone="accent">
        Create monitor
      </Button>
    </Stack>
  );
}
