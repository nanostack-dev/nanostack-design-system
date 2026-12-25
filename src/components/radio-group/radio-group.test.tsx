import { createRef } from 'react';
import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { Field, FieldGroup, Radio, RadioGroup } from '@nanostackorg/design-system';

test('arrow keys move and select, and the callback reports the value', async () => {
  const onValueChange = vi.fn();
  const screen = await render(
    <RadioGroup aria-label="Environment" defaultValue="production" onValueChange={onValueChange}>
      <Radio value="production" label="Production" />
      <Radio value="staging" label="Staging" />
      <Radio value="development" label="Development" />
    </RadioGroup>,
  );
  await expect.element(screen.getByRole('radiogroup', { name: 'Environment' })).toBeVisible();
  await userEvent.tab();
  await expect.element(screen.getByRole('radio', { name: 'Production' })).toHaveFocus();
  await userEvent.keyboard('{ArrowDown}');
  expect(onValueChange).toHaveBeenLastCalledWith('staging');
  await expect.element(screen.getByRole('radio', { name: 'Staging' })).toBeChecked();
  await expect.element(screen.getByRole('radio', { name: 'Staging' })).toHaveFocus();
  await userEvent.keyboard('{ArrowUp}{ArrowUp}');
  await expect.element(screen.getByRole('radio', { name: 'Development' })).toBeChecked();
});

test('clicking the label selects the option and the description describes it', async () => {
  const screen = await render(
    <RadioGroup aria-label="Plan">
      <Radio value="team" label="Team" description="Up to 10 members." />
      <Radio value="business" label="Business" description="Unlimited members." />
    </RadioGroup>,
  );
  await screen.getByText('Business', { exact: true }).click();
  const radio = screen.getByRole('radio', { name: 'Business' });
  await expect.element(radio).toBeChecked();
  await expect.element(radio).toHaveAccessibleDescription('Unlimited members.');
});

test('a disabled option is skipped and cannot be selected', async () => {
  const screen = await render(
    <RadioGroup aria-label="Region" defaultValue="eu">
      <Radio value="eu" label="Europe" />
      <Radio value="us" label="North America" disabled />
      <Radio value="ca" label="Canada" />
    </RadioGroup>,
  );
  await expect
    .element(screen.getByRole('radio', { name: 'North America' }))
    .toHaveAttribute('aria-disabled', 'true');
  await userEvent.tab();
  await userEvent.keyboard('{ArrowDown}');
  await expect.element(screen.getByRole('radio', { name: 'Canada' })).toBeChecked();
});

test('a Field names the group and connects its description and error', async () => {
  const screen = await render(
    <Field label="Environment" description="Where the monitor runs." error="Choose an environment">
      <RadioGroup>
        <Radio value="production" label="Production" />
        <Radio value="staging" label="Staging" />
      </RadioGroup>
    </Field>,
  );
  const group = screen.getByRole('radiogroup', { name: 'Environment' });
  await expect.element(group).toBeVisible();
  await expect.element(group).toHaveAccessibleDescription(/Where the monitor runs/);
  await expect.element(screen.getByText('Choose an environment')).toBeVisible();
});

test('a FieldGroup legend names the radios and the card variant selects on click', async () => {
  const onValueChange = vi.fn();
  const screen = await render(
    <FieldGroup legend="Plan">
      <RadioGroup variant="card" orientation="horizontal" onValueChange={onValueChange}>
        <Radio value="team" label="Team" description="Up to 10 members." />
        <Radio value="business" label="Business" description="Unlimited members." />
      </RadioGroup>
    </FieldGroup>,
  );
  await expect.element(screen.getByRole('group', { name: 'Plan' })).toBeVisible();
  await screen.getByText('Unlimited members.').click();
  expect(onValueChange).toHaveBeenCalledWith('business');
});

test('passes ref, id, name, onBlur and aria-describedby to the group', async () => {
  const ref = createRef<HTMLDivElement>();
  const onBlur = vi.fn();
  const screen = await render(
    <>
      <RadioGroup
        ref={ref}
        id="env"
        name="environment"
        aria-label="Environment"
        aria-describedby="hint"
        onBlur={onBlur}
      >
        <Radio value="production" label="Production" />
      </RadioGroup>
      <p id="hint">External hint.</p>
    </>,
  );
  const group = screen.getByRole('radiogroup', { name: 'Environment' });
  await expect.element(group).toHaveAttribute('id', 'env');
  expect(ref.current).toBe(group.element());
  await expect.element(group).toHaveAccessibleDescription('External hint.');
  await userEvent.tab();
  await userEvent.tab();
  expect(onBlur).toHaveBeenCalled();
});

test.each([
  ['its group', { group: true, field: false }],
  ['its Field', { group: false, field: true }],
])('options disabled by %s look disabled', async (_, disabled) => {
  const screen = await render(
    <>
      <Field label="Plan" disabled={disabled.field}>
        <RadioGroup variant="card" disabled={disabled.group}>
          <Radio value="team" label="Team" />
        </RadioGroup>
      </Field>
      <RadioGroup aria-label="Own" variant="card">
        <Radio value="own" label="Own" disabled />
      </RadioGroup>
    </>,
  );
  const look = (name: string) => {
    const style = getComputedStyle(
      screen.getByText(name, { exact: true }).element().closest('label')!,
    );
    return [style.cursor, style.color, style.backgroundColor, style.borderTopColor];
  };
  await expect.poll(() => look('Team')).toEqual(look('Own'));
  expect(look('Team')[0]).toBe('not-allowed');
});
