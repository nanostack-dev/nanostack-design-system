import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Card',
  slug: 'card',
  category: 'data-display',
  status: 'stable',
  description:
    'A soft-shadowed surface that groups related content, with an optional header, footer and link.',
  whenToUse: [
    'A group of related facts or controls on a page: Environment details, Signing secret, Recent runs.',
    'A tile in a grid that leads to a detail page, with `href`: each flow, monitor or workspace.',
    'A table or list that needs a titled frame: use `padding="none"` so it reaches the edges.',
  ],
  whenNotToUse: [
    { text: 'Content that needs no frame; use the page itself and a heading.' },
    { text: 'Content that interrupts the page.', use: 'dialog' },
    { text: 'A message about the page.', use: 'alert' },
    {
      text: 'A nested card inside a card; use a divider or a description list.',
      use: 'description-list',
    },
  ],
  exports: ['Card'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'padding', title: 'Padding' },
    { file: 'actions-footer', title: 'Actions and footer' },
    {
      file: 'link',
      title: 'Card as a link',
      description: 'Titles are the link text; the whole card is the target, with one tab stop.',
    },
    { file: 'full-bleed', title: 'Full-bleed content' },
    { file: 'worst-case', title: 'Long text and unbroken strings' },
  ],
  accessibility: [
    'A `section` or `article` card is named by its title through `aria-labelledby`; a `div` card has no role.',
    'The title is a real heading; set `headingLevel` one below the surrounding heading.',
    'A link card has exactly one link, the title, stretched over the card: one tab stop, announced with the title text, and the focus ring draws around the whole card.',
    'Controls in `actions` stay separately focusable and clickable above the link.',
    'The hover lift is decoration only; it never carries information.',
  ],
  content: [
    'Title in one to three words, sentence case: "Signing secret", not "Manage your signing secret".',
    'Description in one sentence; leave it out when the title says enough.',
  ],
  related: ['description-list', 'empty-state', 'alert', 'accordion'],
  since: '1.0.0',
});
