import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import {
  Card,
  DesignSystemProvider,
  Sheet,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@nanostackorg/design-system';

test('is named by its caption and exposes headers; a highlighted row is not aria-selected', async () => {
  const screen = await render(
    <Table caption="Response headers">
      <TableHeader>
        <TableRow>
          <TableHead>Header</TableHead>
          <TableHead numeric>Bytes</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow selected>
          <TableHead scope="row">content-type</TableHead>
          <TableCell numeric>31</TableCell>
        </TableRow>
      </TableBody>
    </Table>,
  );
  await expect.element(screen.getByRole('table', { name: 'Response headers' })).toBeInTheDocument();
  await expect.element(screen.getByRole('columnheader', { name: 'Bytes' })).toBeInTheDocument();
  await expect.element(screen.getByRole('rowheader', { name: 'content-type' })).toBeInTheDocument();
  await expect
    .element(screen.getByRole('row', { name: /content-type/ }))
    .toHaveAttribute('data-selected');
  await expect
    .element(screen.getByRole('row', { name: /content-type/ }))
    .not.toHaveAttribute('aria-selected');
});

test('keeps identifiers on one line and wraps prose at word boundaries', async () => {
  const screen = await render(
    <Table caption="Values">
      <TableBody>
        <TableRow>
          <TableCell mono>STRIPE_WEBHOOK_SIGNING_SECRET</TableCell>
          <TableCell numeric>12,847</TableCell>
          <TableCell>Some ordinary text</TableCell>
        </TableRow>
      </TableBody>
    </Table>,
  );
  const style = (name: string) =>
    getComputedStyle(screen.getByRole('cell', { name }).element() as HTMLElement);
  expect(style('STRIPE_WEBHOOK_SIGNING_SECRET').whiteSpace).toBe('nowrap');
  expect(style('12,847').whiteSpace).toBe('nowrap');
  expect(style('Some ordinary text').overflowWrap).toBe('break-word');
});

test('a row header cell is a th with scope row', async () => {
  const screen = await render(
    <Table caption="Values">
      <TableBody>
        <TableRow>
          <TableCell rowHeader>name</TableCell>
          <TableCell>value</TableCell>
        </TableRow>
      </TableBody>
    </Table>,
  );
  await expect.element(screen.getByRole('rowheader', { name: 'name' })).toBeInTheDocument();
});

const runsTable = (
  <Table caption="Recent runs">
    <TableBody>
      <TableRow>
        <TableCell>run_2f9a41</TableCell>
        <TableCell numeric>6.4 s</TableCell>
      </TableRow>
    </TableBody>
  </Table>
);

test('a table filling a padding="none" card draws no second frame', async () => {
  const screen = await render(
    <Stack gap={4}>
      <Card title="Runs" padding="none">
        {runsTable}
      </Card>
      <Card padding="none" footer="Updated today">
        {runsTable}
      </Card>
      <Card title="Runs" padding="md">
        {runsTable}
      </Card>
    </Stack>,
  );
  const [titled, untitled, inset] = [...screen.container.querySelectorAll('.ns-table-scroll')].map(
    (frame) => getComputedStyle(frame),
  );
  expect(titled!.borderTopWidth).toBe('0px');
  expect(titled!.borderInlineStartWidth).toBe('0px');
  expect(titled!.boxShadow).toBe('none');
  // Corners the card's edge exposes keep the card's curve, so cell fills stay inside it.
  expect(titled!.borderStartStartRadius).toBe('0px');
  expect(parseFloat(titled!.borderEndStartRadius)).toBeGreaterThan(0);
  expect(parseFloat(untitled!.borderStartStartRadius)).toBeGreaterThan(0);
  expect(untitled!.borderEndStartRadius).toBe('0px');
  // Inside a padded card the table keeps its own frame.
  expect(inset!.borderTopWidth).toBe('1px');
});

test('a table filling a padding="none" sheet draws no second frame', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <Sheet title="Runs" padding="none" defaultOpen>
        {runsTable}
      </Sheet>
    </DesignSystemProvider>,
  );
  const dialog = screen.getByRole('dialog', { name: 'Runs' });
  await expect.element(dialog).toBeVisible();
  const frame = dialog.element().querySelector('.ns-table-scroll')!;
  expect(getComputedStyle(frame).borderInlineEndWidth).toBe('0px');
});

test('a sticky-header table that scrolls down is a named region the keyboard reaches', async () => {
  const screen = await render(
    <div style={{ height: 120 }}>
      <Table caption="Recent runs" stickyHeader>
        <TableBody>
          {Array.from({ length: 20 }, (_, index) => (
            <TableRow key={index}>
              <TableCell>{`Run ${index + 1}`}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>,
  );
  const region = screen.getByRole('region', { name: 'Recent runs' });
  await expect.element(region).toHaveAttribute('tabindex', '0');
  expect(region.element().scrollWidth).toBe(region.element().clientWidth);
});

test('a table that fits is not a region', async () => {
  const screen = await render(runsTable);
  await expect.element(screen.getByRole('table', { name: 'Recent runs' })).toBeVisible();
  await expect.element(screen.getByRole('region')).not.toBeInTheDocument();
});
