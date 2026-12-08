import { Box, Card, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="sm">
      <Card
        as="article"
        href="/flows/checkout-health"
        title="Checkout health"
        description="Every 5 minutes"
      >
        <Text tone="muted">Last run failed at step 3.</Text>
      </Card>
    </Box>
  );
}
