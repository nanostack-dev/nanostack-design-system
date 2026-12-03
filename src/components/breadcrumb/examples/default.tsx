import { Breadcrumb } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Breadcrumb
      items={[
        { label: 'Flows', href: '/flows' },
        { label: 'Checkout', href: '/flows/checkout' },
        { label: 'Run 2f9a41' },
      ]}
    />
  );
}
