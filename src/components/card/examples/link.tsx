import { Card, Grid, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Grid columns={{ min: 240 }} gap={4}>
      <Card
        as="article"
        href="/flows/checkout-health"
        title="Checkout health"
        description="Every 5 minutes"
      >
        <Text tone="muted">Last run passed in 1.4 s.</Text>
      </Card>
      <Card
        as="article"
        href="/flows/webhook-signature"
        title="Webhook signature check"
        description="On every delivery"
      >
        <Text tone="muted">Last run failed at step 3.</Text>
      </Card>
    </Grid>
  );
}
