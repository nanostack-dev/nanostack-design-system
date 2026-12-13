import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Box',
  slug: 'box',
  category: 'layout',
  status: 'stable',
  description:
    'A plain element with token-based padding, background, border, radius and width; the one open component.',
  whenToUse: [
    'Giving a region a surface, padding or a maximum width when no component does.',
    'Inside a product component file that needs a look no component gives. Box accepts className there, with tokens only.',
  ],
  whenNotToUse: [
    { text: 'Arranging children with gaps.', use: 'stack' },
    { text: 'A bordered container for related content with a header.', use: 'card' },
    { text: 'Restyling a design-system component from a page. Ask for a variant instead.' },
  ],
  exports: ['Box'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'surfaces', title: 'Surfaces' },
  ],
  accessibility: [
    'Renders a div by default. Use as="section" with aria-labelledby, or as="aside", when the region has a meaning.',
  ],
  related: ['stack', 'card', 'grid'],
  since: '1.0.0',
});
