import { Box, Stack, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Stack gap={2}>
        <Text mono>
          https://api.acme-payments-production.example.com/v1/payment_intents/pi_3NsK9LKj2eZvKYlo1a2b3c4d/confirm
        </Text>
        <Text
          truncate
          title="Payout reconciliation for every connected account in the European Union region"
        >
          Payout reconciliation for every connected account in the European Union region
        </Text>
        <Text tone="muted"></Text>
      </Stack>
    </Box>
  );
}
