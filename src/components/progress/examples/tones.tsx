import { Box, Progress, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Stack gap={5}>
        <Progress label="Importing runs" value={62} />
        <Progress label="Export finished" value={100} tone="success" />
        <Progress label="Rate limit used" value={86} tone="warning" />
        <Progress label="Import stopped" value={34} tone="critical" />
        <Progress label="Storage" value={48} tone="neutral" size="sm" />
      </Stack>
    </Box>
  );
}
