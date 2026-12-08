import { Checkbox, CheckboxGroup, FieldGroup } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <FieldGroup legend="Notify on" description="Alerts go to the workspace's alert channel.">
      <CheckboxGroup defaultValue={['failed']}>
        <Checkbox value="failed" label="Failed runs" />
        <Checkbox value="recovered" label="Recovered monitors" />
      </CheckboxGroup>
    </FieldGroup>
  );
}
