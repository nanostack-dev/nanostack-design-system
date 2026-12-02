import { Box, Card, DescriptionItem, DescriptionList, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Card title="Run details">
        <DescriptionList>
          <DescriptionItem term="Run ID">
            <Text as="span" mono>
              run_9f3a21c7
            </Text>
          </DescriptionItem>
          <DescriptionItem term="Duration">1.4 s</DescriptionItem>
          <DescriptionItem term="Triggered by">Schedule</DescriptionItem>
        </DescriptionList>
      </Card>
    </Box>
  );
}
