import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Stat',
  slug: 'stat',
  category: 'data-display',
  status: 'stable',
  description: 'A key figure with its label and, optionally, its change over a period.',
  whenToUse: [
    'The two to four numbers at the top of an overview: success rate, p95 duration, runs today.',
  ],
  whenNotToUse: [
    { text: 'Several attributes of one object.', use: 'description-list' },
    { text: 'A number inside a table.', use: 'table' },
  ],
  exports: ['Stat'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'row', title: 'A row of stats' },
    { file: 'worst-case', title: 'Large numbers and missing data' },
  ],
  accessibility: [
    'Renders a description list, so the label and the value are read together.',
    'The trend colour is backed by the sign in `change`; never show a change by colour alone.',
  ],
  content: ['Format numbers before passing them: units, separators and a sign on changes.'],
  related: ['card', 'description-list'],
  since: '1.0.0',
});
