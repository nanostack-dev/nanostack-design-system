import { Link, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Text>
      Verify the signature with the{' '}
      <Link href="https://docs.echopoint.dev/webhooks/signatures" external>
        webhook signing guide
      </Link>
      , then rotate the secret.
    </Text>
  );
}
