import { Accordion, AccordionItem, Box, Stack, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="sm">
      <Accordion defaultValue={['long']}>
        <AccordionItem
          value="long"
          title="Delivery of payment_intent.succeeded to https://hooks.acme-payments-production.example.com/stripe/webhooks"
          description="wh_delivery_01HZX9K2M7Q4T8V6B3N5C1D0EFGHIJKLMNOPQRSTUVWXYZ0123456789"
        >
          <Stack gap={3}>
            <Text tone="muted">
              12,847,302,118 deliveries were attempted across 7 environments. The last 40 failed
              with 502.
            </Text>
            <Text mono>
              X-Echopoint-Signature:
              v1=7c2f9a1d3e5b8c0a4f6d2e9b1c3a5d7f7c2f9a1d3e5b8c0a4f6d2e9b1c3a5d7f
            </Text>
            {Array.from({ length: 8 }, (_, index) => (
              <Text key={index} tone="muted">
                Attempt {index + 1}: no answer from the endpoint within the 10 second timeout, retry
                scheduled.
              </Text>
            ))}
          </Stack>
        </AccordionItem>
        <AccordionItem value="empty" title="Empty section">
          <Text tone="muted">No content yet.</Text>
        </AccordionItem>
      </Accordion>
    </Box>
  );
}
