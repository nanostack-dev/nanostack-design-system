import { Field, Input, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={4}>
      <Field label="Small">
        <Input size="sm" defaultValue="run_8f3a1c" />
      </Field>
      <Field label="Medium">
        <Input defaultValue="run_8f3a1c" />
      </Field>
      <Field label="Large">
        <Input size="lg" defaultValue="run_8f3a1c" />
      </Field>
    </Stack>
  );
}
