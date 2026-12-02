import { Code, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Text>
      The step waits for <Code>payment_intent.succeeded</Code> and reads <Code>data.object.id</Code> into{' '}
      <Code>paymentId</Code>.
    </Text>
  );
}
