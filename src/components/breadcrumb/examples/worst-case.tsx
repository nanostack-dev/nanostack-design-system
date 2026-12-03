import { Box, Breadcrumb } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="sm">
      <Breadcrumb
        items={[
          { label: 'Acme Payments International Holdings (EU) production workspace', href: '/' },
          {
            label:
              'payments-reconciliation-nightly-eu-central-1-with-retries-and-dead-letter-handling',
            href: '/flows/payments',
          },
          { label: 'run_2f9a41c7e83b5d0a6f1c2e4b7a9d3c5e8f0b1a2c3d4e5f60718293a4b5c6d7e8' },
        ]}
      />
    </Box>
  );
}
