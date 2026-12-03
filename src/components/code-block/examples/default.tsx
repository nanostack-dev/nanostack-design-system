import { CodeBlock } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <CodeBlock
      code={`curl -X POST https://api.echopoint.dev/v1/flows/checkout/runs \\
  -H "Authorization: Bearer $ECHOPOINT_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"environment": "staging"}'`}
    />
  );
}
