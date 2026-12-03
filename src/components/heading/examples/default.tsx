import { Heading, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={3}>
      <Heading level={1}>Checkout webhook</Heading>
      <Heading level={2}>Recent runs</Heading>
      <Heading level={3}>Assertions</Heading>
      <Heading level={4}>Response headers</Heading>
    </Stack>
  );
}
