import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Grid',
  slug: 'grid',
  category: 'layout',
  status: 'stable',
  description: 'Lays children out in equal columns that collapse on narrow screens.',
  whenToUse: ['Rows of metrics, cards, form fields side by side.'],
  whenNotToUse: [
    { text: 'Tabular data people compare across rows.', use: 'table' },
    { text: 'Items of different widths in a row.', use: 'inline' },
  ],
  exports: ['Grid'],
  examples: [
    {
      file: 'default',
      title: 'Fit columns',
      description: 'As many columns as fit, each at least 240 px.',
    },
    {
      file: 'fixed',
      title: 'Fixed columns',
      description: 'Fixed columns become one column below 640 px.',
    },
  ],
  accessibility: ['Adds no semantics. Visual order is source order: never reorder cells with CSS.'],
  related: ['stack', 'inline', 'card'],
  since: '1.0.0',
});
