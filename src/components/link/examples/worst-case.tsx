import { Box, Link, Stack, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Stack gap={3}>
        <Text>
          <Link href="/flows/payments-reconciliation-nightly-eu-central-1-with-retries-and-dead-letter-handling">
            payments-reconciliation-nightly-eu-central-1-with-retries-and-dead-letter-handling
          </Link>
        </Text>
        <Text>
          <Link
            href="https://api.example.com/v1/webhooks/endpoints/we_1NzQ7sK2eZvKYlo2C0Dh9mQp/deliveries?status=failed"
            external
          >
            https://api.example.com/v1/webhooks/endpoints/we_1NzQ7sK2eZvKYlo2C0Dh9mQp/deliveries?status=failed
          </Link>
        </Text>
      </Stack>
    </Box>
  );
}
