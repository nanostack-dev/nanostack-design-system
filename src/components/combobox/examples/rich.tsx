import { Combobox, Field } from '@nanostackorg/design-system';
import { User } from '@phosphor-icons/react';

const members = [
  { value: 'amira', label: 'Amira Haddad', description: 'amira@acme.dev, Admin', icon: <User /> },
  { value: 'jonas', label: 'Jonas Becker', description: 'jonas@acme.dev, Editor', icon: <User /> },
  { value: 'priya', label: 'Priya Nair', description: 'priya@acme.dev, Editor', icon: <User /> },
  { value: 'leo', label: 'Léo Martin', description: 'leo@acme.dev, Viewer', icon: <User /> },
];

export default function Example() {
  return (
    <Field label="Assign to">
      <Combobox
        items={members}
        defaultValue="priya"
        placeholder="Search members"
        emptyText="No members match"
      />
    </Field>
  );
}
