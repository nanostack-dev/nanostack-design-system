import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Alert',
  slug: 'alert',
  category: 'feedback',
  status: 'stable',
  description: 'An inline message about the page or a section of it, with an optional action.',
  whenToUse: [
    'A state the person should know about while they work: a paused monitor, an expiring API key, a failed import.',
    'A message that stays until the situation changes or the person dismisses it.',
  ],
  whenNotToUse: [
    { text: 'Confirming an action that just succeeded, then going away.', use: 'toast' },
    { text: 'A short status next to a title.', use: 'badge' },
    { text: 'A form field that failed validation.', use: 'field' },
    { text: 'An empty list or a failed load that replaces the content.', use: 'empty-state' },
  ],
  exports: ['Alert'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'tones', title: 'Tones' },
    { file: 'actions', title: 'With an action and dismiss' },
    { file: 'live', title: 'Announcing after an action' },
    { file: 'worst-case', title: 'Long text' },
  ],
  accessibility: [
    'By default the alert has role `status`: a polite live region that does not interrupt.',
    'Set `live="assertive"` (role `alert`) only for a critical or warning message that appears after the person acts; an alert present at page load is read in order with the page.',
    '`live="off"` renders a plain group of text with no live role.',
    'The icon is decorative; the title carries the meaning, so the tone is never colour alone.',
    'The close button is named "Dismiss" and is reached with Tab; Enter and Space activate it.',
  ],
  content: [
    'Title in one line, sentence case, no full stop: "Monitor paused".',
    'The description says what happened and what to do next, in one or two sentences.',
    'The action names a verb and its object: "Resume monitor", "Rotate key".',
  ],
  related: ['toast', 'badge', 'empty-state', 'button'],
  since: '1.0.0',
});
