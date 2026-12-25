import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Toast',
  slug: 'toast',
  category: 'feedback',
  status: 'stable',
  description: 'A brief message confirming something that just happened, shown with useToast.',
  whenToUse: [
    'Confirming an action that finished: "Run started", "Key revoked".',
    'Offering Undo after an action that can be reversed.',
    'Following a background task with promise(): loading, then success or failure.',
  ],
  whenNotToUse: [
    { text: 'An error people must act on, such as a form that failed to save.', use: 'alert' },
    { text: 'Anything people need later: toasts disappear.' },
  ],
  exports: ['useToast'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'tones', title: 'Tones' },
    { file: 'undo', title: 'With Undo' },
    { file: 'promise', title: 'Following a promise' },
  ],
  accessibility: [
    'Every toast is announced politely, critical ones too. Show an error that needs attention at once in an inline `Alert`.',
    'F6 moves focus into the toast region, where Tab reaches the action and the dismiss button. The dismiss button is exposed once the region is hovered or focused.',
    'Hovering or focusing the region pauses the timers.',
    'Toasts with an action stay at least 8 seconds. Never put the only way to do something in a toast.',
  ],
  content: [
    'Past tense, object first: "Flow duplicated", "Key revoked".',
    'Name the object in the description when several could be meant.',
  ],
  related: ['alert', 'confirm-dialog'],
  since: '1.0.0',
  baseUi: 'toast',
});
