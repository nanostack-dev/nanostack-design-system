import { Field, Select } from '@nanostackorg/design-system';
import { Eye, PencilSimple, ShieldCheck } from '@phosphor-icons/react';

export default function Example() {
  return (
    <Field label="Role">
      <Select
        defaultValue="editor"
        items={[
          {
            value: 'admin',
            label: 'Admin',
            icon: <ShieldCheck />,
            description: 'Manages members, API keys and billing',
          },
          {
            value: 'editor',
            label: 'Editor',
            icon: <PencilSimple />,
            description: 'Creates and runs flows and monitors',
          },
          {
            value: 'viewer',
            label: 'Viewer',
            icon: <Eye />,
            description: 'Reads flows and run results',
          },
        ]}
      />
    </Field>
  );
}
