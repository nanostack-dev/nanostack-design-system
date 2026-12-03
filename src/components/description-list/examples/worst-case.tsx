import { Box, DescriptionItem, DescriptionList, Stack, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={8}>
      <Box maxWidth="md">
        <DescriptionList layout="inline">
          <DescriptionItem term="Webhook delivery identifier for the payment_intent.succeeded event">
            <Text as="span" mono>
              wh_delivery_01HZX9K2M7Q4T8V6B3N5C1D0EFGHIJKLMNOPQRSTUVWXYZ0123456789abcdef0123456789
            </Text>
          </DescriptionItem>
          <DescriptionItem term="Endpoint">
            https://hooks.acme-payments-production.example.com/stripe/webhooks/payment_intent.succeeded?signature=v1_7c2f9a1d3e5b8c0a4f6d2e9b1c3a5d7f
          </DescriptionItem>
          <DescriptionItem term="Deliveries">12,847,302,118</DescriptionItem>
          <DescriptionItem term="Last error" />
          <DescriptionItem term="Owner">{null}</DescriptionItem>
        </DescriptionList>
      </Box>
      <Box maxWidth="xs">
        <DescriptionList>
          <DescriptionItem term="Webhook delivery identifier">
            <Text as="span" mono>
              wh_delivery_01HZX9K2M7Q4T8V6B3N5C1D0EFGHIJKLMNOPQRSTUVWXYZ0123456789
            </Text>
          </DescriptionItem>
          <DescriptionItem term="Last error" />
        </DescriptionList>
      </Box>
    </Stack>
  );
}
