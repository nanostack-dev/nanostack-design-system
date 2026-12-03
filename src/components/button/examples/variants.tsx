import { Button, Inline } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Inline gap={2}>
      <Button variant="solid" tone="accent">
        Save flow
      </Button>
      <Button variant="soft" tone="accent">
        Add step
      </Button>
      <Button variant="outline">Cancel</Button>
      <Button variant="ghost">Duplicate</Button>
    </Inline>
  );
}
