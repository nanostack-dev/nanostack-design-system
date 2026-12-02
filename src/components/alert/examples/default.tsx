import { Alert } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Alert title="Monitor paused">
      Checkout health stopped running at 14:02 because its environment has no active runner. Runs
      resume when a runner connects.
    </Alert>
  );
}
