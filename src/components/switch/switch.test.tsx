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

test('in a Field it keeps its own name and connects the Field description and error', async () => {
  const screen = await render(
    <Field
      label="Monitoring"
      description="Runs every 5 minutes."
      error="Upgrade to enable monitors"
    >
      <Switch label="Enable monitor" />
    </Field>,
  );
  const control = screen.getByRole('switch', { name: 'Enable monitor' });
  await expect.element(control).toHaveAccessibleDescription(/Runs every 5 minutes/);
  await expect.element(screen.getByText('Upgrade to enable monitors')).toBeVisible();
});
