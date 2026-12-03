import { Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Text size="sm" tone="muted">
      Last run{' '}
      <Text as="span" weight="medium">
        2 minutes ago
      </Text>{' '}
      by{' '}
      <Text as="span" tone="default" weight="medium">
        nightly-monitor
      </Text>
    </Text>
  );
}
