import { FieldGroup, Radio, RadioGroup } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <FieldGroup legend="Environment" description="Variables and secrets are kept per environment.">
      <RadioGroup variant="card" defaultValue="staging">
        <Radio
          value="production"
          label="Production"
          description="Runs against live services. Alerts the on-call team."
        />
        <Radio
          value="staging"
          label="Staging"
          description="Runs against the shared pre-release stack."
        />
        <Radio
          value="development"
          label="Development"
          description="Runs against your local mock API."
        />
      </RadioGroup>
    </FieldGroup>
  );
}
