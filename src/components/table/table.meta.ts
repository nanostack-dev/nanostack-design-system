import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Table',
  slug: 'table',
  category: 'data-display',
  status: 'stable',
  description: 'A semantic table for a small, static set of rows.',
  whenToUse: [
    'Up to about twenty rows that people read and compare: response headers, plan limits, the steps of a run.',
  ],
  whenNotToUse: [
    { text: 'Rows people sort, select or open.', use: 'data-table' },
    { text: 'Attributes of one object.', use: 'description-list' },
    { text: 'Layout.', use: 'grid' },
  ],
  exports: [
    'Table',
    'TableHeader',
    'TableBody',
    'TableFooter',
    'TableRow',
    'TableHead',
    'TableCell',
  ],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'footer', title: 'With totals' },
    { file: 'worst-case', title: 'Long values' },
  ],
  accessibility: [
    'Every table has a caption, visible or not, so screen readers can name it.',
    'Header cells have a scope; use scope="row" for the cell that names its row.',
    'A highlighted row (selected) changes only its background; a plain table has no selection semantics, so carry the state in a checkbox or text in the row.',
    'Identifiers and numbers stay on one line and the table scrolls sideways in its frame.',
  ],
  content: [
    'Column headers are short nouns in sentence case. Units go in the header ("Duration (ms)") or in every cell, not both.',
  ],
  related: ['data-table', 'description-list'],
  since: '1.0.0',
});
