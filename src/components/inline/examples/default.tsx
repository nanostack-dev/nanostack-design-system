import { Badge, Inline } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Inline gap={2}>
      <Badge tone="critical">Failed</Badge>
      <Badge tone="warning">Slow</Badge>
      <Badge>Draft</Badge>
    </Inline>
  );
}
