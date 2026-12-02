import { Button, useToast } from '@nanostackorg/design-system';

export default function Example() {
  const toast = useToast();
  const exportRuns = () =>
    new Promise<string>((resolve) => setTimeout(() => resolve('runs-2026-12.csv'), 1500));
  return (
    <Button
      onClick={() =>
        toast.promise(exportRuns(), {
          loading: { title: 'Exporting 1,284 runs…' },
          success: (file) => ({ title: 'Export ready', description: file, tone: 'success' }),
          error: {
            title: 'Export failed',
            description: 'Try again in a minute.',
            tone: 'critical',
          },
        })
      }
    >
      Export runs
    </Button>
  );
}
