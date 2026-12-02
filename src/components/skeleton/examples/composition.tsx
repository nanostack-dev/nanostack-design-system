import { useState } from 'react';

import { Box, Button, Inline, Skeleton, Stack, Text } from '@nanostackorg/design-system';

const runs = ['Checkout health', 'Webhook signature check', 'Nightly export'];

export default function Example() {
  const [loading, setLoading] = useState(true);
  return (
    <Box maxWidth="sm">
      <Stack gap={4}>
        <Button onClick={() => setLoading((value) => !value)}>
          {loading ? 'Show loaded runs' : 'Show loading state'}
        </Button>
        <div aria-busy={loading}>
          <Stack gap={4}>
            {loading
              ? runs.map((run) => (
                  <Inline key={run} gap={3} align="center">
                    <Skeleton shape="circle" size="sm" />
                    <Stack gap={2}>
                      <Skeleton width="3/4" />
                      <Skeleton width="1/4" />
                    </Stack>
                  </Inline>
                ))
              : runs.map((run) => (
                  <Text key={run} as="div">
                    {run}
                  </Text>
                ))}
          </Stack>
        </div>
      </Stack>
    </Box>
  );
}
