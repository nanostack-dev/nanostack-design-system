import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Input',
  slug: 'input',
  category: 'forms',
  status: 'beta',
  description: 'A single-line text input with optional leading and trailing content.',
  whenToUse: ['Names, URLs, emails, short values and search.'],
  whenNotToUse: [
    { text: 'Several lines of text or JSON.', use: 'textarea' },
    { text: 'Choosing from a known list.', use: 'select' },
    { text: 'Choosing from a long or searchable list.', use: 'combobox' },
  ],
  exports: ['Input'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'adornments', title: 'Leading and trailing' },
    { file: 'sizes', title: 'Sizes and width' },
    { file: 'worst-case', title: 'Long values' },
  ],
  accessibility: [
    'Takes its name from the surrounding Field. An Input outside a Field needs `aria-label`.',
    'Leading icons are hidden from screen readers; leading text such as https:// is read.',
    'Focus shows on any focus, not only keyboard focus, because text entry needs a visible caret area.',
  ],
  content: [
    'Placeholders show an example value ("https://hooks.acme.dev"), never the label or an instruction.',
  ],
  related: ['field', 'textarea', 'select'],
  since: '1.0.0',
  baseUi: 'input',
});
