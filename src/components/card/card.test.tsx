import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import {
  Button,
  Card,
  DesignSystemProvider,
  IconButton,
  ScrollArea,
  Stack,
} from '@nanostackorg/design-system';

test('renders title as a heading, description, content and footer', async () => {
  const screen = await render(
    <Card title="Signing secret" description="Verifies webhooks." footer="Updated today">
      Rotate every 90 days.
    </Card>,
  );
  await expect
    .element(screen.getByRole('heading', { level: 3, name: 'Signing secret' }))
    .toBeVisible();
  await expect.element(screen.getByText('Verifies webhooks.')).toBeVisible();
  await expect.element(screen.getByText('Rotate every 90 days.')).toBeVisible();
  await expect.element(screen.getByText('Updated today')).toBeVisible();
});

test('a section card is named by its title and a div card has no role', async () => {
  const screen = await render(
    <>
      <Card as="section" title="Environment details" />
      <Card title="Plain" data-testid="plain" />
    </>,
  );
  await expect.element(screen.getByRole('region', { name: 'Environment details' })).toBeVisible();
  expect(
    screen.container.querySelector('[data-testid="plain"]')?.getAttribute('aria-labelledby'),
  ).toBeNull();
});

test('href makes the title the single link, rendered by the provider link component', async () => {
  const Link = vi.fn((props: { href: string }) => <a data-router="" {...props} />);
  const screen = await render(
    <DesignSystemProvider linkComponent={Link}>
      <Card href="/flows/checkout-health" title="Checkout health">
        Last run passed.
      </Card>
    </DesignSystemProvider>,
  );
  const link = screen.getByRole('link', { name: 'Checkout health' });
  await expect.element(link).toHaveAttribute('href', '/flows/checkout-health');
  await expect.element(link).toHaveAttribute('data-router', '');
  expect(screen.container.querySelectorAll('a').length).toBe(1);
  await userEvent.tab();
  await expect.element(link).toHaveFocus();
});

test('actions in a link card stay separate tab stops and clickable', async () => {
  const onClick = vi.fn();
  const screen = await render(
    <Card
      href="/flows/1"
      title="Checkout health"
      actions={<IconButton icon={<span />} label="More actions" onClick={onClick} />}
    >
      Body
    </Card>,
  );
  await userEvent.tab();
  await expect.element(screen.getByRole('link', { name: 'Checkout health' })).toHaveFocus();
  await userEvent.tab();
  await expect.element(screen.getByRole('button', { name: 'More actions' })).toHaveFocus();
  await userEvent.keyboard('{Enter}');
  expect(onClick).toHaveBeenCalledTimes(1);
});

test('href without a title does not render a link', async () => {
  const screen = await render(<Card href="/flows/1">Body</Card>);
  expect(screen.container.querySelector('a')).toBeNull();
});

test('footer content is reachable with the keyboard', async () => {
  const onClick = vi.fn();
  const screen = await render(
    <Card title="Plain" footer={<Button onClick={onClick}>Edit variables</Button>} />,
  );
  await userEvent.tab();
  await expect.element(screen.getByRole('button', { name: 'Edit variables' })).toHaveFocus();
  await userEvent.keyboard(' ');
  expect(onClick).toHaveBeenCalledTimes(1);
});

test('a card with only a header keeps its padding under the header', async () => {
  const screen = await render(
    <Stack gap={4}>
      <Card href="/settings/members" title="Members" description="Invite people" />
      <Card title="Signing secret" description="Rotated 3 days ago" footer="Updated today" />
      <Card title="Webhooks" description="2 endpoints" padding="none" />
      <Card title="Variables" description="4 values" padding="none" footer="Updated today" />
    </Stack>,
  );
  const below = (text: string, edge: (card: HTMLElement) => number) => {
    const description = screen.getByText(text).element();
    const card = description.closest('.ns-card') as HTMLElement;
    return edge(card) - description.getBoundingClientRect().bottom;
  };
  expect(below('Invite people', (card) => card.getBoundingClientRect().bottom)).toBeGreaterThan(16);
  expect(
    below(
      'Rotated 3 days ago',
      (card) => card.querySelector('.ns-card-footer')!.getBoundingClientRect().top,
    ),
  ).toBeGreaterThan(16);
  // Nothing under a padding="none" header: no hairline above the card's own border or the footer's.
  for (const text of ['2 endpoints', '4 values']) {
    const header = screen.getByText(text).element().closest('.ns-card-header') as HTMLElement;
    expect(getComputedStyle(header).borderBlockEndWidth).toBe('0px');
  }
});

