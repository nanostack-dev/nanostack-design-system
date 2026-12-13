import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Pagination',
  slug: 'pagination',
  category: 'navigation',
  status: 'stable',
  description: 'Moves through a long list page by page, with a summary of what is shown.',
  whenToUse: [
    'Under a table of runs, webhooks or members that has more rows than one page holds.',
    'A list whose total is known: the summary reads "1–50 of 1,284".',
  ],
  whenNotToUse: [
    { text: 'A short list that fits on one page: show every row.' },
    { text: 'Switching between views of one object.', use: 'tabs' },
    { text: 'Narrowing a list: use a filter, then paginate the result.', use: 'filter-bar' },
  ],
  exports: ['Pagination'],
  examples: [
    { file: 'default', title: 'Default' },
    {
      file: 'page-count',
      title: 'Page count only',
      description: 'When the total is unknown, pass pageCount: the summary reads "Page 3 of 12".',
    },
    { file: 'worst-case', title: 'Large numbers and the first and last page' },
  ],
  accessibility: [
    'A nav landmark labelled "Pagination"; change the label when a view has two paginated lists.',
    'Previous page and Next page are real buttons. They are disabled on the first and last page.',
    'The summary is a polite live region, so a screen reader announces the new range after a page change.',
  ],
  content: [
    'The summary uses an en dash and grouped digits: "1–50 of 1,284".',
    'Do not add page numbers or a "Go to page" field; Previous and Next are enough for a list people filter.',
  ],
  related: ['table', 'filter-bar', 'tabs'],
  since: '1.0.0',
});
