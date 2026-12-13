import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Textarea',
  slug: 'textarea',
  category: 'forms',
  status: 'stable',
  description:
    'A multi-line text input that grows with its content, with a monospace option for JSON and headers.',
  whenToUse: ['Descriptions, notes, request bodies, JSON payloads and headers.'],
  whenNotToUse: [
    { text: 'A single line of text such as a name or a URL.', use: 'input' },
    { text: 'Choosing from a known list.', use: 'select' },
  ],
  exports: ['Textarea'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'mono', title: 'Monospace, for JSON' },
    { file: 'rows', title: 'Rows and growth' },
    { file: 'states', title: 'Error and disabled' },
    { file: 'worst-case', title: 'Long unbroken text' },
  ],
  accessibility: [
    'Takes its name, description and error from the surrounding Field. A Textarea outside a Field needs `aria-label`.',
    'Enter adds a new line; it never submits the form.',
    'Resizing is vertical only and works with the pointer; the field also grows as people type.',
  ],
  content: [
    'Placeholders show an example value, such as a sample JSON body, never the label or an instruction.',
  ],
  related: ['field', 'input'],
  since: '1.0.0',
  baseUi: 'input',
});
