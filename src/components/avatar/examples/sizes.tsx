import { Avatar, Inline, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={4}>
      <Inline gap={3}>
        <Avatar name="Maya Okafor" size="xs" />
        <Avatar name="Tomás Ibarra" size="sm" />
        <Avatar name="Priya Raman" size="md" />
        <Avatar name="Jonas Weber" size="lg" />
      </Inline>
      <Inline gap={3}>
        <Avatar name="Acme Payments" shape="square" size="xs" />
        <Avatar name="Northwind Logistics" shape="square" size="sm" />
        <Avatar name="Globex" shape="square" size="md" />
        <Avatar name="Initech production" shape="square" size="lg" />
      </Inline>
    </Stack>
  );
}
