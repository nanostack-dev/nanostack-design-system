import { Checkbox, Field, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={5}>
      <Field label="Data processing" error="Accept the terms to continue">
        <Checkbox label="I accept the data processing terms" />
      </Field>
      <Checkbox
        label="Archived flows"
        description="Managed by the Payments team."
        disabled
        defaultChecked
      />
      <Checkbox label="Select all runs" indeterminate />
    </Stack>
  );
}
