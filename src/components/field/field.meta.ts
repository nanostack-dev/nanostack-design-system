import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Field',
  slug: 'field',
  category: 'forms',
  status: 'stable',
  description:
    'Labels a form control and shows its help text and error; FieldGroup labels a set of controls.',
  whenToUse: [
    'Around every Input, Textarea, Select, Combobox and single Switch or Checkbox in a form.',
  ],
  whenNotToUse: [
    { text: 'A whole form section with a title and explanation.', use: 'form-section' },
  ],
  exports: ['Field', 'FieldGroup'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'states', title: 'Description, optional, error and disabled' },
    { file: 'validation', title: 'Validation' },
    { file: 'group', title: 'FieldGroup' },
    { file: 'worst-case', title: 'Long label, help text and error' },
  ],
  accessibility: [
    'The label, the description and the error are connected to the control, so screen readers read them on focus.',
    'An error is announced when it appears and sets aria-invalid on the control.',
    'FieldGroup renders a fieldset and legend, so the legend is read before each control in it.',
  ],
  content: [
    'Labels are nouns in sentence case, without a colon: "Webhook URL".',
    'Descriptions say what the value does or which format it takes, not "Enter your …".',
    'Errors say what is wrong and how to fix it: "Enter a URL that starts with https://".',
  ],
  related: ['input', 'textarea', 'select', 'form-section'],
  since: '1.0.0',
  baseUi: 'field',
});
