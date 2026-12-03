import { Box, Progress, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Stack gap={5}>
        <Progress
          label="Importing 12,847,302,118 webhook deliveries from the legacy payments-production-eu-west-1 archive"
          value={7_412_903_551}
          max={12_847_302_118}
          valueLabel={(value, max) =>
            `${value.toLocaleString('en')} of ${max.toLocaleString('en')}`
          }
        />
        <Progress label="Importing runs" value={0} />
        <Progress label="Importing runs" value={1000} max={1000} tone="success" />
      </Stack>
    </Box>
  );
}
