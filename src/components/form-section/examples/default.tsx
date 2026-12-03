import { Field, FormSection, Input } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <FormSection
      title="General"
      description="The name people see in alerts and on the status page."
    >
      <Field label="Monitor name">
        <Input defaultValue="Checkout health" width="fill" />
      </Field>
      <Field label="Flow" description="The flow this monitor runs.">
        <Input defaultValue="Checkout" width="fill" />
      </Field>
    </FormSection>
  );
}
