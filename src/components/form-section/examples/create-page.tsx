import {
  Button,
  ButtonLink,
  Field,
  FormActions,
  FormSection,
  Input,
  Stack,
} from '@nanostackorg/design-system';

export default function Example() {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <Stack gap={0}>
        <FormSection
          title="General"
          description="The name people see in alerts and on the status page."
        >
          <Field label="Monitor name">
            <Input placeholder="Checkout health" width="fill" />
          </Field>
          <Field label="Flow">
            <Input placeholder="Checkout" width="fill" />
          </Field>
        </FormSection>
        <FormSection
          title="Schedule"
          description="How often the flow runs. Runs start at the top of each interval."
        >
          <Field label="Interval" description="In minutes. The minimum is 1.">
            <Input defaultValue="5" inputMode="numeric" width="fill" />
          </Field>
        </FormSection>
        <FormSection title="Notifications" description="Who hears about a failing run.">
          <Field label="Alert email" optional>
            <Input type="email" placeholder="oncall@acme.dev" width="fill" />
          </Field>
        </FormSection>
        <FormActions>
          <ButtonLink href="/monitors">Cancel</ButtonLink>
          <Button type="submit" variant="solid" tone="accent">
            Create monitor
          </Button>
        </FormActions>
      </Stack>
    </form>
  );
}
