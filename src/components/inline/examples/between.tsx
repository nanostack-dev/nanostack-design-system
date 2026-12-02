import { Button, Heading, Inline } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Inline justify="between">
      <Heading level={3}>Recent runs</Heading>
      <Button size="sm">Export CSV</Button>
    </Inline>
  );
}
