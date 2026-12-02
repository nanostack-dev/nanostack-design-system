import { useState } from 'react';
import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { Combobox, DesignSystemProvider, Field } from '@nanostackorg/design-system';

const workspaces = [
  { value: 'payments', label: 'Payments', description: 'payments-prod' },
  { value: 'growth', label: 'Growth' },
  { value: 'platform', label: 'Platform' },
  { value: 'archive', label: 'Archive', disabled: true },
];

test('is named and described by its field', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <Field
        label="Workspace"
        description="Flows run in this workspace."
        error="Choose a workspace"
      >
        <Combobox items={workspaces} placeholder="Search workspaces" />
      </Field>
    </DesignSystemProvider>,
  );
  const input = screen.getByRole('combobox', { name: 'Workspace' });
  await expect.element(input).toHaveAccessibleDescription(/Flows run in this workspace/);
  await expect.element(input).toHaveAttribute('aria-invalid', 'true');
  await expect.element(input).toHaveAttribute('placeholder', 'Search workspaces');
});

test('typing filters the list and Enter selects the highlighted option', async () => {
  const onValueChange = vi.fn();
  const screen = await render(
    <DesignSystemProvider>
      <Field label="Workspace">
        <Combobox items={workspaces} onValueChange={onValueChange} />
      </Field>
    </DesignSystemProvider>,
  );
  const input = screen.getByRole('combobox', { name: 'Workspace' });
  await userEvent.click(input);
  await userEvent.keyboard('pla');
  await expect.element(screen.getByRole('option', { name: /Payments/ })).not.toBeInTheDocument();
  await expect.element(screen.getByRole('option', { name: 'Platform' })).toBeVisible();
  await userEvent.keyboard('{ArrowDown}{Enter}');
  expect(onValueChange).toHaveBeenCalledWith('platform');
  await expect.element(input).toHaveValue('Platform');
});

test('shows the empty message when nothing matches', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <Field label="Workspace">
        <Combobox items={workspaces} emptyText="No workspaces match" />
      </Field>
    </DesignSystemProvider>,
  );
  await userEvent.click(screen.getByRole('combobox', { name: 'Workspace' }));
  await userEvent.keyboard('zzz');
  await expect.element(screen.getByText('No workspaces match')).toBeVisible();
});

test('reports the typed text and lets the caller own the filtering', async () => {
  const onInputValueChange = vi.fn();
  function Search() {
    const [query, setQuery] = useState('');
    const results = workspaces.filter((workspace) =>
      workspace.label.toLowerCase().startsWith(query.toLowerCase()),
    );
    return (
      <Field label="Workspace">
        <Combobox
          items={results}
          clientFilter={false}
          onInputValueChange={(text) => {
            onInputValueChange(text);
            setQuery(text);
          }}
        />
      </Field>
    );
  }
  const screen = await render(
    <DesignSystemProvider>
      <Search />
    </DesignSystemProvider>,
  );
  await userEvent.click(screen.getByRole('combobox', { name: 'Workspace' }));
  await userEvent.keyboard('gr');
  expect(onInputValueChange).toHaveBeenLastCalledWith('gr');
  await expect.element(screen.getByRole('option', { name: 'Growth' })).toBeVisible();
  await expect.element(screen.getByRole('option', { name: /Platform/ })).not.toBeInTheDocument();
});

test('shows the selected option and cannot be edited when disabled', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <Field label="Workspace" disabled>
        <Combobox items={workspaces} defaultValue="growth" />
      </Field>
    </DesignSystemProvider>,
  );
  const input = screen.getByRole('combobox', { name: 'Workspace' });
  await expect.element(input).toHaveValue('Growth');
  await expect.element(input).toBeDisabled();
});

test('shows the label of a selected option that is not in the current results', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <Field label="Workspace">
        <Combobox
          items={[{ value: 'platform', label: 'Platform' }]}
          selectedOption={{ value: 'growth', label: 'Growth' }}
          defaultValue="growth"
          clientFilter={false}
        />
      </Field>
    </DesignSystemProvider>,
  );
  await expect.element(screen.getByRole('combobox', { name: 'Workspace' })).toHaveValue('Growth');
});
