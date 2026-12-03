import { Alert, Box, Button } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Alert
        tone="critical"
        title="Delivery to https://hooks.acme-payments-production.example.com/stripe/webhooks/payment_intent.succeeded failed"
        action={<Button size="sm">Retry all 12,480 deliveries</Button>}
        onDismiss={() => {}}
      >
        wh_delivery_01HZX9K2M7Q4T8V6B3N5C1D0EFGHIJKLMNOPQRSTUVWXYZ0123456789 was rejected with
        status 502 after 7 attempts. The endpoint answered with an unusually long error message that
        the person still needs to be able to read in full without the layout breaking.
      </Alert>
    </Box>
  );
}
