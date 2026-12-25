import { createRef } from 'react';
import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { Field, Switch } from '@nanostackorg/design-system';

test('toggles with Space and reports the state', async () => {
  const onCheckedChange = vi.fn();
  const screen = await render(<Switch label="Pause monitor" onCheckedChange={onCheckedChange} />);
  await userEvent.tab();
  const control = screen.getByRole('switch', { name: 'Pause monitor' });
  await expect.element(control).toHaveFocus();
  await expect.element(control).not.toBeChecked();
  await userEvent.keyboard(' ');
  expect(onCheckedChange).toHaveBeenLastCalledWith(true);
  await expect.element(control).toBeChecked();
  await userEvent.keyboard(' ');
  expect(onCheckedChange).toHaveBeenLastCalledWith(false);
});

test('clicking the label toggles and the description describes the switch', async () => {
  const screen = await render(
    <Switch
      label="Send alerts"
      description="Alerts the on-call team when a run fails."
      defaultChecked
    />,
  );
  const control = screen.getByRole('switch', { name: 'Send alerts' });
  await expect
    .element(control)
    .toHaveAccessibleDescription('Alerts the on-call team when a run fails.');
  await screen.getByText('Send alerts').click();
  await expect.element(control).not.toBeChecked();
});

test('cannot be toggled when disabled', async () => {
  const onCheckedChange = vi.fn();
  const screen = await render(
    <Switch label="Production only" disabled onCheckedChange={onCheckedChange} />,
  );
  await screen.getByText('Production only').click({ force: true });
  expect(onCheckedChange).not.toHaveBeenCalled();
  await expect
    .element(screen.getByRole('switch', { name: 'Production only' }))
    .toHaveAttribute('aria-disabled', 'true');
});

test('inside a Field without its own label, the Field label names the switch', async () => {
  const screen = await render(
    <Field
      label="Enable monitor"
      description="Runs every 5 minutes."
      error="Upgrade to enable monitors"
    >
      <Switch />
    </Field>,
  );
  const control = screen.getByRole('switch', { name: 'Enable monitor' });
  await expect.element(control).toHaveAccessibleDescription(/Runs every 5 minutes/);
  await expect.element(screen.getByText('Upgrade to enable monitors')).toBeVisible();
  await screen.getByText('Enable monitor', { exact: true }).click();
  await expect.element(control).toBeChecked();
});

test('with its own label, the label is the accessible name, in or out of a Field', async () => {
  const screen = await render(
    <>
      <Switch label="Pause monitor" />
      <Field label="Notifications">
        <Switch label="Send alerts" />
      </Field>
    </>,
  );
  await expect.element(screen.getByRole('switch', { name: 'Pause monitor' })).toBeInTheDocument();
  await expect.element(screen.getByRole('switch', { name: 'Send alerts' })).toBeInTheDocument();
});

test('passes ref, id, name, onBlur and aria-describedby to the switch', async () => {
  const ref = createRef<HTMLSpanElement>();
  const onBlur = vi.fn();
  const screen = await render(
    <>
      <Switch
        ref={ref}
        id="pause"
        name="pause"
        label="Pause monitor"
        onBlur={onBlur}
        aria-describedby="hint"
      />
      <p id="hint">External hint.</p>
    </>,
  );
  const control = screen.getByRole('switch', { name: 'Pause monitor' });
  expect(document.getElementById('pause')?.tagName).toBe('INPUT');
  expect(ref.current).toBe(control.element());
  await expect.element(control).toHaveAccessibleDescription('External hint.');
  await userEvent.tab();
  await userEvent.tab();
  expect(onBlur).toHaveBeenCalled();
});

test('a switch disabled by its Field shows that it cannot be clicked', async () => {
  const screen = await render(
    <Field label="Enable monitor" disabled>
      <Switch />
    </Field>,
  );
  const control = screen.getByRole('switch', { name: 'Enable monitor' });
  await expect.element(control).toHaveAttribute('aria-disabled', 'true');
  expect(getComputedStyle(control.element()).cursor).toBe('not-allowed');
});
