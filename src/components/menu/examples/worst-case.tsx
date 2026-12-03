import { CaretDown } from '@phosphor-icons/react';

import { Button, Menu, MenuItem } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Menu trigger={<Button trailing={<CaretDown />}>Move to workspace</Button>}>
      <MenuItem>Payments reconciliation for every connected account in the European Union</MenuItem>
      <MenuItem hint="12 flows">identity-and-access-management-production</MenuItem>
      <MenuItem disabled>Archived (read only)</MenuItem>
    </Menu>
  );
}
