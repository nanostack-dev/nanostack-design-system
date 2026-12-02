import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Table caption="Environment variables">
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Value</TableHead>
          <TableHead numeric>Used by</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell mono>
            STRIPE_WEBHOOK_SIGNING_SECRET_FOR_EVERY_CONNECTED_ACCOUNT_IN_PRODUCTION
          </TableCell>
          <TableCell mono>
            whsec_7c2f9a1d3e5b8c0a4f6d2e9b1c3a5d7f9b2e4c6a8d0f1e3c5b7a9d2f4e6c8b0a
          </TableCell>
          <TableCell numeric>12,847</TableCell>
        </TableRow>
        <TableRow>
          <TableCell mono>EMPTY_VALUE</TableCell>
          <TableCell>—</TableCell>
          <TableCell numeric>0</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
