import { Field, Select, Stack } from '@nanostackorg/design-system';

const items = [
  { value: 'production', label: 'Production' },
  { value: 'staging', label: 'Staging' },
];

export default function Example() {
  return (
    <Stack gap={5}>
      <Field label="Environment" error="Choose an environment before saving">
        <Select placeholder="Choose an environment" items={items} />
      </Field>
      <Field label="Workspace region" description="Fixed when the workspace was created." disabled>
        <Select defaultValue="production" items={items} />
      </Field>
    </Stack>
  );
}
