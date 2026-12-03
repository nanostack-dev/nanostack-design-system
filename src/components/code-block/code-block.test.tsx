import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';

import { CodeBlock, DesignSystemProvider } from '@nanostackorg/design-system';

const writeText = vi.fn(() => Promise.resolve());

beforeEach(() => {
  writeText.mockClear();
  vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });
});
afterEach(() => vi.unstubAllGlobals());

const yaml =
  'name: checkout\nsteps:\n  - request: POST /v1/payment_intents\n  - assert: status == 200';

test('shows the code as text with its title and language', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <CodeBlock code={yaml} title="checkout.flow.yaml" language="YAML" />
    </DesignSystemProvider>,
  );
  await expect.element(screen.getByText('checkout.flow.yaml')).toBeInTheDocument();
  await expect.element(screen.getByText('YAML', { exact: true })).toBeInTheDocument();
  await expect.element(screen.getByText('request: POST /v1/payment_intents')).toBeInTheDocument();
});

test('copies the whole code with the copy button', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <CodeBlock code={yaml} title="checkout.flow.yaml" />
    </DesignSystemProvider>,
  );
  await screen.getByRole('button', { name: 'Copy checkout.flow.yaml' }).click();
  expect(writeText).toHaveBeenCalledWith(yaml);
});

test('copyable can be turned off and the floating button is named without a title', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <CodeBlock code="curl -X POST https://api.echopoint.dev/v1/runs" copyable={false} />
    </DesignSystemProvider>,
  );
  expect(screen.getByRole('button', { name: /Copy/ }).elements()).toHaveLength(0);
  await screen.rerender(
    <DesignSystemProvider>
      <CodeBlock code="curl -X POST https://api.echopoint.dev/v1/runs" />
    </DesignSystemProvider>,
  );
  await expect.element(screen.getByRole('button', { name: 'Copy code' })).toBeInTheDocument();
});

test('a block that scrolls is a labelled region in the Tab order', async () => {
  const long = Array.from({ length: 80 }, (_, index) => `line ${index + 1}`).join('\n');
  const screen = await render(
    <DesignSystemProvider>
      <CodeBlock code={long} title="run.log" maxHeight="sm" />
    </DesignSystemProvider>,
  );
  await expect
    .element(screen.getByRole('region', { name: 'run.log' }))
    .toHaveAttribute('tabindex', '0');
});

test('the floating copy button has a solid background over code that scrolls under it', async () => {
  const screen = await render(
    <DesignSystemProvider>
      <div style={{ width: 240 }}>
        <CodeBlock
          code={`curl -X POST https://api.echopoint.dev/v1/runs -d '${'x'.repeat(120)}'`}
        />
      </div>
    </DesignSystemProvider>,
  );
  const button = screen.getByRole('button', { name: 'Copy code' }).element();
  const background = getComputedStyle(button).backgroundColor;
  expect(background).not.toBe('rgba(0, 0, 0, 0)');
  expect(background).not.toMatch(/\/ 0\)|, 0\)$/);
});
