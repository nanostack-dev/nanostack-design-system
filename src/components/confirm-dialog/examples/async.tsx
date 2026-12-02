import { Button, ConfirmDialog } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <ConfirmDialog
      trigger={<Button tone="critical">Revoke key</Button>}
      title="Revoke ci-production?"
      description="Calls made with this key start failing at once."
      confirmLabel="Revoke key"
      onConfirm={() => new Promise((resolve) => setTimeout(resolve, 1200))}
    />
  );
}
