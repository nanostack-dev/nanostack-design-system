import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'ConfirmDialog',
  slug: 'confirm-dialog',
  category: 'overlays',
  status: 'stable',
  description: 'Asks for confirmation before a destructive or irreversible action.',
  whenToUse: ['Deleting, revoking, resetting or publishing something that cannot be taken back.'],
  whenNotToUse: [
    { text: 'Actions that can be undone: do them and offer Undo in a toast.' },
    { text: 'A task that needs input.', use: 'dialog' },
  ],
  exports: ['ConfirmDialog'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'type-to-confirm', title: 'Type to confirm' },
    { file: 'async', title: 'Waiting for the action' },
  ],
  accessibility: [
    'Renders an alertdialog: screen readers announce the title and the description on open.',
    'Focus starts on Cancel, so Enter never confirms by accident. Escape cancels.',
    'Clicks outside do not close it.',
  ],
  content: [
    'The title is a question naming the object: "Delete Checkout webhook?"',
    'The description says what will be lost and whether it can be undone.',
    'The button repeats the verb: "Delete flow". Never "Yes" or "OK".',
  ],
  related: ['dialog', 'button'],
  since: '1.0.0',
  baseUi: 'alert-dialog',
});
