import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Popover',
  slug: 'popover',
  category: 'overlays',
  status: 'stable',
  description: 'A floating panel anchored to a trigger, for choosing or editing a value in place.',
  whenToUse: [
    'A filter, a date range or a small setting that people change without leaving the page.',
  ],
  whenNotToUse: [
    { text: 'A list of actions.', use: 'menu' },
    { text: 'A label for an icon button.', use: 'tooltip' },
    { text: 'A task that must finish before moving on.', use: 'dialog' },
  ],
  exports: ['Popover', 'PopoverClose'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'apply', title: 'With an Apply button' },
  ],
  accessibility: [
    'The trigger announces that it opens a dialog and whether it is expanded.',
    'Focus moves into the popover on open and back to the trigger on close. Escape and a click outside close it.',
  ],
  related: ['menu', 'tooltip', 'dialog'],
  since: '1.0.0',
  baseUi: 'popover',
});
