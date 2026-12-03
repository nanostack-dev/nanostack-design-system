import { Key } from '@phosphor-icons/react';

import { Box, Button, EmptyState } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="sm" border="subtle" radius="lg" background="surface">
      <EmptyState
        size="sm"
        headingLevel={4}
        icon={<Key />}
        title="No API keys"
        description="Create a key to call Echopoint from CI."
        actions={<Button size="sm">Create API key</Button>}
      />
    </Box>
  );
}
