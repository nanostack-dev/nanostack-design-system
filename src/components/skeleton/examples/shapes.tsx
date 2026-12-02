import { Box, Inline, Skeleton, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="sm">
      <Stack gap={5}>
        <Inline gap={3} align="center">
          <Skeleton shape="circle" size="lg" />
          <Stack gap={2}>
            <Skeleton width="1/2" />
            <Skeleton width="1/4" />
          </Stack>
        </Inline>
        <Skeleton shape="rect" height="xl" />
        <Skeleton shape="rect" height="sm" width="3/4" />
        <Skeleton lines={3} />
      </Stack>
    </Box>
  );
}
