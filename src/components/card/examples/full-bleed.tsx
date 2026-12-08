import { Badge, Box, Button, Card, Inline, Stack, Text } from '@nanostackorg/design-system';

const runs = [
  { name: 'Checkout health', status: 'passed' },
  { name: 'Webhook signature check', status: 'failed' },
  { name: 'Nightly export', status: 'running' },
] as const;

// The normal outcome is text; a failure and a run in progress get a badge, and only the live one a dot.
const STATUS = {
  passed: (
    <Text as="span" tone="muted">
      Passed
    </Text>
  ),
  failed: <Badge tone="critical">Failed</Badge>,
  running: (
    <Badge tone="info" dot>
      Running
    </Badge>
  ),
};

export default function Example() {
  return (
    <Box maxWidth="md">
      <Card
        title="Latest runs"
        padding="none"
        actions={
          <Button size="sm" variant="ghost">
            View all
          </Button>
        }
      >
        <Stack gap={0}>
          {runs.map((run) => (
            <Box key={run.name} paddingX={4} paddingY={3} border="subtle">
              <Inline justify="between">
                <Text weight="medium">{run.name}</Text>
                {STATUS[run.status]}
              </Inline>
            </Box>
          ))}
        </Stack>
      </Card>
    </Box>
  );
}
