import { Button, Dialog, DialogClose, Field, Input, Stack } from '@nanostackorg/design-system';
import { useState } from 'react';

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      dismissible={false}
      trigger={
        <Button variant="solid" tone="accent">
          Create API key
        </Button>
      }
      title="Create API key"
      description="The key can run flows and read results in the Payments workspace."
      onSubmit={(event) => {
        event.preventDefault();
        setOpen(false);
      }}
      footer={
        <>
          <DialogClose />
          <Button type="submit" variant="solid" tone="accent">
            Create key
          </Button>
        </>
      }
    >
      <Stack gap={5}>
        <Field
          label="Name"
          description="Shown in the audit log next to every call made with the key."
        >
          <Input required placeholder="ci-production" />
        </Field>
        <Field label="Expires after" optional>
          <Input type="number" defaultValue={90} trailing="days" width="auto" />
        </Field>
      </Stack>
    </Dialog>
  );
}
