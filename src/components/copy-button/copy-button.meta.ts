import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'CopyButton',
  slug: 'copy-button',
  category: 'actions',
  status: 'stable',
  description: 'An icon button that copies a value to the clipboard and confirms it.',
  whenToUse: [
    'A value people paste elsewhere: a webhook URL, an API key prefix, a run id, a cURL command.',
    'Inside a code block, a table cell or next to a read-only input.',
  ],
  whenNotToUse: [
    { text: 'Copying a whole code sample with a title.', use: 'code-block' },
    { text: 'Any other action: use a button with a verb.', use: 'button' },
  ],
  exports: ['CopyButton'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'variants', title: 'Variants and sizes' },
    { file: 'inline', title: 'Next to a value' },
  ],
  accessibility: [
    'A native button named by `label`; Enter and Space copy.',
    'The icon changes to a check for 2 seconds, and a polite live region announces "Copied".',
    'The name stays the same while copied, so focus and speech do not jump.',
  ],
  content: [
    'Name what is copied when more than one button is on screen: "Copy webhook URL", not "Copy".',
  ],
  related: ['code-block', 'button', 'input'],
  since: '1.0.0',
});
