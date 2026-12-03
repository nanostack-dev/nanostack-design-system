import { Button, Inline } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Inline gap={2}>
      <Button variant="solid" tone="critical">
        Delete flow
      </Button>
      <Button variant="soft" tone="critical">
        Revoke key
      </Button>
      <Button variant="outline" tone="critical">
        Remove member
      </Button>
      <Button variant="solid" tone="neutral">
        Open in editor
      </Button>
    </Inline>
  );
}
