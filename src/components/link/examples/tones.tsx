import { Link, Stack, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={3}>
      <Text>
        Monitor <Link href="/monitors/checkout">Checkout health</Link> runs every 5 minutes.
      </Text>
      <Text tone="muted" size="sm">
        Owned by{' '}
        <Link href="/members/maya" tone="muted">
          Maya Okafor
        </Link>
        . Changes are recorded in the audit log.
      </Text>
    </Stack>
  );
}
