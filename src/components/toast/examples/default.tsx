import { Button, useToast } from '@nanostackorg/design-system';

export default function Example() {
  const toast = useToast();
  return (
    <Button
      onClick={() =>
        toast.show({ title: 'Run started', description: 'Checkout webhook on production' })
      }
    >
      Run flow
    </Button>
  );
}
