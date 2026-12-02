import { Checkbox, CheckboxGroup, FieldGroup } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <FieldGroup legend="Webhook events">
      <CheckboxGroup allValues={['created', 'updated', 'deleted']} defaultValue={['created']}>
        <Checkbox parent label="All events" />
        <Checkbox value="created" label="Flow created" />
        <Checkbox value="updated" label="Flow updated" />
        <Checkbox value="deleted" label="Flow deleted" />
      </CheckboxGroup>
    </FieldGroup>
  );
}
