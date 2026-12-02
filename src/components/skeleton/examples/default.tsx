import { Box, Skeleton } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Skeleton lines={3} />
    </Box>
  );
}
