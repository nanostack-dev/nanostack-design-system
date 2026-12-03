import { useState } from 'react';

import { Alert, Button } from '@nanostackorg/design-system';

export default function Example() {
  const [visible, setVisible] = useState(true);
  if (!visible) return <Button onClick={() => setVisible(true)}>Show the alert again</Button>;
  return (
    <Alert
      tone="warning"
      title="API key expires in 3 days"
      action={
        <Button size="sm" variant="outline">
          Rotate key
        </Button>
      }
      onDismiss={() => setVisible(false)}
    >
      Integrations that use ci-deploy-gate will start failing on 5 December.
    </Alert>
  );
}
