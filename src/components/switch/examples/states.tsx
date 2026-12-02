import { Field, Stack, Switch } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={5}>
      <Field
        label="Monitoring"
        description="Runs the flow every 5 minutes."
        error="Upgrade to Business to enable monitors"
      >
        <Switch label="Enable monitor" />
      </Field>
      <Switch label="Share runs publicly" description="Managed by your organization." disabled />
      <Switch label="Require approval" disabled defaultChecked />
    </Stack>
  );
}
