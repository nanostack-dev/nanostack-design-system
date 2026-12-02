import { Box, Skeleton, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Stack gap={4}>
        <Skeleton lines={12} />
        <Skeleton lines={2} width="1/4" />
        <Skeleton shape="rect" width="1/4" height="lg" />
        <Skeleton lines={0} />
      </Stack>
    </Box>
  );
}
