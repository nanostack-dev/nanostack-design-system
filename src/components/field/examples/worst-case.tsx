import { Box, Field, Input } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Field
        label="Signing secret for the payment_intent.succeeded webhook endpoint in production"
        description="Stripe shows it once, under Developers › Webhooks › your endpoint › Signing secret. Rotate it every 90 days and update every environment that verifies signatures."
        error="This secret does not match the last webhook Stripe sent to https://hooks.acme-payments-production.example.com/stripe/webhooks."
      >
        <Input defaultValue="whsec_7c2f9a1d3e5b8c0a4f6d2e9b1c3a5d7f" />
      </Field>
    </Box>
  );
}
