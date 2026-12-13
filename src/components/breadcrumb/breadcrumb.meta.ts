import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Breadcrumb',
  slug: 'breadcrumb',
  category: 'navigation',
  status: 'stable',
  description:
    'Shows the path from the workspace to the current page, with a link for every parent.',
  whenToUse: [
    'A detail page two or more levels deep: Flows / Checkout / Run 2f9a41.',
    'Above the title of a page, inside PageHeader.',
  ],
  whenNotToUse: [
    { text: 'Switching between views of the same object.', use: 'tabs' },
    { text: 'A top-level page: the sidebar already shows where you are.' },
    { text: 'A link inside a sentence.', use: 'link' },
  ],
  exports: ['Breadcrumb'],
  examples: [
    { file: 'default', title: 'Default' },
    {
      file: 'collapsed',
      title: 'Collapsed middle levels',
      description: 'More than four items hide the middle ones in a menu.',
    },
    { file: 'worst-case', title: 'Long names' },
  ],
  accessibility: [
    'A nav landmark labelled "Breadcrumb" with an ordered list of items.',
    'The last item is plain text with aria-current="page"; the separators are hidden from screen readers.',
    'Links render the provider `linkComponent`; Tab moves through them in order.',
    'The collapsed "…" button is named "Show hidden levels" and opens a menu you can use with the arrow keys.',
  ],
  content: [
    'Use the name people gave the object, not its type: "Checkout", not "Flow".',
    'The first item is the section or workspace; the last is the current page and is not a link.',
  ],
  related: ['page-header', 'link', 'tabs', 'menu'],
  since: '1.0.0',
});
