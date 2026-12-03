import { Switch } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Switch
      label="Send alerts"
      description="Alerts the on-call team when a run fails."
      defaultChecked
    />
  );
}
