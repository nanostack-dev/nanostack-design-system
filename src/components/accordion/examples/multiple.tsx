import { Accordion, AccordionItem, Box, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="md">
      <Accordion multiple defaultValue={['request', 'response']}>
        <AccordionItem value="request" title="Request">
          <Text tone="muted">POST /v1/orders with a JSON body of 412 bytes.</Text>
        </AccordionItem>
        <AccordionItem value="response" title="Response">
          <Text tone="muted">201 Created in 184 ms. The body matched the schema.</Text>
        </AccordionItem>
        <AccordionItem value="assertions" title="Assertions">
          <Text tone="muted">3 of 3 passed.</Text>
        </AccordionItem>
      </Accordion>
    </Box>
  );
}
