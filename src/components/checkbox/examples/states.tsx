import { Checkbox, Field, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={5}>
      <Field label="I accept the data processing terms" error="Accept the terms to continue">
        <Checkbox />
      </Field>
      <Checkbox
        label="Archived flows"
        description="Managed by the Payments team."
        disabled
        defaultChecked
      />
      <Checkbox
        label="Manage members"
        description="Owners always manage members."
        readOnly
        defaultChecked
      />
      <Checkbox label="Select all runs" indeterminate />
    </Stack>
  );
}
