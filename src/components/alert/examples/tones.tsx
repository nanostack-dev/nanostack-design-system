import { Alert, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={3}>
      <Alert tone="neutral" title="Draft saved">
        Your changes to Checkout health are saved but not published.
      </Alert>
      <Alert tone="info" title="Runs are kept for 30 days">
        Older runs are deleted automatically. Export them first if you need a record.
      </Alert>
      <Alert tone="success" title="Webhook verified">
        Echopoint received the test delivery from Stripe and the signature matched.
      </Alert>
      <Alert tone="warning" title="API key expires in 3 days">
        The key ci-deploy-gate stops working on 5 December.
      </Alert>
      <Alert tone="critical" title="Last 3 runs failed">
        The step Create order returned 502 each time since 09:41.
      </Alert>
    </Stack>
  );
}
