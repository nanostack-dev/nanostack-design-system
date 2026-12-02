import { Button, Dialog, DialogClose, Text } from '@nanostackorg/design-system';
import { useState } from 'react';

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Show run summary</Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        size="sm"
        title="Run finished"
        footer={
          <DialogClose variant="solid" tone="accent">
            Done
          </DialogClose>
        }
      >
        <Text>12 steps passed in 4.1 s. The next run starts in 5 minutes.</Text>
      </Dialog>
    </>
  );
}
