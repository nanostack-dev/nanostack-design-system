import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@nanostackorg/design-system';

const steps = [
  { name: 'Create payment intent', duration: 412 },
  { name: 'Confirm payment', duration: 688 },
  { name: 'Wait for webhook', duration: 2914 },
  { name: 'Assert status', duration: 3 },
];

export default function Example() {
  return (
    <Table caption="Step durations" captionVisible>
      <TableHeader>
        <TableRow>
          <TableHead>Step</TableHead>
          <TableHead numeric>Duration (ms)</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {steps.map((step) => (
          <TableRow key={step.name} selected={step.name === 'Wait for webhook'}>
            <TableCell>{step.name}</TableCell>
            <TableCell numeric>{step.duration.toLocaleString('en-US')}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell numeric>4,017</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
