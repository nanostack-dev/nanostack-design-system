import { Button, Inline } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Inline gap={2}>
      <Button variant="solid" tone="accent" loading>
        Saving
      </Button>
      <Button loading>Testing</Button>
      <Button disabled>Export CSV</Button>
      <Button variant="solid" tone="accent" disabled>
        Create key
      </Button>
    </Inline>
  );
}
