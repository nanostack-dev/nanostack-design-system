import { ArrowSquareOut, CaretDown, FolderSimple, Play } from '@phosphor-icons/react';

import {
  Button,
  Menu,
  MenuGroup,
  MenuItem,
  MenuLinkItem,
  MenuSeparator,
  MenuSubmenu,
} from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Menu trigger={<Button trailing={<CaretDown />}>Run</Button>}>
      <MenuGroup label="Environment">
        <MenuItem icon={<Play />}>Run on staging</MenuItem>
        <MenuItem icon={<Play />}>Run on production</MenuItem>
      </MenuGroup>
      <MenuSeparator />
      <MenuSubmenu label="Move to" icon={<FolderSimple />}>
        <MenuItem>Payments</MenuItem>
        <MenuItem>Identity</MenuItem>
        <MenuItem>Notifications</MenuItem>
      </MenuSubmenu>
      <MenuLinkItem href="#runs" icon={<ArrowSquareOut />}>
        Open last run
      </MenuLinkItem>
    </Menu>
  );
}
