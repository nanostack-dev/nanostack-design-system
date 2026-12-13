import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Divider',
  slug: 'divider',
  category: 'layout',
  status: 'stable',
  description: 'A thin line that separates groups of content inside a surface.',
  whenToUse: ['Separating sections of a card, a menu or a form when spacing alone is not enough.'],
  whenNotToUse: [
    {
      text: 'Separating every item of a list: use spacing, or the list or table component borders.',
    },
  ],
  exports: ['Divider'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'vertical', title: 'Vertical' },
  ],
  accessibility: [
    'Renders role separator with its orientation, so screen readers can skip between groups.',
  ],
  related: ['stack'],
  since: '1.0.0',
  baseUi: 'separator',
});
