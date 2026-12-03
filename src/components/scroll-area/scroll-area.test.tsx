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

function Log({ count = 60 }: { count?: number }) {
  return (
    <ScrollArea label="Run log" height="fill">
      {steps.slice(0, count).map((step) => (
        <p key={step}>{step}</p>
      ))}
    </ScrollArea>
  );
}

function scroller(screen: Awaited<ReturnType<typeof render>>) {
  return screen.container.querySelector('.ns-scroll-area-viewport') as HTMLElement;
}

test('height fill takes a grid row of a fixed-height grid and scrolls inside it', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <div
        data-testid="frame"
        style={{ display: 'grid', gridTemplateRows: 'auto minmax(0, 1fr)', height: 240 }}
      >
        <p>Toolbar</p>
        <Log />
      </div>
    </DesignSystemProvider>,
  );
  const viewport = scroller(screen);
  const grid = screen.getByTestId('frame').element() as HTMLElement;
  expect(viewport.clientHeight).toBeGreaterThan(100);
  expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight);
  expect(viewport.getBoundingClientRect().bottom).toBeLessThanOrEqual(
    grid.getBoundingClientRect().bottom + 1,
  );
});

test('height fill is as tall as its content in a flex column that sizes to its content', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <p>Toolbar</p>
        <Log count={3} />
      </div>
    </DesignSystemProvider>,
  );
  const viewport = scroller(screen);
  await expect.element(screen.getByText('Step 3: POST /v1/charges')).toBeVisible();
  const last = screen.getByText('Step 3: POST /v1/charges').element();
  expect(viewport.clientHeight).toBeGreaterThan(40);
  expect(viewport.scrollHeight).toBeLessThanOrEqual(viewport.clientHeight + 1);
  expect(last.getBoundingClientRect().bottom).toBeLessThanOrEqual(
    viewport.getBoundingClientRect().bottom + 1,
  );
});

test('height fill scrolls inside a flex column that only has a max height', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <div data-testid="frame" style={{ display: 'flex', flexDirection: 'column', maxHeight: 200 }}>
        <p>Toolbar</p>
        <Log />
      </div>
    </DesignSystemProvider>,
  );
  const viewport = scroller(screen);
  const column = screen.getByTestId('frame').element() as HTMLElement;
  expect(column.getBoundingClientRect().height).toBeLessThanOrEqual(201);
  expect(viewport.clientHeight).toBeGreaterThan(100);
  expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight);
  expect(viewport.getBoundingClientRect().bottom).toBeLessThanOrEqual(
    column.getBoundingClientRect().bottom + 1,
  );
});

test('height fill scrolls inside a grid row that only has a max height', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <div
        data-testid="frame"
        style={{ display: 'grid', gridTemplateRows: 'minmax(0, 1fr)', maxHeight: 200 }}
      >
        <Log />
      </div>
    </DesignSystemProvider>,
  );
  const viewport = scroller(screen);
  const grid = screen.getByTestId('frame').element() as HTMLElement;
  expect(grid.getBoundingClientRect().height).toBeLessThanOrEqual(201);
  expect(viewport.clientHeight).toBeGreaterThan(150);
  expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight);
  expect(viewport.getBoundingClientRect().bottom).toBeLessThanOrEqual(
    grid.getBoundingClientRect().bottom + 1,
  );
});

test('height fill leaves its siblings their height in a fixed-height column', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <div style={{ display: 'flex', flexDirection: 'column', height: 240 }}>
        <p data-testid="toolbar" style={{ overflow: 'hidden', margin: 0, height: 40 }}>
          Toolbar
        </p>
        <Log />
      </div>
    </DesignSystemProvider>,
  );
  const toolbar = screen.getByTestId('toolbar').element() as HTMLElement;
  expect(toolbar.getBoundingClientRect().height).toBe(40);
  expect(scroller(screen).clientHeight).toBe(200);
});

