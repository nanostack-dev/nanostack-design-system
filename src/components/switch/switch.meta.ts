import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Switch',
  slug: 'switch',
  category: 'forms',
  status: 'stable',
  description: 'A setting that is on or off and takes effect as soon as it changes.',
  whenToUse: ['Settings that apply immediately, such as pausing a monitor or enabling alerts.'],
  whenNotToUse: [
    { text: 'An option that is saved later with a form, or a choice in a list.', use: 'checkbox' },
    { text: 'Choosing between two named modes.', use: 'segmented-control' },
    { text: 'Choosing exactly one of several options.', use: 'radio-group' },
  ],
  exports: ['Switch'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'sizes', title: 'Sizes' },
    { file: 'states', title: 'Description, disabled and in a Field' },
    { file: 'worst-case', title: 'Long labels' },
  ],
  accessibility: [
    'Space toggles the focused switch; Tab moves between switches. Clicking the label toggles it too.',
    'The switch has role switch with its own label as its name and the description as its accessible description. In a Field, the Field description and error are connected as well.',
    'State is announced as on or off; do not repeat it in the label.',
  ],
  content: [
    'The label names the setting as a state that can be on: "Pause monitor", "Send alerts". Do not write "Enable" or "On/Off" in it.',
    'The description says what happens when the switch is on.',
  ],
  related: ['field', 'checkbox', 'segmented-control'],
  since: '1.0.0',
  baseUi: 'switch',
});
