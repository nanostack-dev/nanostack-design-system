import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'CommandPalette',
  slug: 'command-palette',
  category: 'overlays',
  status: 'alpha',
  description:
    'A keyboard-first search over the pages and actions of an app, opened with ⌘K or Ctrl+K.',
  whenToUse: [
    'Jumping to any page, flow or workspace without the sidebar.',
    'Running an action from anywhere: create a flow, invite a member, switch theme.',
  ],
  whenNotToUse: [
    { text: 'Choosing a value for a form field.', use: 'combobox' },
    { text: 'A handful of actions on one object.', use: 'menu' },
    { text: 'Searching the rows of one table.', use: 'filter-bar' },
  ],
  exports: ['CommandPalette'],
  examples: [
    { file: 'default', title: 'Default' },
    {
      file: 'worst-case',
      title: 'Long labels and many commands',
      description: 'Long names truncate, the results scroll and an empty group is hidden.',
    },
  ],
  accessibility: [
    'The palette is a modal dialog named "Command palette"; focus starts in the search box and returns to the trigger when it closes.',
    'The search box is a combobox over a listbox. The first match is always highlighted, so Enter runs it; Arrow Down and Arrow Up move, Escape closes.',
    'Each group is a labelled group of options. The footer, which lists the keys, describes the search box.',
    '⌘K on macOS and Ctrl+K elsewhere toggle the palette from anywhere in the page.',
  ],
  content: [
    'Commands start with a verb ("Create flow") and pages are nouns ("Monitors").',
    'Put the place or type in `hint` ("Settings"), not in the label.',
    'Add the words people may type in `keywords`: "token" finds "Create API key".',
  ],
  related: ['dialog', 'combobox', 'menu', 'kbd'],
  since: '1.0.0',
  baseUi: 'autocomplete',
});
