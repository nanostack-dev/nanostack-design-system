import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Link',
  slug: 'link',
  category: 'navigation',
  status: 'stable',
  description:
    'An inline text link that goes through the product router; external links open in a new tab.',
  whenToUse: [
    'A reference inside a sentence: a run in an alert, an API reference in a help line.',
    'A link to another site or to the documentation: use `external`.',
  ],
  whenNotToUse: [
    { text: 'A link that should look like an action, such as "Create monitor".', use: 'button' },
    { text: 'Moving between sibling views of one object.', use: 'tabs' },
    { text: 'Showing where the person is in the hierarchy.', use: 'breadcrumb' },
  ],
  exports: ['Link'],
  examples: [
    { file: 'default', title: 'Default' },
    {
      file: 'tones',
      title: 'Tones',
      description: 'Muted inside secondary text; the default everywhere else.',
    },
    { file: 'external', title: 'External' },
    { file: 'worst-case', title: 'Long and unbroken text' },
  ],
  accessibility: [
    'Renders a native anchor: Enter follows it, and the usual shortcuts open it in a new tab.',
    'In-text links are always underlined, so colour is never the only cue.',
    'An external link adds the hidden text "(opens in a new tab)" and an arrow icon that screen readers skip.',
  ],
  content: [
    'The link text says where it goes: "Webhook signing guide", not "click here" or a bare URL.',
    'Keep the link to the words that name the destination, not the whole sentence.',
  ],
  related: ['button', 'breadcrumb', 'tabs'],
  since: '1.0.0',
});
