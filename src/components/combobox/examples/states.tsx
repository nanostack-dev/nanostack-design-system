import { Combobox, Field, Stack } from '@nanostackorg/design-system';

const workspaces = [
  { value: 'payments', label: 'Payments' },
  { value: 'growth', label: 'Growth' },
  { value: 'archive', label: 'Archive', disabled: true },
];

export default function Example() {
  return (
    <Stack gap={5}>
      <Field label="Workspace" error="Choose a workspace to continue">
        <Combobox items={workspaces} placeholder="Search workspaces" />
      </Field>
      <Field label="Owner workspace" description="Set when the monitor was created." disabled>
        <Combobox items={workspaces} defaultValue="payments" />
      </Field>
    </Stack>
  );
}
