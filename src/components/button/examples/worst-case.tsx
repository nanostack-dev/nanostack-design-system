import { Box, Button, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Stack gap={2}>
        <Button variant="solid" tone="accent" width="fill">
          Re-run every failed run from the last 24 hours across all production flows
        </Button>
        <Button width="fill">Supercalifragilisticexpialidocious_webhook_handler</Button>
        <Button size="sm">A</Button>
      </Stack>
    </Box>
  );
}
