import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Accordion',
  slug: 'accordion',
  category: 'data-display',
  status: 'stable',
  description:
    'A stack of titled sections whose content people open and close, one at a time or several together.',
  whenToUse: [
    'Secondary detail that most people skip: advanced settings, request headers, step output.',
    'A long list of questions or settings groups where showing everything would bury the page.',
  ],
  whenNotToUse: [
    { text: 'Switching between sibling views of one object.', use: 'tabs' },
    { text: 'Content people need on every visit; show it.' },
    { text: 'The steps of a form; show them in order on the page.' },
    { text: 'A single section that hides one line of text.', use: 'popover' },
  ],
  exports: ['Accordion', 'AccordionItem'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'multiple', title: 'Several open at once' },
    { file: 'controlled', title: 'Controlled' },
    { file: 'descriptions', title: 'With descriptions and a disabled item' },
    { file: 'worst-case', title: 'Long titles and tall content' },
  ],
  accessibility: [
    'Each title is a heading containing a button; the button carries `aria-expanded` and `aria-controls` for its panel.',
    'Enter and Space toggle the focused item. Tab moves between titles and into open panels; there is no roving arrow-key focus.',
    'The chevron is decorative; the open state is read from `aria-expanded`.',
    'A disabled item stays focusable so people can find it, is announced as disabled (`aria-disabled`) and does not toggle.',
    'The panel height animates under normal motion and snaps under reduced motion, because the duration tokens go to zero.',
  ],
  content: [
    'Titles name what is inside: "Request headers", not "More". One to five words, sentence case.',
  ],
  related: ['tabs', 'card', 'description-list'],
  since: '1.0.0',
  baseUi: 'accordion',
});
