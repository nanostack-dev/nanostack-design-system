import { Box, CodeBlock, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="sm">
      <Stack gap={4}>
        <CodeBlock
          title="payments-reconciliation-nightly-eu-central-1-with-retries-and-dead-letter-handling.flow.yaml"
          language="YAML"
          code={`webhook_url: https://hooks.example.com/services/T0123456789/B0123456789/XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
signing_secret: whsec_9f2a41c7e83b5d0a6f1c2e4b7a9d3c5e8f0b1a2c3d4e5f60718293a4b5c6d7e8`}
        />
        <CodeBlock code="" />
        <CodeBlock
          language="JSON"
          maxHeight="sm"
          code={JSON.stringify(
            Array.from({ length: 30 }, (_, index) => ({
              id: `evt_${index + 1}`,
              amount: 12345678901 + index,
              currency: 'eur',
            })),
            null,
            2,
          )}
        />
      </Stack>
    </Box>
  );
}
