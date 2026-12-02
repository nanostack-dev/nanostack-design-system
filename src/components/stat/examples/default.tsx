import { Stat } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stat
      label="Success rate"
      value="99.2%"
      change="+0.4%"
      trend="positive"
      description="Last 7 days"
    />
  );
}
