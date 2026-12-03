import { Button, Dialog, DialogClose, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Dialog
      trigger={<Button>Rotate signing secret</Button>}
      title="Rotate signing secret"
      description="Webhooks signed with the old secret keep verifying for 24 hours."
      footer={
        <>
          <DialogClose />
          <Button variant="solid" tone="accent">
            Rotate secret
          </Button>
        </>
      }
    >
      <Text tone="muted">
        Update every service that verifies Checkout webhook signatures before the old secret
        expires.
      </Text>
    </Dialog>
  );
}
