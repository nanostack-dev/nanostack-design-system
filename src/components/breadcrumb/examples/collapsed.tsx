import { Breadcrumb } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Breadcrumb
      items={[
        { label: 'Production', href: '/' },
        { label: 'Flows', href: '/flows' },
        { label: 'Payments', href: '/flows/payments' },
        { label: 'Checkout', href: '/flows/checkout' },
        { label: 'Runs', href: '/flows/checkout/runs' },
        { label: 'Run 2f9a41' },
      ]}
    />
  );
}
