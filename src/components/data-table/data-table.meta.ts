import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'DataTable',
  slug: 'data-table',
  category: 'data-display',
  status: 'beta',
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
    { file: 'selection', title: 'Selection and bulk actions' },
    { file: 'states', title: 'Loading and empty' },
    { file: 'worst-case', title: 'Long values' },
  ],
  accessibility: [
    'Sortable headers are buttons; the column announces its sort with aria-sort.',
    'The first cell names the row. With onRowOpen it is a button, so rows open from the keyboard; the rest of the row opens on click too.',
    'Row checkboxes are labelled with the row (rowLabel); the header checkbox selects all and shows a mixed state.',
    'The selection bar announces how many rows are selected.',
    'While loading, the table is marked busy and the placeholder rows are hidden from screen readers.',
  ],
  content: [
    'Column headers are short nouns. Put units in the header or in each cell, not both.',
    'Show an empty state that says what is missing and what to do: "No runs yet. Run the flow to see results here."',
  ],
  related: ['table', 'pagination', 'sheet', 'empty-state'],
  since: '1.0.0',
});
