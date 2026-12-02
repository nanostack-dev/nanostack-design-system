import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@nanostackorg/design-system';

const headers = [
  { name: 'content-type', value: 'application/json; charset=utf-8' },
  {
    name: 'stripe-signature',
    value: 't=1764672000,v1=5257a869e7ecebeda32affa62cdca3fa51cad7e77a0e56ff536d0ce8e108d8bd',
  },
  { name: 'user-agent', value: 'Stripe/1.0 (+https://stripe.com/docs/webhooks)' },
];

export default function Example() {
  return (
    <Table caption="Response headers" layout="fixed">
      <TableHeader>
        <TableRow>
          <TableHead width="md">Header</TableHead>
          <TableHead width="fill">Value</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {headers.map((header) => (
          <TableRow key={header.name}>
            <TableHead scope="row" mono>
              {header.name}
            </TableHead>
            <TableCell mono truncate title={header.value}>
              {header.value}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
