import { DotsThree } from '@phosphor-icons/react';

import { Box, Button, Card, IconButton, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="sm">
      <Card
        title="Production environment"
        description="Runs here use the live Stripe account."
        actions={<IconButton icon={<DotsThree weight="bold" />} label="Environment actions" />}
        footer={
          <>
            <Text as="span" size="sm" tone="muted">
              Updated 4 minutes ago
            </Text>
            <Button size="sm" variant="solid" tone="accent">
              Edit variables
            </Button>
          </>
        }
      >
        <Text tone="muted">
          14 variables, 3 secrets. Two monitors run against this environment every 5 minutes.
        </Text>
      </Card>
    </Box>
  );
}
