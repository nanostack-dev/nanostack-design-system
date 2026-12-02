import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import { DescriptionItem, DescriptionList } from '@nanostackorg/design-system';

test('renders a native description list with terms and values', async () => {
  const screen = await render(
    <DescriptionList>
      <DescriptionItem term="Environment">Production</DescriptionItem>
      <DescriptionItem term="Created">2 Dec 2026</DescriptionItem>
    </DescriptionList>,
  );
  const list = screen.container.querySelector('dl');
  expect(list).not.toBeNull();
  const terms = [...list!.querySelectorAll('dt')].map((node) => node.textContent);
  const values = [...list!.querySelectorAll('dd')].map((node) => node.textContent);
  expect(terms).toEqual(['Environment', 'Created']);
  expect(values).toEqual(['Production', '2 Dec 2026']);
  await expect.element(screen.getByText('Production')).toBeVisible();
});

test('shows an em dash for missing values', async () => {
  const screen = await render(
    <DescriptionList>
      <DescriptionItem term="Last error" />
      <DescriptionItem term="Owner">{null}</DescriptionItem>
      <DescriptionItem term="Notes">{''}</DescriptionItem>
    </DescriptionList>,
  );
  const values = [...screen.container.querySelectorAll('dd')];
  expect(values.map((node) => node.textContent)).toEqual(['—', '—', '—']);
  expect(values.every((node) => node.hasAttribute('data-empty'))).toBe(true);
});

test('keeps a zero value', async () => {
  const screen = await render(
    <DescriptionList>
      <DescriptionItem term="Failed runs">{0}</DescriptionItem>
    </DescriptionList>,
  );
  expect(screen.container.querySelector('dd')?.textContent).toBe('0');
});

test('layout reaches the element and every pair groups its term and value', async () => {
  const screen = await render(
    <DescriptionList layout="inline">
      <DescriptionItem term="Flow ID">flw_01HZX9K2M7Q4</DescriptionItem>
    </DescriptionList>,
  );
  expect(screen.container.querySelector('dl')?.getAttribute('data-layout')).toBe('inline');
  const item = screen.container.querySelector('.ns-description-item');
  expect(item?.querySelector('dt')).not.toBeNull();
  expect(item?.querySelector('dd')).not.toBeNull();
});
