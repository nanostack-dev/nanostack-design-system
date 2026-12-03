import { Button, Field, FormSection, Input, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={0}>
      <FormSection
        title="General"
        description="The name people see in alerts and on the status page."
        footer={
          <Button variant="solid" tone="accent">
            Save general
          </Button>
        }
      >
        <Field label="Monitor name">
          <Input defaultValue="Checkout health" width="fill" />
        </Field>
      </FormSection>
      <FormSection
        title="Schedule"
        description="How often the flow runs."
        footer={
          <Button variant="solid" tone="accent">
            Save schedule
          </Button>
        }
      >
        <Field label="Interval" description="In minutes. The minimum is 1.">
          <Input defaultValue="5" inputMode="numeric" width="fill" />
        </Field>
      </FormSection>
    </Stack>
  );
}
