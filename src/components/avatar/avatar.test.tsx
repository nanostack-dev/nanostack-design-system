import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import { Avatar, AvatarGroup } from '@nanostackorg/design-system';

test('is an image named by the full name, with initials hidden', async () => {
  const screen = await render(<Avatar name="Maya Okafor" />);
  await expect.element(screen.getByRole('img', { name: 'Maya Okafor' })).toBeVisible();
  const initials = screen.container.querySelector('.ns-avatar-fallback');
  expect(initials?.textContent).toBe('MO');
  expect(initials?.getAttribute('aria-hidden')).toBe('true');
});

test('derives initials for one word, many words and empty names', async () => {
  const screen = await render(
    <>
      <Avatar name="Acme" />
      <Avatar name="Jean Luc Picard" />
      <Avatar name="" />
    </>,
  );
  const texts = [...screen.container.querySelectorAll('.ns-avatar-fallback')].map(
    (node) => node.textContent,
  );
  expect(texts).toEqual(['AC', 'JP', '?']);
});

test('the colour depends only on the name', async () => {
  const screen = await render(
    <>
      <Avatar name="Maya Okafor" />
      <Avatar name="maya okafor" />
      <Avatar name="Tomás Ibarra" />
    </>,
  );
  const colours = [...screen.container.querySelectorAll('.ns-avatar')].map((node) =>
    node.getAttribute('data-colour'),
  );
  expect(colours[0]).toBe(colours[1]);
  expect(Number(colours[0])).toBeGreaterThanOrEqual(1);
  expect(Number(colours[0])).toBeLessThanOrEqual(6);
});

test('decorative hides the avatar from assistive technology', async () => {
  const screen = await render(<Avatar name="Maya Okafor" decorative />);
  expect(screen.container.querySelector('.ns-avatar')?.getAttribute('aria-hidden')).toBe('true');
  expect(screen.container.querySelector('[role="img"]')).toBeNull();
});

test('group shows max avatars and an accessibly named overflow count', async () => {
  const screen = await render(
    <AvatarGroup label="Workspace members" max={2} size="sm">
      <Avatar name="Maya Okafor" />
      <Avatar name="Tomás Ibarra" />
      <Avatar name="Priya Raman" />
      <Avatar name="Jonas Weber" />
      <Avatar name="Lea Fontaine" />
    </AvatarGroup>,
  );
  await expect.element(screen.getByRole('group', { name: 'Workspace members' })).toBeVisible();
  await expect.element(screen.getByRole('img', { name: 'Maya Okafor' })).toBeVisible();
  await expect.element(screen.getByRole('img', { name: 'Tomás Ibarra' })).toBeVisible();
  expect(screen.container.textContent).not.toContain('Priya');
  await expect.element(screen.getByRole('img', { name: '3 more' })).toHaveTextContent('+3');
  expect(screen.container.querySelector('.ns-avatar')?.getAttribute('data-size')).toBe('sm');
});

test('group without overflow shows no count', async () => {
  const screen = await render(
    <AvatarGroup label="Owners">
      <Avatar name="Maya Okafor" />
      <Avatar name="Tomás Ibarra" />
    </AvatarGroup>,
  );
  expect(screen.container.querySelector('.ns-avatar-overflow')).toBeNull();
});
