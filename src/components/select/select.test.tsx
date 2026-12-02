import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { DesignSystemProvider, Field, Select } from '@nanostackorg/design-system';

const environments = [
  { value: 'production', label: 'Production', description: 'Live traffic' },
  { value: 'staging', label: 'Staging' },
  { value: 'dev', label: 'Development', disabled: true },
];

test('is named and described by its field and shows the placeholder', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <Field label="Environment" description="Where the monitor runs.">
        <Select items={environments} placeholder="Choose an environment" />
      </Field>
    </DesignSystemProvider>,
  );
  const trigger = screen.getByRole('combobox', { name: 'Environment' });
  await expect.element(trigger).toHaveTextContent('Choose an environment');
  await expect.element(trigger).toHaveAccessibleDescription(/Where the monitor runs/);
});

test('opens from the keyboard, moves with the arrows and selects', async () => {
  const onValueChange = vi.fn();
  const screen = await render(
    <DesignSystemProvider>
      <Field label="Environment">
        <Select items={environments} onValueChange={onValueChange} />
      </Field>
    </DesignSystemProvider>,
  );
  await userEvent.tab();
  await userEvent.keyboard('{ArrowDown}');
  await expect.element(screen.getByRole('listbox')).toBeVisible();
  await userEvent.keyboard('{ArrowDown}{Enter}');
  expect(onValueChange).toHaveBeenCalledWith('staging');
  await expect
    .element(screen.getByRole('combobox', { name: 'Environment' }))
    .toHaveTextContent('Staging');
  await expect.element(screen.getByRole('listbox')).not.toBeInTheDocument();
});

test('a disabled option cannot be chosen', async () => {
  const onValueChange = vi.fn();
  const screen = await render(
    <DesignSystemProvider>
      <Select aria-label="Environment" items={environments} onValueChange={onValueChange} />
    </DesignSystemProvider>,
  );
  await screen.getByRole('combobox', { name: 'Environment' }).click();
  await expect
    .element(screen.getByRole('option', { name: 'Development' }))
    .toHaveAttribute('aria-disabled', 'true');
  await userEvent.click(screen.getByRole('option', { name: 'Development' }), { force: true });
  expect(onValueChange).not.toHaveBeenCalled();
});

test('groups label their options and the control is invalid with a field error', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <Field label="Region" error="Choose a region">
        <Select
          groups={[
            { label: 'Europe', items: [{ value: 'fra', label: 'Frankfurt' }] },
            { label: 'North America', items: [{ value: 'iad', label: 'Virginia' }] },
          ]}
          defaultValue="iad"
        />
      </Field>
    </DesignSystemProvider>,
  );
  const trigger = screen.getByRole('combobox', { name: 'Region' });
  await expect.element(trigger).toHaveTextContent('Virginia');
  await expect.element(trigger).toHaveAttribute('aria-invalid', 'true');
  await trigger.click();
  await expect.element(screen.getByRole('group', { name: 'Europe' })).toBeVisible();
});

test('cannot open when disabled', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <Field label="Environment" disabled>
        <Select items={environments} />
      </Field>
    </DesignSystemProvider>,
  );
  await expect.element(screen.getByRole('combobox', { name: 'Environment' })).toBeDisabled();
});
