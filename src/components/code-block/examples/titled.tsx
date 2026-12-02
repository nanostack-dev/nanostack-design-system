import { CodeBlock, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={4}>
      <CodeBlock
        title="checkout.flow.yaml"
        language="YAML"
        code={`name: Checkout
steps:
  - request: POST /v1/payment_intents
    expect:
      status: 201
  - wait: webhook payment_intent.succeeded
    timeout: 30s`}
      />
      <CodeBlock
        language="JSON"
        code={`{
  "id": "run_2f9a41",
  "status": "passed",
  "steps": 8,
  "duration_ms": 6412
}`}
      />
    </Stack>
  );
}
