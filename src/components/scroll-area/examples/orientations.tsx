import { Box, ScrollArea, Stack, Text } from '@nanostackorg/design-system';

const response =
  '{"id":"pi_3NzQ7sK2eZvKYlo2C0Dh9mQp","object":"payment_intent","amount":4200,"currency":"eur","status":"succeeded","metadata":{"flow":"checkout","environment":"production","run":"run_2f9a41"}}';

export default function Example() {
  return (
    <Stack gap={4}>
      <Box maxWidth="xs" border="subtle" radius="lg" background="surface" padding={3}>
        <ScrollArea label="Response body" orientation="horizontal">
          <Text size="sm" mono>
            {response}
          </Text>
        </ScrollArea>
      </Box>
      <Box maxWidth="xs" border="subtle" radius="lg" background="surface" padding={3}>
        <ScrollArea label="Response preview" orientation="both" maxHeight="sm">
          <Stack gap={1}>
            {Array.from({ length: 24 }, (_, index) => (
              <Text key={index} size="sm" mono>
                {`${index + 1}  ${response}`}
              </Text>
            ))}
          </Stack>
        </ScrollArea>
      </Box>
    </Stack>
  );
}
