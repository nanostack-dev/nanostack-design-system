import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'RadioGroup',
  slug: 'radio-group',
  category: 'forms',
  status: 'stable',
  description: 'A set of options where exactly one is chosen, as a list or as selectable cards.',
  whenToUse: [
    'Two to five options that people should compare at a glance, such as a plan or a retry policy.',
    'Choices that need a description, using the card variant.',
  ],
  whenNotToUse: [
    { text: 'More than about five options.', use: 'select' },
    { text: 'Any number of options.', use: 'checkbox' },
    { text: 'Switching a view mode or a time range.', use: 'segmented-control' },
  ],
  exports: ['RadioGroup', 'Radio'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'cards', title: 'Card variant' },
    { file: 'horizontal', title: 'Horizontal' },
    { file: 'states', title: 'Error and disabled' },
    { file: 'worst-case', title: 'Long labels' },
  ],
  accessibility: [
    'The group is a radiogroup named by the Field label or the FieldGroup legend; a group outside both needs `aria-label`.',
    'Tab moves into the group, to the selected option or the first one. Arrow keys move and select the next option; Space selects the focused one.',
    'Each radio is named by its own label and described by its description. Disabled options are skipped by the arrow keys.',
  ],
  content: [
    'Options are short nouns or phrases in sentence case: "Production", "Retry failed steps".',
    'Preselect the safest or most common option, so the group is never empty.',
  ],
  related: ['field', 'select', 'checkbox', 'segmented-control'],
  since: '1.0.0',
  baseUi: 'radio',
});
