import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import {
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
