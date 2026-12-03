import { createRef, useState } from 'react';
import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { Checkbox, CheckboxGroup, Field, FieldGroup } from '@nanostackorg/design-system';

test('toggles with Space and reports the state', async () => {
  const onCheckedChange = vi.fn();
  const screen = await render(
    <Checkbox label="Email me when a run fails" onCheckedChange={onCheckedChange} />,
  );
  await userEvent.tab();
  await expect
    .element(screen.getByRole('checkbox', { name: 'Email me when a run fails' }))
    .toHaveFocus();
  await userEvent.keyboard(' ');
  expect(onCheckedChange).toHaveBeenLastCalledWith(true);
  await expect.element(screen.getByRole('checkbox')).toBeChecked();
  await userEvent.keyboard(' ');
  expect(onCheckedChange).toHaveBeenLastCalledWith(false);
});

test('the label toggles it and the description is its accessible description', async () => {
  const screen = await render(
    <Checkbox
      label="Retry failed steps"
      description="Retries up to 3 times with backoff."
      defaultChecked
    />,
  );
  const box = screen.getByRole('checkbox', { name: 'Retry failed steps' });
  await expect.element(box).toBeChecked();
  await expect.element(box).toHaveAccessibleDescription('Retries up to 3 times with backoff.');
  await screen.getByText('Retry failed steps').click();
  await expect.element(box).not.toBeChecked();
});

test('shows a mixed state and cannot be changed when disabled', async () => {
  const screen = await render(
    <>
      <Checkbox label="Select all flows" indeterminate />
      <Checkbox label="Archived flows" disabled />
    </>,
  );
  await expect
    .element(screen.getByRole('checkbox', { name: 'Select all flows' }))
    .toHaveAttribute('aria-checked', 'mixed');
  await expect.element(screen.getByRole('checkbox', { name: 'Archived flows' })).toBeDisabled();
});

test('a group collects the values of the checked boxes inside a FieldGroup', async () => {
  const onValueChange = vi.fn();
  const screen = await render(
    <FieldGroup legend="Notify on" description="Sent to the workspace owners.">
      <CheckboxGroup defaultValue={['failed']} onValueChange={onValueChange}>
        <Checkbox value="failed" label="Failed runs" />
        <Checkbox
          value="recovered"
          label="Recovered monitors"
          description="When a monitor passes again."
        />
      </CheckboxGroup>
    </FieldGroup>,
  );
  await expect.element(screen.getByRole('group', { name: 'Notify on' })).toBeVisible();
  await expect.element(screen.getByRole('checkbox', { name: 'Failed runs' })).toBeChecked();
  await userEvent.click(screen.getByRole('checkbox', { name: 'Recovered monitors' }));
  expect(onValueChange).toHaveBeenLastCalledWith(['failed', 'recovered']);
});

test('a parent checkbox checks every box in the group', async () => {
  const screen = await render(
    <CheckboxGroup
      aria-label="Events"
      allValues={['created', 'deleted']}
      defaultValue={['created']}
    >
      <Checkbox parent label="All events" />
      <Checkbox value="created" label="Flow created" />
      <Checkbox value="deleted" label="Flow deleted" />
    </CheckboxGroup>,
  );
  await expect
    .element(screen.getByRole('checkbox', { name: 'All events' }))
    .toHaveAttribute('aria-checked', 'mixed');
  await userEvent.click(screen.getByRole('checkbox', { name: 'All events' }));
  await expect.element(screen.getByRole('checkbox', { name: 'Flow deleted' })).toBeChecked();
});

test('inside a Field without its own label, the Field label names the checkbox', async () => {
  function Terms() {
    const [accepted, setAccepted] = useState(false);
    return (
      <Field
        label="I accept the data processing terms"
        description="Required to create the workspace."
        error="Accept the terms to continue"
      >
        <Checkbox checked={accepted} onCheckedChange={setAccepted} />
      </Field>
    );
  }
  const screen = await render(<Terms />);
  const box = screen.getByRole('checkbox', { name: 'I accept the data processing terms' });
  await expect.element(box).toHaveAccessibleDescription(/Required to create the workspace/);
  await expect.element(screen.getByText('Accept the terms to continue')).toBeVisible();
  await screen.getByText('I accept the data processing terms').click();
  await expect.element(box).toBeChecked();
});

test('with its own label and no Field, the label is the accessible name', async () => {
  const screen = await render(<Checkbox label="Email me when a run fails" />);
  await expect
    .element(screen.getByRole('checkbox', { name: 'Email me when a run fails' }))
    .toBeInTheDocument();
});

test('with its own label inside a Field, its own label wins over the Field label', async () => {
  const screen = await render(
    <Field label="Notifications">
      <Checkbox label="Email me when a run fails" />
    </Field>,
  );
  await expect
    .element(screen.getByRole('checkbox', { name: 'Email me when a run fails' }))
    .toBeInTheDocument();
});

test('passes ref, id, name, onBlur and aria-describedby to the checkbox', async () => {
  const ref = createRef<HTMLSpanElement>();
  const onBlur = vi.fn();
  const screen = await render(
    <>
      <Checkbox
        ref={ref}
        id="terms"
        name="terms"
        label="Accept terms"
        onBlur={onBlur}
        aria-describedby="hint"
        description="Own description."
      />
      <p id="hint">External hint.</p>
    </>,
  );
  const box = screen.getByRole('checkbox', { name: 'Accept terms' });
  expect(document.getElementById('terms')?.tagName).toBe('INPUT');
  expect(ref.current).toBe(box.element());
  await expect.element(box).toHaveAccessibleDescription('Own description. External hint.');
  await userEvent.tab();
  await userEvent.tab();
  expect(onBlur).toHaveBeenCalled();
});

test('a hidden label still names the checkbox', async () => {
  const screen = await render(<Checkbox label="Select run_8f3a1c" labelHidden />);
  await expect
    .element(screen.getByRole('checkbox', { name: 'Select run_8f3a1c' }))
    .toBeInTheDocument();
  await expect.element(screen.getByText('Select run_8f3a1c')).toHaveClass('ns-visually-hidden');
});

test('a read-only checkbox stays in the Tab order but cannot be changed', async () => {
  const onCheckedChange = vi.fn();
  const screen = await render(
    <>
      <input aria-label="Role name" defaultValue="Owner" />
      <Checkbox
        label="Manage members"
        description="Owners always manage members."
        readOnly
        defaultChecked
        onCheckedChange={onCheckedChange}
      />
    </>,
  );
  const box = screen.getByRole('checkbox', { name: 'Manage members' });
  (screen.getByRole('textbox', { name: 'Role name' }).element() as HTMLElement).focus();
  await userEvent.tab();
  await expect.element(box).toHaveFocus();
  await expect.element(box).toHaveAttribute('aria-readonly', 'true');
  await expect.element(box).not.toBeDisabled();
  await userEvent.keyboard(' ');
  await screen.getByText('Manage members', { exact: true }).click();
  await expect.element(box).toBeChecked();
  expect(onCheckedChange).not.toHaveBeenCalled();
  const label = screen.getByText('Manage members', { exact: true }).element().closest('label')!;
  expect(getComputedStyle(label).cursor).toBe('default');
});
