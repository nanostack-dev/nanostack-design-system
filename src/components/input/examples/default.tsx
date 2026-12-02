import { Field, Input } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Field label="Webhook URL">
      <Input type="url" placeholder="https://hooks.acme.dev/stripe" />
    </Field>
  );
}
