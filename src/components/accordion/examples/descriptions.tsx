import { Accordion, AccordionItem, Box, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="md">
      <Accordion>
        <AccordionItem value="network" title="Network" description="Timeouts, retries and proxies">
          <Text tone="muted">Applies to every step of the flow unless a step overrides it.</Text>
        </AccordionItem>
        <AccordionItem value="variables" title="Variables" description="14 variables, 3 secrets">
          <Text tone="muted">Secrets are hidden after saving and never shown in run logs.</Text>
        </AccordionItem>
        <AccordionItem
          value="retention"
          title="Retention"
          description="Available on the Team plan"
          disabled
        >
          <Text tone="muted">Keep runs for up to a year.</Text>
        </AccordionItem>
      </Accordion>
    </Box>
  );
}
