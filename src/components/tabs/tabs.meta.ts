import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Tabs',
  slug: 'tabs',
  category: 'navigation',
  status: 'stable',
  description: 'Switches between sibling views of one object.',
  whenToUse: ['The views of one object under its page header: Overview, Runs, Monitors, Settings.'],
  whenNotToUse: [
    { text: 'Steps of a form: put the whole form on one page.' },
    { text: 'Switching a value or a mode, such as Day and Week.', use: 'segmented-control' },
    { text: 'Inside a dialog: move the content to a page.', use: 'dialog' },
  ],
  exports: ['Tabs', 'TabList', 'Tab', 'TabPanel'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'links', title: 'Tabs as links' },
    { file: 'worst-case', title: 'Many and long tabs' },
  ],
  accessibility: [
    'Left and Right arrows move between tabs; Home and End jump to the first and last.',
    'The tab list needs a label. Each panel is named by its tab.',
    'Link tabs are links: each view has its own URL, and the browser back button works.',
  ],
  content: ['One or two words per tab, sentence case. Name the view, not an action.'],
  related: ['segmented-control', 'page-header'],
  since: '1.0.0',
  baseUi: 'tabs',
});
