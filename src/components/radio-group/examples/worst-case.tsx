import { Box, FieldGroup, Radio, RadioGroup, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Stack gap={6}>
        <FieldGroup legend="Callback target">
          <RadioGroup defaultValue="a">
            <Radio
              value="a"
              label="payments-production-eu-central-1-blue-green-candidate-release-2026-12-02"
              description="api.acme-payments-production.example.com/v1/payment_intents/pi_3NsK9LKj2eZvKYlo1a2b3c4d5e6f7g8h"
            />
            <Radio value="b" label="Staging" />
          </RadioGroup>
        </FieldGroup>
        <FieldGroup legend="Plan, as cards">
          <RadioGroup variant="card" defaultValue="a">
            <Radio
              value="a"
              label="Enterprise with unlimited members, workspaces, monitors and 10,000,000 monthly runs"
              description="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9eyJzdWIiOiJ3c19wYXltZW50cyIsImlhdCI6MTczMzEyMzQ1Nn0"
            />
            <Radio value="b" label="Free" />
          </RadioGroup>
        </FieldGroup>
      </Stack>
    </Box>
  );
}
