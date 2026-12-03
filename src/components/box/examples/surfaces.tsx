import { Box, Grid, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Grid columns={{ min: 160 }} gap={3}>
      <Box padding={4} background="canvas" border="subtle" radius="lg">
        <Text size="sm">canvas</Text>
      </Box>
      <Box padding={4} background="subtle" radius="lg">
        <Text size="sm">subtle</Text>
      </Box>
      <Box padding={4} background="surface" shadow="sm" radius="lg">
        <Text size="sm">surface</Text>
      </Box>
      <Box padding={4} background="raised" shadow="md" radius="lg">
        <Text size="sm">raised</Text>
      </Box>
      <Box padding={4} background="sunken" radius="lg">
        <Text size="sm">sunken</Text>
      </Box>
    </Grid>
  );
}
