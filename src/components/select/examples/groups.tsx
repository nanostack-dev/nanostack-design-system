import { Field, Select } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Field label="Runner region">
      <Select
        placeholder="Choose a region"
        groups={[
          {
            label: 'Europe',
            items: [
              { value: 'eu-central', label: 'Frankfurt' },
              { value: 'eu-west', label: 'Dublin' },
            ],
          },
          {
            label: 'North America',
            items: [
              { value: 'us-east', label: 'Virginia' },
              { value: 'ca-central', label: 'Montreal' },
            ],
          },
        ]}
      />
    </Field>
  );
}
