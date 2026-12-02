import { Avatar, Inline } from '@nanostackorg/design-system';

const pixel =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="%23553355"/><circle cx="32" cy="26" r="12" fill="%23f4e8f4"/><rect x="12" y="42" width="40" height="22" rx="11" fill="%23f4e8f4"/></svg>';

export default function Example() {
  return (
    <Inline gap={3}>
      <Avatar name="Maya Okafor" src={pixel} size="lg" />
      <Avatar name="Tomás Ibarra" src="https://example.invalid/missing.png" size="lg" />
    </Inline>
  );
}
