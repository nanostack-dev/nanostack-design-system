import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Combobox',
  slug: 'combobox',
  category: 'forms',
  status: 'stable',
  description: 'A select with a search box, for choosing one value from a long list.',
  whenToUse: [
    'Workspaces, members, flows and other lists of more than about fifteen options.',
    'Lists loaded from a server as people type; pass the chosen record as `selectedOption` so its label survives a new search.',
  ],
  whenNotToUse: [
    { text: 'A short, fixed list such as environments or roles.', use: 'select' },
    { text: 'Free text with no list to choose from.', use: 'input' },
    { text: 'Running commands or jumping to a page.', use: 'command-palette' },
  ],
  exports: ['Combobox'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'rich', title: 'Icons and descriptions' },
    { file: 'async', title: 'Search on a server' },
    { file: 'states', title: 'Error and disabled' },
    { file: 'worst-case', title: 'Long labels and many options' },
  ],
  accessibility: [
    'The input is a combobox named by the Field label; the list is a listbox and the highlighted option is announced through aria-activedescendant.',
    'Typing filters the list. Arrow Down and Arrow Up move through the options, Enter selects, Escape closes and then clears the text.',
    'The caret button is a mouse convenience and is skipped by Tab; the keyboard opens the list from the input.',
    'When no option matches, the empty message is announced.',
  ],
  content: [
    'The placeholder says what people can search for: "Search workspaces".',
    'The empty message names the thing: "No workspaces match", not "No results".',
    'Labels are the names people type, so keep them short and put the extra detail in `description`.',
  ],
  related: ['field', 'select', 'command-palette'],
  since: '1.0.0',
  baseUi: 'combobox',
});
