import { Button, Dialog, DialogClose, Inline, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Inline gap={2}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Dialog
          key={size}
          size={size}
          trigger={<Button>{`Open ${size}`}</Button>}
          title={`A ${size} dialog`}
          footer={<DialogClose>Close</DialogClose>}
        >
          <Text tone="muted">
            sm fits a message, md up to three fields, lg a preview or a short table.
          </Text>
        </Dialog>
      ))}
    </Inline>
  );
}
