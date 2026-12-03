import { Breadcrumb, PageHeader } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <PageHeader
      breadcrumb={
        <Breadcrumb items={[{ label: 'Monitors', href: '/monitors' }, { label: 'New monitor' }]} />
      }
      title="Create monitor"
      description="Run a flow on a schedule and get alerted when it fails."
    />
  );
}
