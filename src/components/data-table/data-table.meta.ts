import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'DataTable',
  slug: 'data-table',
  category: 'data-display',
  status: 'stable',
  description: 'A table of records people sort, select and open.',
  whenToUse: ['The list page of a collection: runs, flows, monitors, API keys, members.'],
  whenNotToUse: [
    { text: 'A small, static table people only read.', use: 'table' },
    { text: 'Attributes of one object.', use: 'description-list' },
  ],
  exports: ['DataTable'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'open-row', title: 'Opening a row in a sheet' },
    { file: 'link-rows', title: 'Opening a row as a page' },
    { file: 'selection', title: 'Selection and bulk actions' },
    { file: 'states', title: 'Loading and empty' },
    { file: 'worst-case', title: 'Long values' },
  ],
  accessibility: [
    'Sortable headers are buttons; the column announces its sort with aria-sort. Columns that cannot be sorted have neither.',
    'The first cell names the row. With onRowOpen it is a button, so rows open from the keyboard; the rest of the row opens on click too. With rowHref it is a real link, so middle-click and open in a new tab work. A first cell that already holds a link or button is not wrapped.',
    'The open row (activeRowId) has an accent bar and aria-current; checked rows are tinted. Selection is carried by the checkboxes, not by aria-selected.',
    'Row checkboxes are labelled with the row (rowLabel); the header checkbox selects all and shows a mixed state.',
    'A status region announces how many rows are selected, starting with the first. Clearing the selection moves focus to the select-all checkbox.',
    'While loading, the table is marked busy and the placeholder rows are hidden from screen readers.',
  ],
  content: [
    'Column headers are short nouns. Put units in the header or in each cell, not both.',
    'Show an empty state that says what is missing and what to do: "No runs yet. Run the flow to see results here."',
  ],
  related: ['table', 'pagination', 'sheet', 'empty-state'],
  since: '1.0.0',
});
