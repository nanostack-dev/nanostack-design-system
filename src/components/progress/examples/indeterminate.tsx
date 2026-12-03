import { Box, Progress } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Progress label="Waiting for a runner" value={null} />
    </Box>
  );
}
