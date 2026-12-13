import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'SegmentedControl',
  slug: 'segmented-control',
  category: 'forms',
  status: 'stable',
  description:
    'A compact control for switching a view or a range in place, with one segment always selected.',
  whenToUse: [
    'Switching how the same data is shown: Table or Board, List or Graph.',
    'Choosing a time range: 24h, 7d, 30d.',
  ],
  whenNotToUse: [
    { text: 'Moving between sections or pages of an object.', use: 'tabs' },
    { text: 'A choice saved with a form, or more than five options.', use: 'select' },
    { text: 'A single setting that is on or off.', use: 'switch' },
  ],
  exports: ['SegmentedControl'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'icons', title: 'Icons' },
    { file: 'sizes', title: 'Sizes and width' },
    { file: 'states', title: 'Disabled' },
    { file: 'worst-case', title: 'Long labels' },
  ],
  accessibility: [
    'The control is a group named by `label`; each segment is a toggle button that reports whether it is pressed.',
    'Tab moves into the group once. Arrow keys move focus between segments; Space or Enter selects the focused one.',
    'Icon-only segments are named by their `label` and show it as a tooltip.',
    'A segment with an `aria-label` is named by it instead of its visible text and shows it as a tooltip: "24h" is read as "Last 24 hours".',
  ],
  content: [
    'Segments are one or two words: "Table", "Board", "24h".',
    'Spell out an abbreviated segment in its `aria-label` ("Last 24 hours" for "24h"). The spoken name should say the same thing as the visible text, so people who use speech input can still name it.',
    'Two to five segments. Past that, use a Select.',
  ],
  related: ['tabs', 'select', 'radio-group', 'switch'],
  since: '1.0.0',
  baseUi: 'toggle-group',
});
