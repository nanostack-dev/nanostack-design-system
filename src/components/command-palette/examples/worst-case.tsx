import { Button, CommandPalette } from '@nanostackorg/design-system';
import { FlowArrow } from '@phosphor-icons/react';

const flows = Array.from({ length: 40 }, (_, index) => ({
  id: `flow-${index}`,
  label:
    index === 0
      ? 'Checkout webhook retries with exponential backoff and idempotency keys across every payment provider'
      : `Nightly contract check ${index + 1}`,
  hint: index === 0 ? 'payments-production-eu-west-1-primary-cluster' : 'Production',
  icon: <FlowArrow />,
  onSelect: () => console.info(`Open flow ${index + 1}`),
}));

export default function Example() {
  return (
    <CommandPalette
      shortcut={false}
      placeholder="Search flows"
      emptyMessage="No flows match"
      trigger={<Button variant="outline">Search 40 flows</Button>}
      groups={[
        { label: 'Recent flows', items: flows },
        { label: 'Archived', items: [] },
      ]}
    />
  );
}
