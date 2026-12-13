import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Progress',
  slug: 'progress',
  category: 'feedback',
  status: 'stable',
  description:
    'A bar that shows how far a long task has come, or that one is running when the total is unknown.',
  whenToUse: [
    'A task with a measurable end that takes more than a few seconds: importing runs, exporting a report.',
    'A task that runs for an unknown time, shown as an indeterminate bar.',
  ],
  whenNotToUse: [
    { text: 'A short wait with no measure, inside a button.', use: 'spinner' },
    { text: 'Content that will fill a known layout.', use: 'skeleton' },
    { text: 'A static ratio such as quota used; this is a measure, not a task.' },
  ],
  exports: ['Progress'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'tones', title: 'Tones and sizes' },
    { file: 'indeterminate', title: 'Unknown total' },
    { file: 'value-label', title: 'Custom value text' },
    { file: 'worst-case', title: 'Long labels and big numbers' },
  ],
  accessibility: [
    'Renders role `progressbar` with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`, named by the label.',
    'Screen readers read the same text as the visible value (`valueLabel`), such as "4,200 of 12,000 runs".',
    'An indeterminate bar omits `aria-valuenow`, so it is announced as busy without a number.',
    '`labelHidden` keeps the label for screen readers only.',
    'Under reduced motion the travelling bar becomes a still, faded bar.',
  ],
  content: [
    'Name the task with a verb in the present: "Importing runs", not "Progress".',
    'Say what is counted when the number is not a percentage: "4,200 of 12,000 runs".',
  ],
  related: ['spinner', 'skeleton', 'alert'],
  since: '1.0.0',
  baseUi: 'progress',
});
