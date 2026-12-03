import { Copy } from '@phosphor-icons/react';

import { IconButton, Tooltip } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Tooltip content="Copy run ID" shortcut="⌘C">
      <IconButton icon={<Copy />} label="Copy run ID" variant="outline" />
    </Tooltip>
  );
}