test('the actions wrap under the title in a narrow card and share its row in a wide one', async () => {
  const actions = (
    <>
      <Button size="sm">Configure</Button>
      <Button size="sm">Disconnect</Button>
    </>
  );
  const screen = await render(
    <Stack gap={4}>
      <div style={{ width: 260 }}>
        <Card title="Linear" description="Syncs issues" actions={actions} data-testid="narrow" />
      </div>
      <div style={{ width: 640 }}>
        <Card title="Linear" description="Syncs issues" actions={actions} data-testid="wide" />
      </div>
      <div style={{ width: 240 }}>
        <Card
          title="Checkout"
          description="Passed"
          actions={<IconButton icon={<span />} label="More actions" />}
          data-testid="tile"
        />
      </div>
    </Stack>,
  );
  for (const [id, wraps] of [
    ['narrow', true],
    ['wide', false],
    // A short title and one icon button share the row even in a narrow tile.
    ['tile', false],
  ] as const) {
    const card = screen.getByTestId(id).element() as HTMLElement;
    const heading = card.querySelector('.ns-card-heading')!.getBoundingClientRect();
    const buttons = card.querySelector('.ns-card-actions')!.getBoundingClientRect();
    const title = card.querySelector('h3')!;
    // The title is never squeezed onto several lines by the actions.
    expect(title.getBoundingClientRect().height).toBeLessThan(30);
    if (wraps) {
      expect(buttons.top).toBeGreaterThanOrEqual(heading.bottom);
    } else {
      expect(buttons.top).toBeLessThan(heading.bottom);
    }
  }
});

test('height fill gives the rest of a fixed-height parent to a filling scroll area', async () => {
  const rows = Array.from({ length: 40 }, (_, index) => `Run ${index + 1}`);
  const screen = await render(
    <div style={{ height: 300 }}>
      <Card title="Recent runs" height="fill" padding="none">
        <ScrollArea label="Runs" height="fill">
          {rows.map((row) => (
            <p key={row}>{row}</p>
          ))}
        </ScrollArea>
      </Card>
    </div>,
  );
  const region = screen.getByRole('region', { name: 'Runs' }).element() as HTMLElement;
  expect(region.clientHeight).toBeGreaterThan(100);
  expect(region.scrollHeight).toBeGreaterThan(region.clientHeight);
  const frame = region.closest('div[style]') as HTMLElement;
  expect(region.getBoundingClientRect().bottom).toBeLessThanOrEqual(
    frame.getBoundingClientRect().bottom + 1,
  );
});

function RunsCard({ count }: { count: number }) {
  const rows = Array.from({ length: count }, (_, index) => `Run ${index + 1}`);
  return (
    <Card title="Recent runs" height="fill" padding="none">
      <ScrollArea label="Runs" height="fill">
        {rows.map((row) => (
          <p key={row}>{row}</p>
        ))}
      </ScrollArea>
    </Card>
  );
}

test('height fill is as tall as its content in a parent that sizes to its content', async () => {
  const screen = await render(
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <RunsCard count={3} />
    </div>,
  );
  const viewport = screen.container.querySelector('.ns-scroll-area-viewport') as HTMLElement;
  const last = screen.getByText('Run 3').element();
  expect(viewport.clientHeight).toBeGreaterThan(40);
  expect(last.getBoundingClientRect().bottom).toBeLessThanOrEqual(
    viewport.getBoundingClientRect().bottom + 1,
  );
});

test('height fill stops at a parent max height and its scroll area scrolls inside it', async () => {
  for (const display of ['flex', 'grid'] as const) {
    const screen = await render(
      <div
        data-testid={`frame-${display}`}
        style={{
          display,
          flexDirection: 'column',
          gridTemplateRows: 'minmax(0, 1fr)',
          maxHeight: 240,
        }}
      >
        <RunsCard count={40} />
      </div>,
    );
    const frame = screen.getByTestId(`frame-${display}`).element() as HTMLElement;
    const region = screen.getByRole('region', { name: 'Runs' }).element() as HTMLElement;
    expect(frame.getBoundingClientRect().height).toBeLessThanOrEqual(241);
    expect(region.clientHeight).toBeGreaterThan(100);
    expect(region.scrollHeight).toBeGreaterThan(region.clientHeight);
    expect(region.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      frame.getBoundingClientRect().bottom + 1,
    );
    screen.unmount();
  }
});

test('actions that render nothing leave no empty header', async () => {
  const canEdit = false;
  const screen = await render(
    <Card actions={canEdit && <Button>Edit</Button>}>
      <p>Content</p>
    </Card>,
  );
  await expect.element(screen.getByText('Content')).toBeVisible();
  expect(screen.container.querySelector('.ns-card-header')).toBeNull();
});
