import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Skeleton',
  slug: 'skeleton',
  category: 'feedback',
  status: 'stable',
  description: 'A placeholder shaped like the content that is loading, shown while data arrives.',
  whenToUse: [
    'A page, card or table whose layout is known before its data arrives: the runs table, a flow summary.',
    'A load that usually takes between 300 ms and a few seconds.',
  ],
  whenNotToUse: [
    { text: 'A button or a small inline action that is working.', use: 'button' },
    { text: 'A very short or unknown wait with no layout to mirror.', use: 'spinner' },
    { text: 'A task with measurable progress, such as an export.', use: 'progress' },
    { text: 'Content that loaded and is empty.', use: 'empty-state' },
  ],
  exports: ['Skeleton'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'shapes', title: 'Shapes' },
    {
      file: 'composition',
      title: 'A loading list',
      description:
        'The loading container sets aria-busy; the skeletons are hidden from screen readers.',
    },
    { file: 'worst-case', title: 'Many lines and narrow widths' },
  ],
  accessibility: [
    'Skeletons are `aria-hidden`: they announce nothing.',
    'Set `aria-busy="true"` on the container that is loading and remove it when the content arrives, so assistive technology waits for the real content.',
    'The shimmer is a transform animation; under reduced motion it stops and the placeholder stays still.',
  ],
  content: [
    'Match the real content: the same number of lines, rows and columns, so the layout does not jump when data arrives.',
  ],
  related: ['spinner', 'progress', 'empty-state'],
  since: '1.0.0',
});
