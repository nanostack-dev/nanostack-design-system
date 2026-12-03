import { Stack, Switch } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={4}>
      <Switch size="sm" label="Pause monitor" defaultChecked />
      <Switch size="md" label="Pause monitor" defaultChecked />
    </Stack>
  );
}
