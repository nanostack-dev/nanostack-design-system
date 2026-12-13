import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Select',
  slug: 'select',
  category: 'forms',
  status: 'stable',
  description: 'A dropdown for choosing one value from a short, known list of options.',
  whenToUse: [
    'Environments, regions, roles, intervals and other lists of up to about fifteen options.',
  ],
  whenNotToUse: [
    { text: 'A long or searchable list such as workspaces or members.', use: 'combobox' },
    { text: 'Two to four options that people should compare at a glance.', use: 'radio-group' },
    { text: 'Switching a view or a range, such as 24h or 7d.', use: 'segmented-control' },
  ],
  exports: ['Select'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'rich', title: 'Icons and descriptions' },
    { file: 'groups', title: 'Groups' },
    { file: 'sizes', title: 'Sizes and width' },
    { file: 'states', title: 'Error and disabled' },
    { file: 'worst-case', title: 'Long labels and many options' },
  ],
  accessibility: [
    'The trigger is a button with the Field label as its name and the selected option as its value. A Select outside a Field needs `aria-label`.',
    'Enter, Space or Arrow Down opens the list; Arrow Up and Down move, Home and End jump, typing a letter jumps to a match, Enter selects and Escape closes.',
    'Options are exposed as a listbox; the selected option is marked and disabled options stay in the list but cannot be chosen.',
  ],
  content: [
    'Options are nouns in sentence case: "Production", "Europe (Frankfurt)".',
    'The placeholder is an instruction for the choice: "Choose an environment". Do not repeat the label.',
    'Descriptions say what changes with the option, in one short line.',
  ],
  related: ['field', 'combobox', 'radio-group', 'segmented-control'],
  since: '1.0.0',
  baseUi: 'select',
});
