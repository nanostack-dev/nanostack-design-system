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
        description="A key lets CI run flows and read their results."
        actions={<Button size="sm">Create API key</Button>}
      />
    </Box>
  );
}
