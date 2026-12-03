import { cdp, userEvent } from 'vitest/browser';
import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';

import {
  Combobox,
  DesignSystemProvider,
  Field,
  Input,
  Stack,
  Textarea,
} from '@nanostackorg/design-system';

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

test('on a touch screen text is at least 16 px, so iOS does not zoom on focus', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <Stack gap={3}>
        <Field label="Flow name">
          <Input />
        </Field>
        <Field label="Webhook URL">
          <Input size="sm" leading="https://" />
        </Field>
        <Field label="Notes">
          <Textarea />
        </Field>
        <Field label="Environment">
          <Combobox items={[{ value: 'production', label: 'Production' }]} />
        </Field>
      </Stack>
    </DesignSystemProvider>,
  );
  const fields = [
    screen.getByRole('textbox', { name: 'Flow name' }),
    screen.getByRole('textbox', { name: 'Webhook URL' }),
    screen.getByText('https://'),
    screen.getByRole('textbox', { name: 'Notes' }),
    screen.getByRole('combobox', { name: 'Environment' }),
  ].map((locator) => locator.element() as HTMLElement);
  const box = fields[0]!.closest('.ns-control')!;
  const height = box.getBoundingClientRect().height;
  expect(parseFloat(getComputedStyle(fields[0]!).fontSize)).toBe(14);
  const session = cdp();
  try {
    // Touch emulation makes (pointer: coarse) match, as on a phone.
    await session.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    for (const field of fields) {
      await expect.poll(() => parseFloat(getComputedStyle(field).fontSize)).toBe(16);
    }
    expect(box.getBoundingClientRect().height).toBe(height);
  } finally {
    await session.send('Emulation.setTouchEmulationEnabled', { enabled: false });
  }
});
