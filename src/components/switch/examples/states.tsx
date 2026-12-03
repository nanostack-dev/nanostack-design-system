import { Field, Stack, Switch } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={5}>
      <Field
        label="Enable monitor"
        description="Runs the flow every 5 minutes."
        error="Upgrade to Business to enable monitors"
      >
        <Switch />
      </Field>
      <Switch label="Share runs publicly" description="Managed by your organization." disabled />
      <Switch label="Require approval" disabled defaultChecked />
    </Stack>
  );
}
