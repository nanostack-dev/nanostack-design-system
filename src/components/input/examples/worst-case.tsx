import { Box, Field, Input, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Stack gap={4}>
        <Field label="Callback URL">
          <Input
            leading="https://"
            defaultValue="api.acme-payments-production.example.com/v1/payment_intents/pi_3NsK9LKj2eZvKYlo/confirm"
          />
        </Field>
        <Field label="Read-only key">
          <Input readOnly defaultValue="ek_live_51NsK9LKj2eZvKYlo1a2b3c4d5e6f7g8h9i0j" />
        </Field>
      </Stack>
    </Box>
  );
}
