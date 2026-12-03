import { Field, Radio, RadioGroup, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={5}>
      <Field label="Environment" error="Choose an environment to continue">
        <RadioGroup>
          <Radio value="production" label="Production" />
          <Radio value="staging" label="Staging" />
        </RadioGroup>
      </Field>
      <Field label="Region" description="Fixed when the workspace was created." disabled>
        <RadioGroup defaultValue="eu">
          <Radio value="eu" label="Europe" />
          <Radio value="us" label="North America" />
        </RadioGroup>
      </Field>
      <Field label="Plan">
        <RadioGroup defaultValue="team">
          <Radio value="team" label="Team" />
          <Radio
            value="business"
            label="Business"
            description="Contact sales to enable."
            disabled
          />
        </RadioGroup>
      </Field>
    </Stack>
  );
}
