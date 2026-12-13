import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'EmptyState',
  slug: 'empty-state',
  category: 'feedback',
  status: 'stable',
  description: 'Fills a page, panel, table or card that has no content, and says what to do next.',
  whenToUse: [
    'First use: nothing has been created yet, such as a workspace with no flows.',
    'No results: a search or filter matches nothing, with a way to clear it.',
    'Error: a load failed and the person can try again.',
  ],
  whenNotToUse: [
    { text: 'A message above content that is still there.', use: 'alert' },
    { text: 'A value that is missing inside a row; show a dash.' },
    { text: 'Content that is still loading.', use: 'skeleton' },
  ],
  exports: ['EmptyState'],
  examples: [
    {
      file: 'default',
      title: 'First use',
      description: 'Nothing exists yet: explain the object and offer the first step.',
    },
    {
      file: 'no-results',
      title: 'No results',
      description: 'Filters hide everything: say so and offer to clear them.',
    },
    {
      file: 'error',
      title: 'Could not load',
      description: 'The request failed: name what failed and offer a retry.',
    },
    { file: 'compact', title: 'Small, inside a card' },
    { file: 'worst-case', title: 'Long text' },
  ],
  accessibility: [
    'The title is a real heading; set `headingLevel` one below the surrounding heading to keep the outline right.',
    'The icon is decorative and hidden from screen readers.',
    'Actions are ordinary buttons in reading order, primary first.',
    'When an error replaces content after a user action, move focus to the retry button or announce it with an `Alert`.',
  ],
  content: [
    'Title: what is missing, in a short sentence: "No flows yet", "No runs match these filters", "Could not load runs".',
    'Description: why, then what to do. Do not apologise or blame the person.',
    'Primary action names the next step: "Create flow", "Clear filters", "Try again".',
  ],
  related: ['alert', 'skeleton', 'button', 'data-table'],
  since: '1.0.0',
});
