import { Field, Textarea } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Field label="Description" description="Shown to everyone in the workspace." optional>
      <Textarea placeholder="Checks that a paid order sends the receipt webhook" />
    </Field>
  );
}
