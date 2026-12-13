import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Kbd',
  slug: 'kbd',
  category: 'typography',
  status: 'stable',
  description: 'A keyboard shortcut shown as key caps.',
  whenToUse: ['Next to a menu item, a tooltip or a hint that has a shortcut.'],
  whenNotToUse: [{ text: 'Code or a value people type.', use: 'code' }],
  exports: ['Kbd'],
  examples: [{ file: 'default', title: 'Default' }],
  accessibility: [
    'The key caps are hidden from screen readers; the shortcut is read once from `label`.',
    'Give a spoken label for symbols: "Command K", not "⌘ K".',
  ],
  related: ['code', 'tooltip'],
  since: '1.0.0',
});
