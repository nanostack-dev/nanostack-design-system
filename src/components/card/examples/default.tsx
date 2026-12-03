import { Card, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Card title="Signing secret" description="Verifies that webhooks come from Echopoint.">
      <Text tone="muted">
        Rotate it every 90 days. Existing deliveries keep working for 24 hours after a rotation.
      </Text>
    </Card>
  );
}
