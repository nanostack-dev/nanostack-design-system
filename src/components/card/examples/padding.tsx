import { Card, Grid, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Grid columns={{ min: 200 }} gap={4}>
      <Card padding="sm" title="Small">
        <Text tone="muted">24 flows</Text>
      </Card>
      <Card padding="md" title="Medium">
        <Text tone="muted">24 flows</Text>
      </Card>
      <Card padding="lg" title="Large">
        <Text tone="muted">24 flows</Text>
      </Card>
    </Grid>
  );
}
