import { Copy, DotsThree, DownloadSimple, PencilSimple, Trash } from '@phosphor-icons/react';

import { IconButton, Menu, MenuItem, MenuSeparator } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Menu
      trigger={
        <IconButton icon={<DotsThree weight="bold" />} label="Flow actions" variant="outline" />
      }
      align="end"
    >
      <MenuItem icon={<PencilSimple />} hint="R">
        Rename
      </MenuItem>
      <MenuItem icon={<Copy />} hint="⌘D">
        Duplicate
      </MenuItem>
      <MenuItem icon={<DownloadSimple />}>Export as JSON</MenuItem>
      <MenuSeparator />
      <MenuItem icon={<Trash />} tone="critical">
        Delete flow
      </MenuItem>
    </Menu>
  );
}
