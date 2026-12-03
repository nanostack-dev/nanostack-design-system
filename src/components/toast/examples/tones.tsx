import { Button, Inline, useToast } from '@nanostackorg/design-system';

export default function Example() {
  const toast = useToast();
  return (
    <Inline gap={2}>
      <Button onClick={() => toast.show({ title: 'Flow saved' })}>Neutral</Button>
      <Button onClick={() => toast.show({ title: 'Monitor resumed', tone: 'success' })}>
        Success
      </Button>
      <Button
        onClick={() =>
          toast.show({
            title: 'Export ready',
            description: 'runs-2026-12.csv, 4.2 MB',
            tone: 'info',
          })
        }
      >
        Info
      </Button>
      <Button
        onClick={() =>
          toast.show({ title: 'Slow run', description: 'p95 rose to 2.8 s', tone: 'warning' })
        }
      >
        Warning
      </Button>
      <Button
        onClick={() =>
          toast.show({
            title: 'Run failed',
            description: 'No webhook within 30 s',
            tone: 'critical',
          })
        }
      >
        Critical
      </Button>
    </Inline>
  );
}
