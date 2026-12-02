import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';

import { Accordion, AccordionItem } from '@nanostackorg/design-system';

function Sample(props: {
  multiple?: boolean;
  onValueChange?: (value: string[]) => void;
  defaultValue?: string[];
}) {
  return (
    <Accordion {...props}>
      <AccordionItem value="headers" title="Request headers">
        Authorization and Content-Type.
      </AccordionItem>
      <AccordionItem value="retries" title="Retries">
        Five retries.
      </AccordionItem>
      <AccordionItem value="timeouts" title="Timeouts" disabled>
        Ten seconds.
      </AccordionItem>
    </Accordion>
  );
}

test('titles are buttons inside headings and toggle with Enter and Space', async () => {
  const onValueChange = vi.fn();
  const screen = await render(<Sample onValueChange={onValueChange} />);
  await expect
    .element(screen.getByRole('heading', { level: 3, name: 'Request headers' }))
    .toBeVisible();
  const trigger = screen.getByRole('button', { name: 'Request headers' });
  await expect.element(trigger).toHaveAttribute('aria-expanded', 'false');
  await userEvent.tab();
  await userEvent.keyboard('{Enter}');
  await expect.element(trigger).toHaveAttribute('aria-expanded', 'true');
  expect(onValueChange).toHaveBeenLastCalledWith(['headers']);
  await expect.element(screen.getByText('Authorization and Content-Type.')).toBeVisible();
  await userEvent.keyboard(' ');
  await expect.element(trigger).toHaveAttribute('aria-expanded', 'false');
  expect(onValueChange).toHaveBeenLastCalledWith([]);
});

test('opening one item closes the other unless multiple is set', async () => {
  const screen = await render(<Sample defaultValue={['headers']} />);
  await screen.getByRole('button', { name: 'Retries' }).click();
  await expect
    .element(screen.getByRole('button', { name: 'Retries' }))
    .toHaveAttribute('aria-expanded', 'true');
  await expect
    .element(screen.getByRole('button', { name: 'Request headers' }))
    .toHaveAttribute('aria-expanded', 'false');
});

test('multiple keeps several items open', async () => {
  const screen = await render(<Sample multiple defaultValue={['headers']} />);
  await screen.getByRole('button', { name: 'Retries' }).click();
  await expect
    .element(screen.getByRole('button', { name: 'Retries' }))
    .toHaveAttribute('aria-expanded', 'true');
  await expect
    .element(screen.getByRole('button', { name: 'Request headers' }))
    .toHaveAttribute('aria-expanded', 'true');
});

test('Tab moves between titles and a disabled title is announced as disabled', async () => {
  const screen = await render(<Sample />);
  await userEvent.tab();
  await expect.element(screen.getByRole('button', { name: 'Request headers' })).toHaveFocus();
  await userEvent.tab();
  await expect.element(screen.getByRole('button', { name: 'Retries' })).toHaveFocus();
  await userEvent.tab();
  await expect
    .element(screen.getByRole('button', { name: 'Timeouts' }))
    .toHaveAttribute('aria-disabled', 'true');
});

test('headingLevel sets the heading level and a disabled item does not open', async () => {
  const screen = await render(
    <Accordion headingLevel={4}>
      <AccordionItem value="timeouts" title="Timeouts" disabled>
        Ten seconds.
      </AccordionItem>
    </Accordion>,
  );
  await expect.element(screen.getByRole('heading', { level: 4, name: 'Timeouts' })).toBeVisible();
  await screen.getByRole('button', { name: 'Timeouts' }).click({ force: true });
  await expect
    .element(screen.getByRole('button', { name: 'Timeouts' }))
    .toHaveAttribute('aria-expanded', 'false');
});
