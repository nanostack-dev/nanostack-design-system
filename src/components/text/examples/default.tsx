import { Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Text>
      Creates a payment intent, confirms it, then waits for the payment_intent.succeeded webhook.
      Runs every 5 minutes.
    </Text>
  );
}
