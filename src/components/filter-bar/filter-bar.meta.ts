import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'FilterBar',
  slug: 'filter-bar',
  category: 'app-structure',
  status: 'stable',
  description: 'The row of search, filters and view options above a data table.',
  whenToUse: [
    'Above every DataTable that people narrow down: runs by status, flows by environment.',
  ],
  whenNotToUse: [
    { text: 'Navigation between views of an object.', use: 'tabs' },
    { text: 'The page title and its primary action.', use: 'page-header' },
  ],
  exports: ['FilterBar'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'worst-case', title: 'Many filters' },
  ],
  accessibility: [
    'The bar is a search landmark named by `label`.',
    'The search input is named by its placeholder text, so make it say what is searched.',
    'Filter triggers show their current value in their label ("Status: Failed") so the state is read aloud.',
  ],
  content: [
    'Filter buttons read "Status" when empty and "Status: Failed" when set. Use "Clear filters", never "Reset".',
  ],
  related: ['data-table', 'popover', 'segmented-control'],
  since: '1.0.0',
});
