import { DescriptionItem, DescriptionList, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <DescriptionList>
      <DescriptionItem term="Flow ID">
        <Text as="span" mono>
          flw_01HZX9K2M7Q4
        </Text>
      </DescriptionItem>
      <DescriptionItem term="Created">2 Dec 2026, 14:02</DescriptionItem>
      <DescriptionItem term="Environment">Production</DescriptionItem>
    </DescriptionList>
  );
}
