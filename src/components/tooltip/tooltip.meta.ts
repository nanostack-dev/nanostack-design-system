import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Tooltip',
  slug: 'tooltip',
  category: 'overlays',
  status: 'stable',
  description: 'A short label that appears on hover and focus.',
  whenToUse: [
    'Naming an icon button, with its shortcut.',
    'Showing the full value of truncated text.',
  ],
  whenNotToUse: [
    { text: 'Information people need to complete a task: put it on the page.' },
    { text: 'Anything with a link or a button inside.', use: 'popover' },
  ],
  exports: ['Tooltip'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'toolbar', title: 'In a toolbar' },
  ],
  accessibility: [
    'Shows on keyboard focus as well as hover, and hides on Escape.',
    'The text describes the trigger for screen readers. An icon button still needs its own label.',
    'Never put essential information only in a tooltip: touch screens have no hover.',
  ],
  content: ['A few words, sentence case, no full stop.'],
  related: ['button', 'popover', 'kbd'],
  since: '1.0.0',
  baseUi: 'tooltip',
});
