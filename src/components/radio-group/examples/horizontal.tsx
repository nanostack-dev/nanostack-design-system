import { Field, Radio, RadioGroup } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Field label="Method">
      <RadioGroup orientation="horizontal" defaultValue="POST">
        <Radio value="GET" label="GET" />
        <Radio value="POST" label="POST" />
        <Radio value="PUT" label="PUT" />
        <Radio value="DELETE" label="DELETE" />
      </RadioGroup>
    </Field>
  );
}
