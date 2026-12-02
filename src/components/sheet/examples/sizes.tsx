import { Button, Inline, Sheet, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Inline gap={2}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Sheet
          key={size}
          size={size}
          trigger={<Button>Size {size}</Button>}
          title="Webhook delivery d_81"
          description="Responded 502 in 1.2 s"
        >
          <Text>The endpoint returned 502 Bad Gateway. The next retry is in 5 minutes.</Text>
        </Sheet>
      ))}
    </Inline>
  );
}
