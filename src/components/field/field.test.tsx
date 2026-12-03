import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import { Field, Input } from '@nanostackorg/design-system';

test('connects label, description and error to the control', async () => {
  const screen = await render(
    <Field label="Webhook URL" description="Must be public." error="Enter a URL">
      <Input />
    </Field>,
  );
  const input = screen.getByRole('textbox', { name: 'Webhook URL' });
  await expect.element(input).toHaveAttribute('aria-invalid', 'true');
  await expect.element(input).toHaveAccessibleDescription(/Must be public/);
  await expect.element(screen.getByText('Enter a URL')).toBeVisible();
});

test('marks optional fields in the label', async () => {
  const screen = await render(
    <Field label="Description" optional>
      <Input />
    </Field>,
  );
  await expect
    .element(screen.getByRole('textbox', { name: 'Description (optional)' }))
    .toBeInTheDocument();
});
