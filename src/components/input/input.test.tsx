import { userEvent } from 'vitest/browser';
import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';

import { Field, Input } from '@nanostackorg/design-system';

test('types and reports the value', async () => {
  const onValueChange = vi.fn();
  const screen = await render(
    <Field label="Flow name">
      <Input onValueChange={onValueChange} />
    </Field>,
  );
  const input = screen.getByRole('textbox', { name: 'Flow name' });
  await userEvent.type(input, 'Checkout');
  await expect.element(input).toHaveValue('Checkout');
  expect(onValueChange).toHaveBeenLastCalledWith('Checkout', expect.anything());
});

test('cannot be edited when disabled', async () => {
  const screen = await render(
    <Field label="Workspace" disabled>
      <Input defaultValue="Payments" />
    </Field>,
  );
  await expect.element(screen.getByRole('textbox', { name: 'Workspace' })).toBeDisabled();
});

test('mono sets the value in the monospace family', async () => {
  const screen = await render(
    <Field label="Slug">
      <Input mono defaultValue="checkout-webhook" />
    </Field>,
  );
  const input = screen.getByRole('textbox', { name: 'Slug' }).element();
  expect(getComputedStyle(input).fontFamily).toMatch(/Geist Mono/);
});
