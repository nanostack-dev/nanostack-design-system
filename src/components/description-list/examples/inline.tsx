import { Badge, Box, DescriptionItem, DescriptionList, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="md">
      <DescriptionList layout="inline">
        <DescriptionItem term="Flow ID">
          <Text as="span" mono>
            flw_01HZX9K2M7Q4
          </Text>
        </DescriptionItem>
        <DescriptionItem term="Status">
          <Badge tone="success" dot>
            Active
          </Badge>
        </DescriptionItem>
        <DescriptionItem term="Environment">Production</DescriptionItem>
        <DescriptionItem term="Schedule">Every 5 minutes</DescriptionItem>
        <DescriptionItem term="Created">2 Dec 2026, 14:02, by Maya Okafor</DescriptionItem>
      </DescriptionList>
    </Box>
  );
}
