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

test('is named by its caption and exposes headers and selection', async () => {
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
    .toHaveAttribute('aria-selected', 'true');
});
