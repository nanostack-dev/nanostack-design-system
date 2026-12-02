import { DotsThree } from '@phosphor-icons/react';

import { Box, Button, Card, IconButton, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Card
        as="section"
        href="/workspaces/payments-production-eu-west-1"
        title="Payments production eu-west-1 webhook delivery workspace with an extremely long name"
        description="wh_delivery_01HZX9K2M7Q4T8V6B3N5C1D0EFGHIJKLMNOPQRSTUVWXYZ0123456789"
        actions={<IconButton icon={<DotsThree weight="bold" />} label="Workspace actions" />}
        footer={<Button size="sm">Open 12,847,302,118 deliveries</Button>}
      >
        <Text tone="muted">
          https://hooks.acme-payments-production.example.com/stripe/webhooks/payment_intent.succeeded?signature=v1_7c2f9a1d3e5b8c0a4f6d2e9b1c3a5d7f
        </Text>
      </Card>
    </Box>
  );
}
