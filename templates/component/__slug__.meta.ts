import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: '__Name__',
  slug: '__slug__',
  category: '__category__',
  status: 'alpha',
  description: 'One sentence: what it is and what it is for.',
  whenToUse: ['The job it does, in product terms.'],
  whenNotToUse: [{ text: 'A job that looks similar but belongs to another component.' }],
  exports: ['__Name__'],
  examples: [{ file: 'default', title: 'Default' }],
  accessibility: ['Keyboard: which keys do what.', 'Screen readers: role, name and state.'],
  since: '1.0.0',
});