test('the focus ring is drawn above content that covers the viewport edge', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <ScrollArea label="Run log" maxHeight="sm">
        <h3 style={{ position: 'sticky', top: 0, zIndex: 10, margin: 0, background: 'white' }}>
          Steps
        </h3>
        {steps.map((step) => (
          <p key={step}>{step}</p>
        ))}
      </ScrollArea>
    </DesignSystemProvider>,
  );
  const region = screen.getByRole('region', { name: 'Run log' });
  const area = region.element().parentElement as HTMLElement;
  expect(getComputedStyle(area, '::after').outlineStyle).toBe('none');
  await userEvent.tab();
  await expect.element(region).toHaveFocus();
  const ring = getComputedStyle(area, '::after');
  expect(ring.outlineStyle).toBe('solid');
  expect(Number(ring.zIndex)).toBeGreaterThan(10);
  expect(getComputedStyle(area).isolation).toBe('isolate');
});

test('height fill gives a full-height child the viewport height, so columns run to the bottom', async () => {
  const folders = [
    Array.from({ length: 40 }, (_, index) => `checkout-${index + 1}`),
    ['billing', 'payouts'],
    [],
  ];
  const screen = await render(
    <DesignSystemProvider>
      <div style={{ display: 'flex', flexDirection: 'column', height: 300, width: 400 }}>
        <ScrollArea label="Folder columns" orientation="horizontal" height="fill">
          <div data-testid="columns" style={{ display: 'flex', height: '100%' }}>
            {folders.map((entries, depth) => (
              <div
                key={depth}
                data-testid={`column-${depth}`}
                style={{ display: 'flex', flexDirection: 'column', flex: 'none', width: 200 }}
              >
                <ScrollArea label={`Folder ${depth + 1}`} height="fill">
                  {entries.map((entry) => (
                    <p key={entry}>{entry}</p>
                  ))}
                </ScrollArea>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </DesignSystemProvider>,
  );
  const viewport = screen.getByRole('region', { name: 'Folder columns' }).element();
  const bottom = viewport.getBoundingClientRect().bottom;
  expect(bottom).toBeGreaterThan(viewport.getBoundingClientRect().top + 200);
  for (const depth of [0, 1, 2]) {
    const column = screen.getByTestId(`column-${depth}`).element().getBoundingClientRect();
    expect(Math.abs(column.bottom - bottom)).toBeLessThanOrEqual(1);
  }
  const long = screen.getByRole('region', { name: 'Folder 1' }).element() as HTMLElement;
  expect(long.scrollHeight).toBeGreaterThan(long.clientHeight);
  expect(long.getBoundingClientRect().bottom).toBeLessThanOrEqual(bottom + 1);
});

test('height fill keeps short content at the top with its normal spacing', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <div style={{ display: 'flex', flexDirection: 'column', height: 300 }}>
        <ScrollArea label="Runs" height="fill">
          <p>Run 1</p>
          <p>Run 2</p>
        </ScrollArea>
      </div>
    </DesignSystemProvider>,
  );
  const first = screen.getByText('Run 1').element();
  const second = screen.getByText('Run 2').element();
  const collapsed = Math.max(
    parseFloat(getComputedStyle(first).marginBlockEnd),
    parseFloat(getComputedStyle(second).marginBlockStart),
  );
  const gap = second.getBoundingClientRect().top - first.getBoundingClientRect().bottom;
  expect(Math.abs(gap - collapsed)).toBeLessThanOrEqual(1);
});

test('height fill stretches a full-height child of a vertical area to the viewport', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <div style={{ display: 'flex', flexDirection: 'column', height: 300 }}>
        <ScrollArea label="Steps" height="fill">
          <div data-testid="rail" style={{ height: '100%', borderInlineEnd: '1px solid' }}>
            <p>Step 1</p>
          </div>
        </ScrollArea>
      </div>
    </DesignSystemProvider>,
  );
  const rail = screen.getByTestId('rail').element().getBoundingClientRect();
  expect(rail.height).toBeGreaterThanOrEqual(299);
});
