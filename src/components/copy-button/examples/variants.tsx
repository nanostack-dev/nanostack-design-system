import { CopyButton, Inline } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Inline gap={3}>
      <CopyButton value="run_2f9a41" label="Copy run id" variant="ghost" size="sm" />
      <CopyButton value="run_2f9a41" label="Copy run id" variant="ghost" />
      <CopyButton value="run_2f9a41" label="Copy run id" variant="outline" size="sm" />
      <CopyButton value="run_2f9a41" label="Copy run id" variant="outline" />
    </Inline>
  );
}
