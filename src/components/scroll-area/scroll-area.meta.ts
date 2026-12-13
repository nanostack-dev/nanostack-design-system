import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'ScrollArea',
  slug: 'scroll-area',
  category: 'layout',
  status: 'stable',
  description: 'A scroll container with thin overlay scrollbars and a keyboard-reachable viewport.',
  whenToUse: [
    'A bounded region inside a page: a run log, a list of steps in a panel, a wide response preview.',
    'Scrolling that must look the same in every browser and theme.',
  ],
  whenNotToUse: [
    { text: 'The page itself: let the document scroll.' },
    { text: 'Multi-line code with a title and a copy button.', use: 'code-block' },
    { text: 'Long lists of rows with columns.', use: 'table' },
  ],
  exports: ['ScrollArea'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'orientations', title: 'Horizontal and both' },
  ],
  accessibility: [
    'When the content overflows, the viewport becomes a labelled region and joins the Tab order, so keyboard users can scroll it with the arrow keys, Page Up and Page Down.',
    'When nothing overflows, the viewport is not focusable and adds no tab stop.',
    'The scrollbars are decorative overlays; native wheel, touch and keyboard scrolling are unchanged.',
  ],
  content: ['The label names the content, not the widget: "Run log", not "Scroll area".'],
  related: ['code-block', 'table', 'box'],
  since: '1.0.0',
  baseUi: 'scroll-area',
});
