import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Stack',
  slug: 'stack',
  category: 'layout',
  status: 'stable',
  description: 'Places children in a column with even gaps from the spacing scale.',
  whenToUse: ['Spacing the sections of a page, the fields of a form, the items of a card.'],
  whenNotToUse: [
    { text: 'Placing items in a row.', use: 'inline' },
    { text: 'Columns of equal width.', use: 'grid' },
  ],
  exports: ['Stack'],
  examples: [
    { file: 'default', title: 'Default' },
    {
      file: 'nesting',
      title: 'Nested gaps',
      description: 'Wider gaps between groups, tighter gaps inside them.',
    },
  ],
  accessibility: [
    'Adds no semantics. Use as="ul" or as="ol" for a list of items, with each child an li.',
  ],
  related: ['inline', 'grid', 'box'],
  since: '1.0.0',
});
