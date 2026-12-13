import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Dialog',
  slug: 'dialog',
  category: 'overlays',
  status: 'stable',
  description: 'A modal window for a short task that must finish before people move on.',
  whenToUse: [
    'A short task of up to three fields: create an API key, invite a member, rename.',
    'Showing a result people must read once, such as a new secret.',
  ],
  whenNotToUse: [
    { text: 'Creating something with sections or more than three fields: give it a page.' },
    { text: 'Confirming a destructive action.', use: 'confirm-dialog' },
    { text: 'Inspecting a row without leaving the list.', use: 'sheet' },
    { text: 'Choosing a value in place.', use: 'popover' },
  ],
  exports: ['Dialog', 'DialogClose'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'form', title: 'A short form' },
    { file: 'controlled', title: 'Controlled' },
    { file: 'sizes', title: 'Sizes' },
    { file: 'worst-case', title: 'Long content' },
  ],
  accessibility: [
    'Focus moves into the dialog on open, stays inside while it is open, and returns to the trigger on close.',
    'Escape closes it. The title names the dialog and the description describes it.',
    'The page behind is inert and does not scroll.',
  ],
  content: [
    'The title is the task as a verb phrase: "Create API key", not "API key creation".',
    'The primary button repeats the verb of the title: "Create key". Never "OK" or "Submit".',
  ],
  related: ['confirm-dialog', 'sheet', 'popover'],
  since: '1.0.0',
  baseUi: 'dialog',
});
