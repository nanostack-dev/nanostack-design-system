import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Sheet',
  slug: 'sheet',
  category: 'overlays',
  status: 'stable',
  description:
    'A side panel that slides in to inspect or quickly edit a row without leaving the list.',
  whenToUse: [
    'Inspecting a row of a list: a run, a webhook delivery, a member. Keep the open row in the URL.',
    'A quick edit of one row where the list stays in view.',
    'A non-modal panel next to a list people keep scanning (`modal={false}`).',
  ],
  whenNotToUse: [
    { text: 'A short task of up to three fields.', use: 'dialog' },
    { text: 'Creating an object, or editing one with several sections: give it a page.' },
    { text: 'Confirming a destructive action.', use: 'confirm-dialog' },
    { text: 'A small choice next to its control.', use: 'popover' },
  ],
  exports: ['Sheet'],
  examples: [
    { file: 'default', title: 'Default' },
    {
      file: 'row',
      title: 'Inspect a row',
      description: 'The open row lives in the URL: control the sheet with open and onOpenChange.',
    },
    {
      file: 'non-modal',
      title: 'Non-modal',
      description: 'The list stays usable; opening another row replaces the content.',
    },
    { file: 'sizes', title: 'Sizes' },
    {
      file: 'full-bleed',
      title: 'Full-bleed list',
      description: 'padding="none": the rows and their dividers reach both edges of the sheet.',
    },
    { file: 'worst-case', title: 'Long content' },
  ],
  accessibility: [
    'A modal sheet traps focus, dims and locks the page behind it, and returns focus to the trigger on close.',
    'Escape and the Close button close it. The title names the sheet and the description describes it.',
    'A non-modal sheet leaves the page interactive and does not close on a click outside; Escape still closes it.',
    'Keep a focusable control in a long body, or the body is the only thing to scroll with the keyboard.',
  ],
  content: [
    'The title names the row: "Run 2f9a41", "Maya Okafor". Put the status in the description.',
    'The footer has one primary action. A read-only sheet needs no footer: the close button is enough.',
  ],
  related: ['dialog', 'popover', 'confirm-dialog', 'tabs'],
  since: '1.0.0',
  baseUi: 'dialog',
});
