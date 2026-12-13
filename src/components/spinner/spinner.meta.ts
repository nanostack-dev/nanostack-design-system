import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Spinner',
  slug: 'spinner',
  category: 'feedback',
  status: 'stable',
  description: 'A turning ring that shows a short wait of unknown length.',
  whenToUse: [
    'An action takes up to a few seconds and you cannot show progress.',
    'Inside a control that is busy, such as a loading button or a refreshing table header.',
  ],
  whenNotToUse: [
    {
      text: 'Loading the content of a page or a card: show the shape of the content.',
      use: 'skeleton',
    },
    { text: 'Work with a known length, such as an upload.', use: 'progress' },
  ],
  exports: ['Spinner'],
  examples: [
    { file: 'default', title: 'Default' },
    {
      file: 'sizes',
      title: 'Sizes',
      description: 'The spinner inherits the text colour around it.',
    },
  ],
  accessibility: [
    'Has role status and the label "Loading", so screen readers announce it once.',
    'Pass a specific label ("Loading runs") when several things load at once.',
    'Pass an empty label when the parent already announces the busy state.',
    'Keeps turning, slower, when the user asks for reduced motion.',
  ],
  related: ['skeleton', 'progress', 'button'],
  since: '1.0.0',
});
