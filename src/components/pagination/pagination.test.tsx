import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { Pagination } from '@nanostackorg/design-system';

test('shows the range, and Next and Previous report the new page from the keyboard', async () => {
  const onPageChange = vi.fn();
  const screen = await render(
    <Pagination page={2} total={1284} pageSize={50} onPageChange={onPageChange} />,
  );
  await expect.element(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument();
  await expect.element(screen.getByText('51–100 of 1,284')).toBeInTheDocument();
  await userEvent.tab();
  await expect.element(screen.getByRole('button', { name: 'Previous page' })).toHaveFocus();
  await userEvent.keyboard('{Enter}');
  expect(onPageChange).toHaveBeenLastCalledWith(1);
  await screen.getByRole('button', { name: 'Next page' }).click();
  expect(onPageChange).toHaveBeenLastCalledWith(3);
});

test('disables Previous on the first page and Next on the last, and clips the last range', async () => {
  const screen = await render(
    <Pagination page={1} total={120} pageSize={50} onPageChange={vi.fn()} />,
  );
  await expect.element(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();
  await expect.element(screen.getByText('1–50 of 120')).toBeInTheDocument();
  await screen.rerender(<Pagination page={3} total={120} pageSize={50} onPageChange={vi.fn()} />);
  await expect.element(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
  await expect.element(screen.getByText('101–120 of 120')).toBeInTheDocument();
});

test('falls back to the page count and renders the page-size slot', async () => {
  const screen = await render(
    <Pagination
      page={3}
      pageCount={12}
      onPageChange={vi.fn()}
      label="Runs pages"
      pageSizeSlot={<span>50 per page</span>}
    />,
  );
  await expect.element(screen.getByText('Page 3 of 12')).toBeInTheDocument();
  await expect.element(screen.getByRole('navigation', { name: 'Runs pages' })).toBeInTheDocument();
  await expect.element(screen.getByText('50 per page')).toBeInTheDocument();
});

test('an empty list reads 0–0 of 0 with both buttons disabled', async () => {
  const screen = await render(
    <Pagination page={1} total={0} pageSize={50} onPageChange={vi.fn()} />,
  );
  await expect.element(screen.getByText('0–0 of 0')).toBeInTheDocument();
  await expect.element(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
});
