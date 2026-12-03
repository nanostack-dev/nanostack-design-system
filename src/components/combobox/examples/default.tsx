import { Combobox, Field } from '@nanostackorg/design-system';

const workspaces = [
  'Payments',
  'Growth',
  'Platform',
  'Billing',
  'Onboarding',
  'Search',
  'Mobile',
  'Data pipeline',
].map((name) => ({
  value: name.toLowerCase().replace(/\s+/g, '-'),
  label: name,
}));

export default function Example() {
  return (
    <Field label="Workspace" description="Flows run in this workspace.">
      <Combobox
        items={workspaces}
        placeholder="Search workspaces"
        emptyText="No workspaces match"
      />
    </Field>
  );
}
