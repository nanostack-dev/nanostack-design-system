import { useState } from 'react';
import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { Button, DesignSystemProvider, ScrollArea, Sheet } from '@nanostackorg/design-system';

function renderSheet(onOpenChange = vi.fn()) {
  return render(
    <DesignSystemProvider>
      <Sheet
        trigger={<Button>Inspect run</Button>}
        title="Run 2f9a41"
        description="Passed in 6.4 s"
        onOpenChange={onOpenChange}
        footer={
          <Button variant="solid" tone="accent">
            Re-run flow
          </Button>
        }
      >
        <input aria-label="Note" />
      </Sheet>
    </DesignSystemProvider>,
  );
}

test('opens from the trigger, names itself and moves focus inside', async () => {
  const onOpenChange = vi.fn();
  const screen = await renderSheet(onOpenChange);
  await screen.getByRole('button', { name: 'Inspect run' }).click();
  const dialog = screen.getByRole('dialog', { name: 'Run 2f9a41' });
  await expect.element(dialog).toBeVisible();
  await expect.element(dialog).toHaveAccessibleDescription('Passed in 6.4 s');
  expect(onOpenChange).toHaveBeenLastCalledWith(true);
  await expect.element(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
});

test('Escape closes it and returns focus to the trigger', async () => {
  const screen = await renderSheet();
  const trigger = screen.getByRole('button', { name: 'Inspect run' });
  await trigger.click();
  await userEvent.keyboard('{Escape}');
  await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument();
  await expect.element(trigger).toHaveFocus();
});

test('the close button closes it', async () => {
  const onOpenChange = vi.fn();
  const screen = await renderSheet(onOpenChange);
  await screen.getByRole('button', { name: 'Inspect run' }).click();
  await screen.getByRole('button', { name: 'Close' }).click();
  await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument();
  expect(onOpenChange).toHaveBeenLastCalledWith(false);
});

test('can be controlled from outside', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <Sheet open title="Delivery d_81" onOpenChange={vi.fn()}>
        <p>Responded 502</p>
      </Sheet>
    </DesignSystemProvider>,
  );
  await expect.element(screen.getByRole('dialog', { name: 'Delivery d_81' })).toBeVisible();
});

test('a non-modal sheet keeps the page usable and ignores clicks outside', async () => {
  const onRowClick = vi.fn();
  const screen = await render(
    <DesignSystemProvider>
      <button onClick={onRowClick}>Open run 8c1d07</button>
      <Sheet defaultOpen modal={false} title="Run 2f9a41">
        <p>Passed</p>
      </Sheet>
    </DesignSystemProvider>,
  );
  await screen.getByRole('button', { name: 'Open run 8c1d07' }).click();
  expect(onRowClick).toHaveBeenCalledOnce();
  await expect.element(screen.getByRole('dialog', { name: 'Run 2f9a41' })).toBeVisible();
  await userEvent.keyboard('{Escape}');
  await expect.element(screen.getByRole('dialog')).not.toBeInTheDocument();
});

function hiddenFromAssistiveTech(element: Element) {
  return element.closest('[aria-hidden="true"]') !== null;
}

function RunHistory() {
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState(false);
  return (
    <DesignSystemProvider>
      <Button
        onClick={() => {
          // Opens both in the same commit, as a history that reveals its selected run does.
          setOpen(true);
          setDetail(true);
        }}
      >
        Run history
      </Button>
      <Sheet title="Run history" open={open} onOpenChange={setOpen}>
        <p>12 runs</p>
        <Sheet title="Run 2f9a41" open={detail} onOpenChange={setDetail}>
          <p>Passed in 6.4 s</p>
        </Sheet>
      </Sheet>
    </DesignSystemProvider>
  );
}

test('a sheet opened inside another in the same commit stays reachable to assistive technology', async () => {
  const screen = await render(<RunHistory />);
  await userEvent.click(screen.getByRole('button', { name: 'Run history' }));
  const child = screen.getByRole('dialog', { name: 'Run 2f9a41' });
  await expect.element(child).toBeVisible();
  await expect.poll(() => hiddenFromAssistiveTech(child.element())).toBe(false);
  // Nested, the child still renders inside the themed root's portal.
  expect(child.element().closest('.ns-portal')).not.toBeNull();
  const parent = screen
    .getByRole('dialog', { name: 'Run history', includeHidden: true })
    .element() as HTMLElement;
  await expect.poll(() => hiddenFromAssistiveTech(parent)).toBe(true);

  await userEvent.keyboard('{Escape}');
  await expect.element(child).not.toBeInTheDocument();
  const history = screen.getByRole('dialog', { name: 'Run history' });
  await expect.element(history).toBeVisible();
  await expect.poll(() => hiddenFromAssistiveTech(history.element())).toBe(false);
});

test('a child with a full height fills the body, so a list inside it scrolls on its own', async () => {
  const runs = Array.from({ length: 80 }, (_, index) => `Run ${index + 1}: passed`);
  const screen = await render(
    <DesignSystemProvider>
      <Sheet title="Run history" defaultOpen>
        <div
          data-testid="history"
          style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
        >
          <p>80 runs</p>
          <ScrollArea label="Runs" height="fill">
            {runs.map((run) => (
              <p key={run}>{run}</p>
            ))}
          </ScrollArea>
        </div>
      </Sheet>
    </DesignSystemProvider>,
  );
  const sheet = screen.getByRole('dialog', { name: 'Run history' }).element() as HTMLElement;
  const history = screen.getByTestId('history').element() as HTMLElement;
  const list = screen.getByRole('region', { name: 'Runs' }).element() as HTMLElement;
  expect(history.getBoundingClientRect().bottom).toBeLessThanOrEqual(
    sheet.getBoundingClientRect().bottom,
  );
  expect(history.getBoundingClientRect().height).toBeGreaterThan(200);
  expect(list.scrollHeight).toBeGreaterThan(list.clientHeight);
});

test('padding none lets a list and its dividers reach both edges of the sheet', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <Sheet title="Run 2f9a41" padding="none" defaultOpen>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          <li data-testid="step" style={{ borderBlockEnd: '1px solid' }}>
            POST /v1/payment_intents
          </li>
          <li>GET /v1/payment_intents/pi_123</li>
        </ul>
      </Sheet>
    </DesignSystemProvider>,
  );
  const sheet = screen.getByRole('dialog', { name: 'Run 2f9a41' }).element() as HTMLElement;
  const step = screen.getByTestId('step').element().getBoundingClientRect();
  const edges = sheet.getBoundingClientRect();
  // The sheet's own start border is 1 px wide.
  expect(step.left - edges.left).toBeLessThanOrEqual(1);
  expect(edges.right - step.right).toBeLessThanOrEqual(0.5);
  const header = sheet.querySelector('.ns-sheet-header')!.getBoundingClientRect();
  expect(step.top - header.bottom).toBeLessThanOrEqual(0.5);
});
