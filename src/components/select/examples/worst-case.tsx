import { Box, Field, Select, Stack } from '@nanostackorg/design-system';

const workspaces = Array.from({ length: 40 }, (_, index) => ({
  value: `ws-${index + 1}`,
  label: `Workspace ${index + 1}`,
}));

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Stack gap={5}>
        <Field label="Callback environment">
          <Select
            defaultValue="long"
            items={[
              {
                value: 'long',
                label: 'payments-production-eu-central-1-blue-green-candidate-release-2026-12-02',
                description:
                  'api.acme-payments-production.example.com/v1/payment_intents/pi_3NsK9LKj2eZvKYlo1a2b3c4d5e6f7g8h',
              },
              { value: 'empty', label: '' },
            ]}
          />
        </Field>
        <Field label="Workspace, forty options">
          <Select placeholder="Choose a workspace" items={workspaces} />
        </Field>
        <Field label="No options">
          <Select placeholder="No environments yet" items={[]} />
        </Field>
      </Stack>
    </Box>
  );
}
