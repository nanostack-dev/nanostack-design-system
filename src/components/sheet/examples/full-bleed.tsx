import { Badge, Box, Button, Inline, Sheet, Stack, Text } from '@nanostackorg/design-system';

const steps = [
  { name: 'POST /v1/payment_intents', status: 'Passed', tone: 'success' as const },
  { name: 'GET /v1/payment_intents/pi_3Nx', status: 'Passed', tone: 'success' as const },
  { name: 'Assert status == succeeded', status: 'Failed', tone: 'critical' as const },
];

export default function Example() {
  return (
    <Sheet trigger={<Button>Open run steps</Button>} title="Run 2f9a41" padding="none">
      <Stack gap={0}>
        {steps.map((step) => (
          <Box key={step.name} paddingX={6} paddingY={3} border="subtle">
            <Inline justify="between">
              <Text weight="medium">{step.name}</Text>
              <Badge tone={step.tone} dot>
                {step.status}
              </Badge>
            </Inline>
          </Box>
        ))}
      </Stack>
    </Sheet>
  );
}
