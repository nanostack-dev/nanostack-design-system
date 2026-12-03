import { ArrowsOutSimple, MagnifyingGlassMinus, MagnifyingGlassPlus } from '@phosphor-icons/react';

import { IconButton, Inline, Tooltip } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Inline gap={1} role="toolbar" aria-label="Canvas">
      <Tooltip content="Zoom in" shortcut="+">
        <IconButton icon={<MagnifyingGlassPlus />} label="Zoom in" />
      </Tooltip>
      <Tooltip content="Zoom out" shortcut="−">
        <IconButton icon={<MagnifyingGlassMinus />} label="Zoom out" />
      </Tooltip>
      <Tooltip content="Fit to screen" shortcut="1">
        <IconButton icon={<ArrowsOutSimple />} label="Fit to screen" />
      </Tooltip>
    </Inline>
  );
}
