import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Badge',
  slug: 'badge',
  category: 'feedback',
  status: 'beta',
  description: 'A short, non-interactive label for a status or a category.',
  whenToUse: [
    'The status of an object (Active, Paused, Failing).',
    'A count or a short category next to a title.',
  ],
  whenNotToUse: [
    { text: 'Something people click to filter or remove.', use: 'button' },
    { text: 'A message that needs a sentence.', use: 'alert' },
  ],
  exports: ['Badge'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'tones', title: 'Tones' },
    { file: 'variants', title: 'Variants and sizes' },
    { file: 'worst-case', title: 'Long labels' },
  ],
  accessibility: [
    'Not focusable and not interactive.',
    'The label carries the meaning; the colour and the dot only reinforce it.',
  ],
  content: ['One or two words, sentence case. Use the same word for the same status everywhere.'],
  related: ['text', 'alert'],
  since: '1.0.0',
});
