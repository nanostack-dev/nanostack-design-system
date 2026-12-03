import { Button, Sheet, Stack, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Sheet
      trigger={<Button>Inspect run</Button>}
      title="Run 2f9a41"
      description="Passed in 6.4 s, 12 minutes ago"
      footer={
        <Button variant="solid" tone="accent">
          Re-run flow
        </Button>
      }
    >
      <Stack gap={4}>
        <Stack gap={1}>
          <Text size="sm" tone="muted">
            Flow
          </Text>
          <Text>Checkout</Text>
        </Stack>
        <Stack gap={1}>
          <Text size="sm" tone="muted">
            Environment
          </Text>
          <Text>Staging</Text>
        </Stack>
        <Stack gap={1}>
          <Text size="sm" tone="muted">
            Last step
          </Text>
          <Text mono>POST /v1/payment_intents 201</Text>
        </Stack>
      </Stack>
    </Sheet>
  );
}
