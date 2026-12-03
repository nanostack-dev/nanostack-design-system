import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { Button, ButtonLink, DesignSystemProvider, IconButton } from '@nanostackorg/design-system';

test('calls onClick from the keyboard', async () => {
  const onClick = vi.fn();
  const screen = await render(<Button onClick={onClick}>Save flow</Button>);
  await userEvent.tab();
  await userEvent.keyboard('{Enter}');
  await userEvent.keyboard(' ');
  expect(onClick).toHaveBeenCalledTimes(2);
  await expect
    .element(screen.getByRole('button', { name: 'Save flow' }))
    .toHaveAttribute('type', 'button');
});

test('a loading button stays focusable, is busy and ignores clicks', async () => {
  const onClick = vi.fn();
  const screen = await render(
    <Button loading onClick={onClick}>
      Saving
    </Button>,
  );
  const button = screen.getByRole('button', { name: 'Saving' });
  await expect.element(button).toHaveAttribute('aria-busy', 'true');
  await userEvent.tab();
  await expect.element(button).toHaveFocus();
  await userEvent.keyboard('{Enter}');
  expect(onClick).not.toHaveBeenCalled();
});

test('IconButton is named by its label', async () => {
  const screen = await render(<IconButton icon={<span />} label="More actions" />);
  await expect.element(screen.getByRole('button', { name: 'More actions' })).toBeInTheDocument();
});

test('ButtonLink renders the provider link component', async () => {
  const Link = vi.fn((props: { href: string }) => <a data-router="" {...props} />);
  const screen = await render(
    <DesignSystemProvider linkComponent={Link}>
      <ButtonLink href="/monitors/new">Create monitor</ButtonLink>
    </DesignSystemProvider>,
  );
  const link = screen.getByRole('link', { name: 'Create monitor' });
  await expect.element(link).toHaveAttribute('href', '/monitors/new');
  await expect.element(link).toHaveAttribute('data-router', '');
});
