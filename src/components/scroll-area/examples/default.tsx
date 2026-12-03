import { Box, ScrollArea, Stack, Text } from '@nanostackorg/design-system';

const lines = [
  '09:14:02  step 1  POST /v1/customers  201 Created  142 ms',
  '09:14:02  step 2  POST /v1/payment_intents  201 Created  188 ms',
  '09:14:03  step 3  POST /v1/payment_intents/pi_3Nz/confirm  200 OK  412 ms',
  '09:14:03  step 4  wait for payment_intent.succeeded  matched in 1.8 s',
  '09:14:05  step 5  GET /v1/charges?payment_intent=pi_3Nz  200 OK  96 ms',
  '09:14:05  step 6  assert $.data[0].status == "succeeded"  passed',
  '09:14:05  step 7  POST /v1/refunds  201 Created  164 ms',
  '09:14:06  step 8  assert $.status == "succeeded"  passed',
  '09:14:06  run finished  8 of 8 steps passed',
  '09:19:02  step 1  POST /v1/customers  201 Created  139 ms',
  '09:19:02  step 2  POST /v1/payment_intents  201 Created  201 ms',
  '09:19:03  step 3  POST /v1/payment_intents/pi_3Nz/confirm  200 OK  398 ms',
];

export default function Example() {
  return (
    <Box maxWidth="sm" border="subtle" radius="lg" background="surface" padding={3}>
      <ScrollArea label="Run log" maxHeight="sm">
        <Stack gap={1}>
          {lines.concat(lines).map((line, index) => (
            <Text key={index} size="sm" mono>
              {line}
            </Text>
          ))}
        </Stack>
      </ScrollArea>
    </Box>
  );
}
