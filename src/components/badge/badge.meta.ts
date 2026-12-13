import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Badge',
  slug: 'badge',
  category: 'feedback',
  status: 'stable',
  description: 'A short, non-interactive label for a status or a category.',
  whenToUse: [
    'A state that needs attention or can change (Failing, Paused, Syncing 3).',
    'A count or a short category next to a title.',
  ],
  whenNotToUse: [
    { text: 'Something people click to filter or remove.', use: 'button' },
    { text: 'A message that needs a sentence.', use: 'alert' },
    {
      text: 'A permanent state (Active, Live, Verified) or a final result (a run that passed): write it as text or leave it out.',
    },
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
