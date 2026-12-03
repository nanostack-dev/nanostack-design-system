import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { DesignSystemProvider, ScrollArea } from '@nanostackorg/design-system';

const steps = Array.from({ length: 60 }, (_, index) => `Step ${index + 1}: POST /v1/charges`);

test('an overflowing area is a labelled, focusable region that scrolls with the keyboard', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <ScrollArea label="Run log" maxHeight="sm">
        {steps.map((step) => (
          <p key={step}>{step}</p>
        ))}
      </ScrollArea>
    </DesignSystemProvider>,
  );
  const region = screen.getByRole('region', { name: 'Run log' });
  await expect.element(region).toHaveAttribute('tabindex', '0');
  await userEvent.tab();
  await expect.element(region).toHaveFocus();
  const viewport = region.element();
  await userEvent.keyboard('{PageDown}');
  await expect.poll(() => viewport.scrollTop).toBeGreaterThan(0);
});

test('an area that fits adds no tab stop', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <ScrollArea label="Run log">
        <p>Step 1: POST /v1/charges</p>
      </ScrollArea>
    </DesignSystemProvider>,
  );
  await expect.element(screen.getByText('Step 1: POST /v1/charges')).toBeInTheDocument();
  expect(screen.getByRole('region', { name: 'Run log' }).elements()).toHaveLength(0);
});

test('a horizontal area scrolls wide content sideways', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <div style={{ width: 200 }}>
        <ScrollArea label="Response preview" orientation="horizontal">
          <pre>{'x'.repeat(400)}</pre>
        </ScrollArea>
      </div>
    </DesignSystemProvider>,
  );
  const region = screen.getByRole('region', { name: 'Response preview' });
  await expect.element(region).toHaveAttribute('tabindex', '0');
});

test('height fill takes the rest of a flex column and scrolls inside it', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <div style={{ display: 'flex', flexDirection: 'column', height: 240 }}>
        <p>Toolbar</p>
        <ScrollArea label="Run log" height="fill">
          {steps.map((step) => (
            <p key={step}>{step}</p>
          ))}
        </ScrollArea>
      </div>
    </DesignSystemProvider>,
  );
  const viewport = screen.getByRole('region', { name: 'Run log' }).element() as HTMLElement;
  const column = viewport.closest('div[style]') as HTMLElement;
  expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight);
  expect(viewport.getBoundingClientRect().bottom).toBeLessThanOrEqual(
    column.getBoundingClientRect().bottom + 1,
  );
});

test('viewportRef receives the scrolling element', async () => {
  let scroller: HTMLDivElement | null = null;
  const screen = await render(
    <DesignSystemProvider>
      <ScrollArea
        label="Run log"
        maxHeight="sm"
        viewportRef={(node) => {
          scroller = node;
        }}
      >
        {steps.map((step) => (
          <p key={step}>{step}</p>
        ))}
      </ScrollArea>
    </DesignSystemProvider>,
  );
  const region = screen.getByRole('region', { name: 'Run log' }).element();
  expect(scroller).toBe(region);
});

test('a vertical area keeps its width when a row is longer than it', async () => {
  const long = 'wh_delivery_01HZX9K2M7Q4T8V6B3N5C1D0EFGH'.repeat(6);
  const screen = await render(
    <DesignSystemProvider>
      <div style={{ width: 200 }}>
        <ScrollArea label="Deliveries" maxHeight="sm">
          <p style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {long}
          </p>
          {steps.map((step) => (
            <p key={step}>{step}</p>
          ))}
        </ScrollArea>
      </div>
    </DesignSystemProvider>,
  );
  const region = screen.getByRole('region', { name: 'Deliveries' }).element() as HTMLElement;
  expect(region.scrollWidth).toBeLessThanOrEqual(region.clientWidth + 1);
});
