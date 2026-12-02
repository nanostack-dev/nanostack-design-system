import { Badge, Box, Button, Card, Inline, Stack, Text } from '@nanostackorg/design-system';

const runs = [
  { name: 'Checkout health', status: 'Passed', tone: 'success' as const },
  { name: 'Webhook signature check', status: 'Failed', tone: 'critical' as const },
  { name: 'Nightly export', status: 'Running', tone: 'info' as const },
];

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
                <Badge tone={run.tone} dot>
                  {run.status}
                </Badge>
              </Inline>
            </Box>
          ))}
        </Stack>
      </Card>
    </Box>
  );
}
