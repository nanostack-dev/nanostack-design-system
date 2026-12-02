import { expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';

import { Button, CommandPalette, DesignSystemProvider, Dialog } from '@nanostackorg/design-system';

/** The platform's shortcut modifier, as the component reads it. */
const MOD = /mac|iphone|ipad/i.test(navigator.platform) ? 'Meta' : 'Control';
const OTHER_MOD = MOD === 'Meta' ? 'Control' : 'Meta';

function setup(props: Partial<Parameters<typeof CommandPalette>[0]> = {}) {
  const createFlow = vi.fn();
  const openMonitors = vi.fn();
  const onOpenChange = vi.fn();
  const groups = [
    {
      label: 'Actions',
      items: [{ id: 'new-flow', label: 'Create flow', onSelect: createFlow }],
    },
    {
      label: 'Go to',
      items: [
        { id: 'monitors', label: 'Monitors', keywords: ['uptime'], onSelect: openMonitors },
        { id: 'members', label: 'Members', disabled: true, onSelect: vi.fn() },
      ],
    },
  ];
  return {
    createFlow,
    openMonitors,
    onOpenChange,
    groups,
    props: { groups, onOpenChange, trigger: <Button>Search</Button>, ...props },
  };
}

test('opens from the trigger with the search focused and the first command highlighted', async () => {
  const { props } = setup();
  const screen = await render(
    <DesignSystemProvider>
      <CommandPalette {...props} />
    </DesignSystemProvider>,
  );
  await screen.getByRole('button', { name: 'Search' }).click();
  const dialog = screen.getByRole('dialog', { name: 'Command palette' });
  await expect.element(dialog).toBeVisible();
  await expect.element(screen.getByRole('combobox')).toHaveFocus();
  await expect
    .element(screen.getByRole('option', { name: 'Create flow' }))
    .toHaveAttribute('data-highlighted');
  await expect.element(screen.getByText('Actions')).toBeVisible();
});

test('filters by label and keywords and runs the command with Enter', async () => {
  const { props, openMonitors, onOpenChange } = setup({ defaultOpen: true });
  const screen = await render(
    <DesignSystemProvider>
      <CommandPalette {...props} />
    </DesignSystemProvider>,
  );
  await userEvent.type(screen.getByRole('combobox'), 'uptime');
  await expect.element(screen.getByRole('option', { name: 'Create flow' })).not.toBeInTheDocument();
  await expect.element(screen.getByRole('option', { name: 'Monitors' })).toBeVisible();
  await userEvent.keyboard('{Enter}');
  expect(openMonitors).toHaveBeenCalledOnce();
  expect(onOpenChange).toHaveBeenLastCalledWith(false);
});

test('shows the empty message when nothing matches', async () => {
  const { props } = setup({ defaultOpen: true, emptyMessage: 'No pages match' });
  const screen = await render(
    <DesignSystemProvider>
      <CommandPalette {...props} />
    </DesignSystemProvider>,
  );
  await userEvent.type(screen.getByRole('combobox'), 'zzzz');
  await expect.element(screen.getByText('No pages match')).toBeVisible();
});

test('runs a command on click and ignores disabled ones', async () => {
  const { props, createFlow } = setup({ defaultOpen: true });
  const screen = await render(
    <DesignSystemProvider>
      <CommandPalette {...props} />
    </DesignSystemProvider>,
  );
  await screen.getByRole('option', { name: 'Members' }).click({ force: true });
  await expect.element(screen.getByRole('dialog')).toBeVisible();
  await screen.getByRole('option', { name: 'Create flow' }).click();
  expect(createFlow).toHaveBeenCalledOnce();
  await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument();
});

test('toggles with Mod+K and closes with Escape', async () => {
  const { props, onOpenChange } = setup({ trigger: undefined });
  const screen = await render(
    <DesignSystemProvider>
      <CommandPalette {...props} />
    </DesignSystemProvider>,
  );
  await userEvent.keyboard(`{${MOD}>}k{/${MOD}}`);
  await expect.element(screen.getByRole('dialog', { name: 'Command palette' })).toBeVisible();
  expect(onOpenChange).toHaveBeenLastCalledWith(true);
  await userEvent.keyboard('{Escape}');
  await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument();
  expect(onOpenChange).toHaveBeenLastCalledWith(false);
});

test('ignores Mod+K when the shortcut is off', async () => {
  const { props } = setup({ trigger: undefined, shortcut: false });
  const screen = await render(
    <DesignSystemProvider>
      <CommandPalette {...props} />
    </DesignSystemProvider>,
  );
  await userEvent.keyboard(`{${MOD}>}k{/${MOD}}`);
  await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument();
});

test('ignores the other platform modifier', async () => {
  const { props } = setup({ trigger: undefined });
  const screen = await render(
    <DesignSystemProvider>
      <CommandPalette {...props} />
    </DesignSystemProvider>,
  );
  await userEvent.keyboard(`{${OTHER_MOD}>}k{/${OTHER_MOD}}`);
  await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument();
});

test('does not open over another open modal dialog', async () => {
  const { props } = setup({ trigger: undefined });
  const screen = await render(
    <DesignSystemProvider>
      <Dialog open title="Edit monitor" onOpenChange={() => {}}>
        Body
      </Dialog>
      <CommandPalette {...props} />
    </DesignSystemProvider>,
  );
  await expect.element(screen.getByRole('dialog', { name: 'Edit monitor' })).toBeVisible();
  await userEvent.keyboard(`{${MOD}>}k{/${MOD}}`);
  await expect
    .element(screen.getByRole('dialog', { name: 'Command palette' }))
    .not.toBeInTheDocument();
});
