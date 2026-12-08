import { Badge, Box, Button, Inline, Sheet, Stack, Text } from '@nanostackorg/design-system';

const steps = [
  { name: 'POST /v1/payment_intents', failed: false },
  { name: 'GET /v1/payment_intents/pi_3Nx', failed: false },
  { name: 'Assert status == succeeded', failed: true },
];

export default function Example() {
  return (
    <Sheet trigger={<Button>Open run steps</Button>} title="Run 2f9a41" padding="none">
      <Stack gap={0}>
        {steps.map((step) => (
          <Box key={step.name} paddingX={6} paddingY={3} border="subtle">
            <Inline justify="between">
              <Text weight="medium">{step.name}</Text>
              {step.failed ? (
                <Badge tone="critical">Failed</Badge>
              ) : (
                <Text as="span" tone="muted">
                  Passed
                </Text>
              )}
            </Inline>
          </Box>
        ))}
      </Stack>
    </Sheet>
  );
}
