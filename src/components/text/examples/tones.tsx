import { Stack, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={1}>
      <Text>Checkout webhook</Text>
      <Text tone="muted">Runs every 5 minutes in production</Text>
      <Text tone="subtle">Last run 2 minutes ago</Text>
      <Text tone="accent">3 steps changed</Text>
      <Text tone="success">All assertions passed</Text>
      <Text tone="warning">p95 duration rose 40%</Text>
      <Text tone="critical">No webhook within 30 s</Text>
    </Stack>
  );
}
