import { useState } from 'react';

import { Alert, Button, Stack } from '@nanostackorg/design-system';

export default function Example() {
  const [failed, setFailed] = useState(false);
  return (
    <Stack gap={3} align="start">
      <Button onClick={() => setFailed(true)}>Run flow</Button>
      {failed ? (
        <Alert tone="critical" live="assertive" title="Could not start the run">
          No runner is online in the Production environment. Connect a runner and try again.
        </Alert>
      ) : null}
    </Stack>
  );
}
