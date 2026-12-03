import { SlidersHorizontal } from '@phosphor-icons/react';

import {
  Button,
  Menu,
  MenuCheckboxItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
} from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Menu trigger={<Button leading={<SlidersHorizontal />}>View</Button>}>
      <MenuRadioGroup label="Sort by" defaultValue="newest">
        <MenuRadioItem value="newest">Newest first</MenuRadioItem>
        <MenuRadioItem value="slowest">Slowest first</MenuRadioItem>
        <MenuRadioItem value="failed">Failed first</MenuRadioItem>
      </MenuRadioGroup>
      <MenuSeparator />
      <MenuCheckboxItem defaultChecked>Show skipped steps</MenuCheckboxItem>
      <MenuCheckboxItem>Show request headers</MenuCheckboxItem>
    </Menu>
  );
}
