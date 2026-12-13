import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'PageHeader',
  slug: 'page-header',
  category: 'app-structure',
  status: 'stable',
  description: 'The top of every page: breadcrumb, title, description, status, actions and tabs.',
  whenToUse: [
    'The first thing on every page of the product, so title, actions and navigation are always in the same place.',
    'A detail page with status, owner and tabs, such as a flow or a monitor.',
    'A create page: title and description, with the breadcrumb back to the list.',
  ],
  whenNotToUse: [
    { text: 'The title of a section or a card inside a page.', use: 'heading' },
    { text: 'A dialog or a sheet: they have their own title.', use: 'dialog' },
    {
      text: 'Navigation between pages of the product: use the app shell sidebar.',
      use: 'app-shell',
    },
  ],
  exports: ['PageHeader'],
  examples: [
    { file: 'default', title: 'Default' },
    {
      file: 'detail',
      title: 'Detail page',
      description: 'Breadcrumb, status, owner, actions and link tabs.',
    },
    { file: 'create', title: 'Create page' },
    { file: 'worst-case', title: 'Long text and many actions' },
  ],
  accessibility: [
    'Renders a header element with the page title as the only h1, so the page outline starts here.',
    'Actions follow the title in reading order and Tab order; on narrow screens they wrap below it without changing that order.',
    'The breadcrumb and the tabs keep their own landmarks and names.',
  ],
  content: [
    'The title is the name of the page or the object: "Flows", "Checkout". The breadcrumb carries the parents.',
    'The description is one or two sentences, sentence case, with no full stop on a fragment.',
    'One primary button in `actions`, last. Secondary buttons are outline; a menu holds the rest.',
  ],
  related: ['breadcrumb', 'tabs', 'heading', 'button', 'form-section'],
  since: '1.0.0',
});
