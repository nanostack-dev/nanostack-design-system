// Opens every overlay in each of the four themes, waits for it to settle and runs axe on the
// portal content. The example suite covers the closed state of the trigger; this covers the popup.
import axe from 'axe-core';
import type { ReactNode } from 'react';
import { describe, expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';

import {
  Button,
  Combobox,
  CommandPalette,
  ConfirmDialog,
  Dialog,
  Field,
  Input,
  Menu,
  MenuItem,
  MenuSubmenu,
  Popover,
  Select,
  Sheet,
  Tooltip,
  useToast,
} from '@nanostackorg/design-system';

import { renderInTheme, THEMES } from './render';

type Screen = Awaited<ReturnType<typeof renderInTheme>>;

const environments = [
  { value: 'production', label: 'Production', description: 'Live traffic' },
  { value: 'staging', label: 'Staging' },
];

function ToastTrigger({ tone = 'success' }: { tone?: 'success' | 'critical' }) {
  const toast = useToast();
  return (
    <Button
      onClick={() =>
        toast.show(
          tone === 'critical'
            ? {
                title: 'Run failed',
                description: 'Checkout webhook',
                tone,
                action: { label: 'Retry', onClick: () => {} },
              }
            : { title: 'Monitor paused', description: 'Checkout webhook', tone },
        )
      }
    >
      Pause
    </Button>
  );
}

interface Case {
  name: string;
  ui: ReactNode;
  open?: (screen: Screen) => Promise<void>;
}

const cases: Case[] = [
  {
    name: 'dialog',
    ui: (
      <Dialog
        open
        onOpenChange={() => {}}
        title="Create API key"
        description="Scoped to one workspace."
      >
        <Field label="Name">
          <Input />
        </Field>
      </Dialog>
    ),
  },
  {
    name: 'sheet',
    ui: (
      <Sheet open onOpenChange={() => {}} title="Run details" description="Run 2f9 on production.">
        Body
      </Sheet>
    ),
  },
  {
    name: 'confirm-dialog',
    ui: (
      <ConfirmDialog
        open
        title="Delete flow?"
        description="Its run history is deleted too."
        confirmLabel="Delete flow"
        onConfirm={() => {}}
      />
    ),
  },
  {
    name: 'popover',
    ui: (
      <Popover trigger={<Button>Retry policy</Button>} title="Retry policy">
        Retries three times.
      </Popover>
    ),
    open: async (screen) => {
      await screen.getByRole('button', { name: 'Retry policy' }).click();
    },
  },
  {
    name: 'menu with a submenu',
    ui: (
      <Menu trigger={<Button>Actions</Button>}>
        <MenuItem onClick={() => {}}>Rename</MenuItem>
        <MenuSubmenu label="Move to">
          <MenuItem onClick={() => {}}>Production</MenuItem>
        </MenuSubmenu>
      </Menu>
    ),
    open: async (screen) => {
      await screen.getByRole('button', { name: 'Actions' }).click();
      await screen.getByRole('menuitem', { name: 'Move to' }).click();
      await expect.element(screen.getByRole('menuitem', { name: 'Production' })).toBeVisible();
    },
  },
  {
    name: 'select',
    ui: (
      <Field label="Environment">
        <Select items={environments} />
      </Field>
    ),
    open: async (screen) => {
      await screen.getByRole('combobox', { name: 'Environment' }).click();
    },
  },
  {
    name: 'combobox',
    ui: (
      <Field label="Environment">
        <Combobox items={environments} />
      </Field>
    ),
    open: async (screen) => {
      await screen.getByRole('combobox', { name: 'Environment' }).click();
    },
  },
  {
    name: 'tooltip',
    ui: (
      <Tooltip content="Copy run ID" shortcut="C">
        <Button>Copy</Button>
      </Tooltip>
    ),
    open: async () => {
      await userEvent.tab();
    },
  },
  {
    name: 'toast',
    ui: <ToastTrigger />,
    open: async (screen) => {
      await screen.getByRole('button', { name: 'Pause' }).click();
    },
  },
  {
    name: 'critical toast with an action',
    ui: <ToastTrigger tone="critical" />,
    open: async (screen) => {
      await screen.getByRole('button', { name: 'Pause' }).click();
    },
  },
  {
    name: 'command palette',
    ui: (
      <CommandPalette
        open
        onOpenChange={() => {}}
        groups={[
          {
            label: 'Navigation',
            items: [{ id: 'monitors', label: 'Go to monitors', onSelect: () => {} }],
          },
        ]}
      />
    ),
  },
];

/** Waits until enter animations have finished, so contrast is measured on final colours. */
async function settle() {
  await expect
    .poll(() => document.querySelector('.ns-portal [data-starting-style]'), { timeout: 3000 })
    .toBeNull();
  await document.fonts.ready;
  // Transitions (a toast fades in) must end, or axe measures blended colours.
  await Promise.all(
    document.getAnimations().map((animation) => animation.finished.catch(() => {})),
  );
  await new Promise((resolve) => setTimeout(resolve, 50));
}

async function violations(node: Element) {
  const result = await axe.run(node, {
    resultTypes: ['violations'],
    rules: {
      region: { enabled: false },
      'landmark-one-main': { enabled: false },
      'page-has-heading-one': { enabled: false },
      'heading-order': { enabled: false },
    },
  });
  return result.violations.map(
    (violation) =>
      `${violation.id}: ${violation.help}\n` +
      violation.nodes
        .map((node) => `  ${node.target.join(' ')} ${node.failureSummary ?? ''}`)
        .join('\n'),
  );
}

for (const theme of THEMES) {
  describe(`open overlays in ${theme.name}`, () => {
    test.each(cases)('$name has no axe violations', async ({ ui, open }) => {
      const screen = await renderInTheme(ui, theme);
      await open?.(screen);
      await settle();
      const portal = document.querySelector('.ns-portal');
      expect(portal).not.toBeNull();
      expect(portal?.childElementCount).toBeGreaterThan(0);
      expect(await violations(portal!)).toEqual([]);
    });
  });
}

test('a Select opened inside a Dialog is on top of it', async () => {
  const screen = await renderInTheme(
    <Dialog open onOpenChange={() => {}} title="New monitor">
      <Field label="Environment">
        <Select items={environments} />
      </Field>
    </Dialog>,
  );
  await screen.getByRole('combobox', { name: 'Environment' }).click();
  const option = screen.getByRole('option', { name: /Production/ });
  await expect.element(option).toBeVisible();
  await settle();
  const element = option.element();
  const rect = element.getBoundingClientRect();
  const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
  expect(hit).not.toBeNull();
  expect(element === hit || element.contains(hit)).toBe(true);
});

const longEnvironments = [
  {
    value: 'eu',
    label: 'Production in eu-west-1 behind the regional load balancer',
    description: 'Live traffic from every customer in the European Union and the United Kingdom',
  },
  { value: 'staging', label: 'Staging' },
];

const narrowPopups: {
  name: string;
  ui: ReactNode;
  open: (screen: Screen) => Promise<void>;
}[] = [
  {
    name: 'Select',
    ui: (
      <Field label="Environment">
        <Select items={longEnvironments} />
      </Field>
    ),
    open: (screen) => screen.getByRole('combobox', { name: 'Environment' }).click(),
  },
  {
    name: 'Combobox',
    ui: (
      <Field label="Environment">
        <Combobox items={longEnvironments} />
      </Field>
    ),
    open: (screen) => screen.getByRole('combobox', { name: 'Environment' }).click(),
  },
  {
    name: 'Menu',
    ui: (
      <Menu trigger={<Button>Actions</Button>}>
        <MenuItem onClick={() => {}}>{longEnvironments[0]!.description}</MenuItem>
      </Menu>
    ),
    open: (screen) => screen.getByRole('button', { name: 'Actions' }).click(),
  },
];

for (const { name, ui, open } of narrowPopups) {
  test(`a ${name} popup with long options stays inside a 320 px screen`, async () => {
    try {
      await page.viewport(320, 800);
      const screen = await renderInTheme(ui);
      await open(screen);
      await settle();
      const popup = document.querySelector('.ns-portal .ns-popup') as HTMLElement;
      const rect = popup.getBoundingClientRect();
      expect(rect.left).toBeGreaterThanOrEqual(0);
      expect(rect.right).toBeLessThanOrEqual(320);
    } finally {
      await page.viewport(1024, 768);
    }
  });
}
