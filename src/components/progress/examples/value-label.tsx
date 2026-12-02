import { Box, Progress, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Stack gap={5}>
        <Progress
          label="Importing runs"
          value={4200}
          max={12000}
          valueLabel={(value, max) =>
            `${value.toLocaleString('en')} of ${max.toLocaleString('en')} runs`
          }
        />
        <Progress label="Exporting the March report" labelHidden value={30} size="sm" />
      </Stack>
    </Box>
  );
}
