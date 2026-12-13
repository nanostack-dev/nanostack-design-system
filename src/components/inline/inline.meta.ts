import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Inline',
  slug: 'inline',
  category: 'layout',
  status: 'stable',
  description: 'Places children in a row with even gaps and wraps them when space runs out.',
  whenToUse: [
    'Button groups, badges, filter chips, a title next to its status.',
    'A header with content at both ends: justify="between".',
  ],
  whenNotToUse: [
    { text: 'Placing items in a column.', use: 'stack' },
    { text: 'A grid of cards.', use: 'grid' },
  ],
  exports: ['Inline'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'between', title: 'Both ends' },
  ],
  accessibility: [
    'Adds no semantics. Reading order follows source order, so keep the visual and source order the same.',
  ],
  related: ['stack', 'grid'],
  since: '1.0.0',
});
