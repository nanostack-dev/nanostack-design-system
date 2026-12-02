import { FieldGroup, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <FieldGroup legend="Notify on" description="Alerts go to the workspace's alert channel.">
      <Text tone="muted">Checkboxes go here.</Text>
    </FieldGroup>
  );
}
