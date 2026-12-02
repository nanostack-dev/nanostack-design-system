import { Field, Input } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Field label="Flow name" description="Shown in run notifications and on the status page.">
      <Input defaultValue="Checkout webhook" />
    </Field>
  );
}
