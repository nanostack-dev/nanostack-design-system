import { Button, useToast } from '@nanostackorg/design-system';

export default function Example() {
  const toast = useToast();
  return (
    <Button
      onClick={() =>
        toast.show({
          title: 'Monitor paused',
          description: 'Checkout webhook every 5 minutes',
          action: {
            label: 'Undo',
            onClick: () => toast.show({ title: 'Monitor resumed', tone: 'success' }),
          },
        })
      }
    >
      Pause monitor
    </Button>
  );
}
