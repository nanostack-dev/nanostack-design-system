import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Checkbox',
  slug: 'checkbox',
  category: 'forms',
  status: 'stable',
  description:
    'A box people tick to turn an option on, alone or as a list of choices in a CheckboxGroup.',
  whenToUse: [
    'Choosing any number of options from a short list, such as the events a webhook listens to.',
    'Agreeing to terms, or selecting rows in a table with a hidden label.',
  ],
  whenNotToUse: [
    { text: 'A setting that applies the moment it changes.', use: 'switch' },
    { text: 'Choosing exactly one option.', use: 'radio-group' },
    { text: 'Choosing from a long list.', use: 'combobox' },
  ],
  exports: ['Checkbox', 'CheckboxGroup'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'group', title: 'CheckboxGroup in a FieldGroup' },
    { file: 'select-all', title: 'Select all with a mixed state' },
    { file: 'states', title: 'Description, error, disabled and read-only' },
    { file: 'worst-case', title: 'Long labels' },
  ],
  accessibility: [
    'Space toggles the focused checkbox; Tab moves between checkboxes. Clicking the label toggles it too.',
    'The checkbox is named by its own label, so a Checkbox in a Field is named "I accept the terms", not by the Field label. The Field description and error are still connected.',
    'The description is the accessible description. A mixed box reports aria-checked="mixed".',
    'Inside a FieldGroup, the legend is read before each checkbox.',
    'A read-only checkbox stays in the Tab order and is announced as read-only (aria-readonly); Space and clicks do not change it. A disabled one is skipped by Tab.',
  ],
  content: [
    'Labels are short phrases that read true when ticked: "Email me when a run fails".',
    'Do not put a negative in the label ("Do not notify"); tick means on.',
  ],
  related: ['field', 'switch', 'radio-group'],
  since: '1.0.0',
  baseUi: 'checkbox',
});
