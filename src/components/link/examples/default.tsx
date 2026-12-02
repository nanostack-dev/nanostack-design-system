import { Link, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Text>
      The last run failed at step 4. Open <Link href="/runs/run_2f9a41">run 2f9a41</Link> to see the
      response.
    </Text>
  );
}
