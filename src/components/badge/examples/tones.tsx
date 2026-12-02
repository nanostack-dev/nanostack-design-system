import { Badge, Inline } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Inline gap={2}>
      <Badge>Draft</Badge>
      <Badge tone="accent">New</Badge>
      <Badge tone="info">Scheduled</Badge>
      <Badge tone="success" dot>
        Passing
      </Badge>
      <Badge tone="warning" dot>
        Degraded
      </Badge>
      <Badge tone="critical" dot>
        Failing
      </Badge>
    </Inline>
  );
}
