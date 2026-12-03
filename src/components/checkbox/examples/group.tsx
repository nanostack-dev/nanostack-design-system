import { Checkbox, CheckboxGroup, FieldGroup } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <FieldGroup legend="Notify on" description="Sent to the workspace owners.">
      <CheckboxGroup defaultValue={['failed']}>
        <Checkbox value="failed" label="Failed runs" />
        <Checkbox
          value="recovered"
          label="Recovered monitors"
          description="When a monitor passes again after a failure."
        />
        <Checkbox value="slow" label="Slow runs" />
      </CheckboxGroup>
    </FieldGroup>
  );
}
