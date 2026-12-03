import { Button, ConfirmDialog } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <ConfirmDialog
      trigger={<Button tone="critical">Delete flow</Button>}
      title="Delete Checkout webhook?"
      description="Its 3 monitors stop and its run history is deleted. This cannot be undone."
      confirmLabel="Delete flow"
      onConfirm={() => {}}
    />
  );
}
