import { useState } from 'react';

import {
  Accordion,
  AccordionItem,
  Box,
  Button,
  Inline,
  Stack,
  Text,
} from '@nanostackorg/design-system';

export default function Example() {
  const [open, setOpen] = useState<string[]>([]);
  return (
    <Box maxWidth="md">
      <Stack gap={4}>
        <Inline gap={2}>
          <Button onClick={() => setOpen(['step-3'])}>Show the failed step</Button>
          <Button onClick={() => setOpen([])}>Close all</Button>
        </Inline>
        <Accordion value={open} onValueChange={setOpen}>
          <AccordionItem value="step-1" title="1. Create order">
            <Text tone="muted">201 Created in 184 ms.</Text>
          </AccordionItem>
          <AccordionItem value="step-2" title="2. Pay order">
            <Text tone="muted">200 OK in 412 ms.</Text>
          </AccordionItem>
          <AccordionItem value="step-3" title="3. Fetch receipt">
            <Text tone="critical">502 Bad Gateway after 3 retries.</Text>
          </AccordionItem>
        </Accordion>
      </Stack>
    </Box>
  );
}
