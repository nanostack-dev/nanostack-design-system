import { Field, Input, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={5}>
      <Field label="Description" optional>
        <Input placeholder="What this flow checks" />
      </Field>
      <Field label="Webhook URL" error="Enter a URL that starts with https://">
        <Input defaultValue="http://hooks.acme.dev/stripe" />
      </Field>
      <Field label="Workspace" description="Set when the flow was created." disabled>
        <Input defaultValue="Payments" />
      </Field>
    </Stack>
  );
}
