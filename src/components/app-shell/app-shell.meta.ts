import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'AppShell',
  slug: 'app-shell',
  category: 'app-structure',
  status: 'stable',
  description: 'The frame of an app: a sidebar for navigation and the page beside it.',
  whenToUse: ['Once, at the root of a signed-in product, around every page.'],
  whenNotToUse: [
    { text: 'Navigation between the views of one object.', use: 'tabs' },
    { text: 'The header of a page.', use: 'page-header' },
  ],
  exports: ['AppShell', 'Sidebar', 'SidebarSection', 'SidebarItem'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'collapsed', title: 'Folded to a rail' },
    { file: 'worst-case', title: 'Long names and counts' },
  ],
  accessibility: [
    'The sidebar is a navigation landmark and the page a main landmark; a skip link jumps to the page.',
    'The current page is marked with aria-current="page".',
    'In the rail, each item keeps its name for screen readers and shows it in a tooltip.',
    'Below 768 px the sidebar moves into a drawer that traps focus and closes on Escape.',
  ],
  content: [
    'Item names are the plural noun of the page: "Flows", "Monitors". Six to eight items at most.',
  ],
  related: ['page-header', 'tabs', 'breadcrumb'],
  since: '1.0.0',
});
