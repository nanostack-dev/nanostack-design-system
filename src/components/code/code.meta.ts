import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Code',
  slug: 'code',
  category: 'typography',
  status: 'stable',
  description: 'Inline code for identifiers, paths and values inside a sentence.',
  whenToUse: ['A field name, an event name, a header or a command mentioned in running text.'],
  whenNotToUse: [
    { text: 'Several lines of code, or anything people copy.', use: 'code-block' },
    { text: 'A keyboard shortcut.', use: 'kbd' },
  ],
  exports: ['Code'],
  examples: [{ file: 'default', title: 'Default' }],
  accessibility: [
    'Screen readers read the text as written; spell out symbols that matter in the surrounding sentence.',
  ],
  related: ['code-block', 'kbd', 'text'],
  since: '1.0.0',
});
