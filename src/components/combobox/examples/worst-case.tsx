import { Box, Combobox, Field, Stack } from '@nanostackorg/design-system';

const many = Array.from({ length: 300 }, (_, index) => ({
  value: `flow-${index + 1}`,
  label: `Checkout regression flow ${index + 1}`,
}));

const long = [
  {
    value: 'long',
    label: 'payments-production-eu-central-1-blue-green-candidate-release-2026-12-02',
    description:
      'api.acme-payments-production.example.com/v1/payment_intents/pi_3NsK9LKj2eZvKYlo1a2b3c4d5e6f7g8h',
  },
  { value: 'short', label: 'QA' },
];

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Stack gap={5}>
        <Field label="Environment with a long name">
          <Combobox items={long} defaultValue="long" />
        </Field>
        <Field label="Flow, 300 options">
          <Combobox items={many} placeholder="Search flows" emptyText="No flows match" />
        </Field>
        <Field label="No options yet">
          <Combobox items={[]} placeholder="Search workspaces" emptyText="No workspaces yet" />
        </Field>
      </Stack>
    </Box>
  );
}
