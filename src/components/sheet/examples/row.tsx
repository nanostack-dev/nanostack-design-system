import { useState } from 'react';

import { Button, Sheet, Stack, Text } from '@nanostackorg/design-system';

const runs = [
  { id: 'run_2f9a41', status: 'Passed', duration: '6.4 s' },
  { id: 'run_8c1d07', status: 'Failed at step 4', duration: '2.1 s' },
  { id: 'run_b73e92', status: 'Passed', duration: '5.9 s' },
];

export default function Example() {
  // In a product this value comes from the URL: ?run=run_2f9a41
  const [openRun, setOpenRun] = useState<string | null>(null);
  const run = runs.find((candidate) => candidate.id === openRun);
  return (
    <>
      <Stack gap={2} align="start">
        {runs.map((item) => (
          <Button key={item.id} variant="ghost" onClick={() => setOpenRun(item.id)}>
            {item.id}
          </Button>
        ))}
      </Stack>
      <Sheet
        open={run !== undefined}
        onOpenChange={(next) => {
          if (!next) setOpenRun(null);
        }}
        title={run?.id ?? ''}
        description={run?.status}
      >
        <Text>Duration {run?.duration}</Text>
      </Sheet>
    </>
  );
}
