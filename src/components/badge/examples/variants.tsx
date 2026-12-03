import { Badge, Inline, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={3}>
      <Inline gap={2}>
        <Badge tone="critical">Soft</Badge>
        <Badge tone="critical" variant="solid">
          12
        </Badge>
        <Badge variant="outline">production</Badge>
        <Badge variant="solid">Owner</Badge>
      </Inline>
      <Inline gap={2}>
        <Badge size="sm">Small</Badge>
        <Badge size="sm" tone="success" dot>
          Passing
        </Badge>
      </Inline>
    </Stack>
  );
}
