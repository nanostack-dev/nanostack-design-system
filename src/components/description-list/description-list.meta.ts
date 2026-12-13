import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'DescriptionList',
  slug: 'description-list',
  category: 'data-display',
  status: 'stable',
  description:
    'The attributes of one object as term and value pairs, such as the Flow ID, creation date and environment.',
  whenToUse: [
    'The details of one object on its page or in a sheet: a run, a monitor, an API key.',
    'Read-only facts people scan or copy; a mix of text, badges, links and identifiers.',
  ],
  whenNotToUse: [
    { text: 'Comparing many objects by the same attributes.', use: 'table' },
    { text: 'Fields people can edit.', use: 'field' },
    { text: 'A single headline number with a trend.', use: 'stat' },
  ],
  exports: ['DescriptionList', 'DescriptionItem'],
  examples: [
    { file: 'default', title: 'Default' },
    {
      file: 'inline',
      title: 'Inline layout',
      description: 'Terms in a 180 px column; below 640 px of width it stacks.',
    },
    { file: 'in-card', title: 'In a card' },
    { file: 'worst-case', title: 'Long IDs, long text and empty values' },
  ],
  accessibility: [
    'Renders a native `dl` with `dt` and `dd`, grouped in a `div` per pair, so screen readers announce the list and its number of terms.',
    'An empty value shows an em dash, which is read as a dash: write "None" as a value when the absence matters.',
    'The layout change is visual only; the reading order stays term then value.',
  ],
  content: [
    'Terms are nouns in sentence case, one or two words: "Created", "Last run". No colon.',
    'Format values for reading: "2 Dec 2026, 14:02", not an ISO string; keep identifiers exact and monospaced.',
  ],
  related: ['card', 'stat', 'table', 'text'],
  since: '1.0.0',
});
