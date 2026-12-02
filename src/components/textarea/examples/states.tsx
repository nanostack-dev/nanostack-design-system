import { Field, Stack, Textarea } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={5}>
      <Field label="Request body" error="Body is not valid JSON: unexpected token at line 2">
        <Textarea mono defaultValue={'{\n  "order_id": ord_9f3a\n}'} />
      </Field>
      <Field label="Description" disabled>
        <Textarea defaultValue="Managed by the Payments team." />
      </Field>
      <Field label="Run log">
        <Textarea readOnly defaultValue="12 steps passed, 0 failed in 4.2 s." />
      </Field>
    </Stack>
  );
}
