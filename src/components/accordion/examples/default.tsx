import { Accordion, AccordionItem, Box, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="md">
      <Accordion defaultValue={['headers']}>
        <AccordionItem value="headers" title="Request headers">
          <Text tone="muted">
            Authorization, Content-Type and X-Echopoint-Signature are sent with every delivery.
          </Text>
        </AccordionItem>
        <AccordionItem value="retries" title="Retries">
          <Text tone="muted">
            Failed deliveries retry 5 times, with a delay that doubles from 30 seconds.
          </Text>
        </AccordionItem>
        <AccordionItem value="timeouts" title="Timeouts">
          <Text tone="muted">
            Echopoint waits 10 seconds for an answer before it counts the delivery as failed.
          </Text>
        </AccordionItem>
      </Accordion>
    </Box>
  );
}
