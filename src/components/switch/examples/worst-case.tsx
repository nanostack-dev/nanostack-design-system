import { Box, Stack, Switch } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Stack gap={5}>
        <Switch
          label="Retry every step that fails with a 5xx response from api.acme-payments-production.example.com"
          description="pi_3NsK9LKj2eZvKYlo1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z"
          defaultChecked
        />
        <Switch label="payments-production-eu-central-1-blue-green-candidate-release-2026-12-02" />
      </Stack>
    </Box>
  );
}
