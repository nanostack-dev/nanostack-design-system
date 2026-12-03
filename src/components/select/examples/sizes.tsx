import { Box, Field, Select, Stack } from '@nanostackorg/design-system';

const intervals = [
  { value: '1m', label: 'Every minute' },
  { value: '5m', label: 'Every 5 minutes' },
  { value: '1h', label: 'Every hour' },
];

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Stack gap={4}>
        <Field label="Small">
          <Select size="sm" defaultValue="5m" items={intervals} />
        </Field>
        <Field label="Medium">
          <Select defaultValue="5m" items={intervals} />
        </Field>
        <Field label="Large">
          <Select size="lg" defaultValue="5m" items={intervals} />
        </Field>
        <Field label="Fits its content">
          <Select width="auto" defaultValue="5m" items={intervals} />
        </Field>
      </Stack>
    </Box>
  );
}
