import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Heading',
  slug: 'heading',
  category: 'typography',
  status: 'stable',
  description: 'A page or section title whose level keeps the document outline correct.',
  whenToUse: [
    'The title of a page (level 1, once per page), of a section (2) and of groups inside it (3, 4).',
  ],
  whenNotToUse: [
    { text: 'Bold text inside a paragraph.', use: 'text' },
    { text: 'The page title with actions and a description.', use: 'page-header' },
  ],
  exports: ['Heading'],
  examples: [
    { file: 'default', title: 'Levels' },
    { file: 'size', title: 'Level and size apart' },
  ],
  accessibility: [
    'Renders h1 to h4. Screen-reader users jump between headings, so never skip a level for looks; use size instead.',
    'One level 1 per page.',
  ],
  content: [
    'Sentence case, no full stop. Name the thing: "Recent runs", not "Here are your recent runs".',
  ],
  related: ['text', 'page-header'],
  since: '1.0.0',
});
