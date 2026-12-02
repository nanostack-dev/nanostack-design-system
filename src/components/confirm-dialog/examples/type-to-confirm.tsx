import { Button, ConfirmDialog } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <ConfirmDialog
      trigger={<Button tone="critical">Delete workspace</Button>}
      title="Delete the Payments workspace?"
      description="24 flows, 61 monitors, every API key and 90 days of run history are deleted for everyone. This cannot be undone."
      confirmLabel="Delete workspace"
      confirmationText="payments"
      onConfirm={() => {}}
    />
  );
}
