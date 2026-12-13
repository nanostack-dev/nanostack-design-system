import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Text',
  slug: 'text',
  category: 'typography',
  status: 'stable',
  description: 'Body text with a size, colour role and weight from the type scale.',
  whenToUse: [
    'Every paragraph, description, label and value outside a component that sets its own text.',
  ],
  whenNotToUse: [
    { text: 'Titles of pages and sections.', use: 'heading' },
    { text: 'A code identifier inside a sentence.', use: 'code' },
  ],
  exports: ['Text'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'tones', title: 'Tones' },
    { file: 'sizes', title: 'Sizes and weights' },
    { file: 'nested', title: 'Nested text' },
    { file: 'worst-case', title: 'Long and unbroken text' },
  ],
  accessibility: [
    'Every tone meets 4.5:1 on the canvas and on surfaces, in every theme.',
    'Colour never carries meaning alone: pair a status tone with a word or an icon.',
    'Truncated text needs its full value somewhere: a title, a tooltip or a detail view.',
  ],
  content: ['Sentence case. Plain, specific words: what happened, what to do next.'],
  related: ['heading', 'code'],
  since: '1.0.0',
});
