import { Field, Radio, RadioGroup } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Field label="Retry policy" description="Applies to every step of the flow.">
      <RadioGroup defaultValue="failed">
        <Radio value="none" label="Never retry" />
        <Radio
          value="failed"
          label="Retry failed steps"
          description="Up to 3 times, with exponential backoff."
        />
        <Radio value="all" label="Retry the whole run" />
      </RadioGroup>
    </Field>
  );
}
