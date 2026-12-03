import { Field, Select } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Field label="Environment" description="Where the monitor runs.">
      <Select
        placeholder="Choose an environment"
        items={[
          { value: 'production', label: 'Production' },
          { value: 'staging', label: 'Staging' },
          { value: 'development', label: 'Development' },
        ]}
      />
    </Field>
  );
}
