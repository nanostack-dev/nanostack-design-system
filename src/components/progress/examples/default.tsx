import { Box, Progress } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Progress label="Importing runs" value={62} />
    </Box>
  );
}
