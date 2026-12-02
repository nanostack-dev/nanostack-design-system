import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { Field, Textarea } from '@nanostackorg/design-system';

test('is named, described and invalid through its field', async () => {
  const screen = await render(
    <Field label="Request body" description="Sent as JSON." error="Body is not valid JSON">
      <Textarea />
    </Field>,
  );
  const textarea = screen.getByRole('textbox', { name: 'Request body' });
  await expect.element(textarea).toHaveAttribute('aria-invalid', 'true');
  await expect.element(textarea).toHaveAccessibleDescription(/Sent as JSON/);
  await expect.element(screen.getByText('Body is not valid JSON')).toBeVisible();
});

test('reports the value and keeps new lines', async () => {
  const onValueChange = vi.fn();
  const screen = await render(
    <Field label="Description">
      <Textarea onValueChange={onValueChange} />
    </Field>,
  );
  const textarea = screen.getByRole('textbox', { name: 'Description' });
  await userEvent.type(textarea, 'Checks the cart{Enter}Then pays');
  await expect.element(textarea).toHaveValue('Checks the cart\nThen pays');
  expect(onValueChange).toHaveBeenLastCalledWith('Checks the cart\nThen pays', expect.anything());
});

test('is a textarea with the requested rows and cannot be edited when disabled', async () => {
  const screen = await render(
    <Field label="Headers" disabled>
      <Textarea rows={5} mono defaultValue="Accept: application/json" />
    </Field>,
  );
  const textarea = screen.getByRole('textbox', { name: 'Headers' });
  await expect.element(textarea).toBeDisabled();
  await expect.element(textarea).toHaveAttribute('rows', '5');
  expect(textarea.element().tagName).toBe('TEXTAREA');
});
