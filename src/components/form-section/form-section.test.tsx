import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { Button, Field, FormActions, FormSection, Input } from '@nanostackorg/design-system';

test('names the section by its title and shows the explanation and the fields', async () => {
  const screen = await render(
    <FormSection title="Schedule" description="How often the monitor runs the flow.">
      <Field label="Interval">
        <Input defaultValue="5 minutes" />
      </Field>
    </FormSection>,
  );
  await expect.element(screen.getByRole('group', { name: 'Schedule' })).toBeInTheDocument();
  await expect
    .element(screen.getByRole('heading', { level: 2, name: 'Schedule' }))
    .toBeInTheDocument();
  await expect
    .element(screen.getByText('How often the monitor runs the flow.'))
    .toBeInTheDocument();
  await expect.element(screen.getByLabelText('Interval')).toHaveValue('5 minutes');
});

test('the footer saves the section on its own', async () => {
  let saved = 0;
  const screen = await render(
    <FormSection
      title="Notifications"
      footer={
        <Button variant="solid" tone="accent" onClick={() => (saved += 1)}>
          Save notifications
        </Button>
      }
    >
      <Field label="Channel">
        <Input />
      </Field>
    </FormSection>,
  );
  await screen.getByRole('button', { name: 'Save notifications' }).click();
  expect(saved).toBe(1);
});

test('the two columns collapse to one in a narrow container', async () => {
  const screen = await render(
    <div style={{ width: 500 }}>
      <FormSection title="General" description="The name and the environment.">
        <Field label="Name">
          <Input />
        </Field>
      </FormSection>
    </div>,
  );
  const layout = screen.container.querySelector('.ns-form-section-layout')!;
  expect(getComputedStyle(layout).gridTemplateColumns.split(' ')).toHaveLength(1);
});

test('FormActions is a labelled group; Cancel comes before the primary button in Tab order', async () => {
  const screen = await render(
    <FormActions>
      <Button>Cancel</Button>
      <Button variant="solid" tone="accent">
        Create monitor
      </Button>
    </FormActions>,
  );
  await expect.element(screen.getByRole('group', { name: 'Form actions' })).toBeInTheDocument();
  await userEvent.tab();
  await expect.element(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus();
  await userEvent.tab();
  await expect.element(screen.getByRole('button', { name: 'Create monitor' })).toHaveFocus();
  expect(getComputedStyle(screen.container.querySelector('.ns-form-actions')!).position).toBe(
    'sticky',
  );
});
