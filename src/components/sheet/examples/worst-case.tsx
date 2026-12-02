import { Button, Sheet, Stack, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Sheet
      trigger={<Button>Inspect delivery</Button>}
      title="payments-reconciliation-nightly-eu-central-1-with-retries-and-dead-letter-handling"
      description="Responded 504 after 30,000,000 ms"
      footer={
        <Button variant="solid" tone="accent">
          Retry delivery
        </Button>
      }
    >
      <Stack gap={3}>
        <Text mono>
          https://hooks.example.com/services/T0123456789/B0123456789/XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
        </Text>
        <Text tone="muted">No response body was received.</Text>
        {Array.from({ length: 18 }, (_, index) => (
          <Text key={index}>
            Attempt {index + 1}: 504 Gateway Timeout from the endpoint after waiting for the full
            timeout.
          </Text>
        ))}
      </Stack>
    </Sheet>
  );
}
