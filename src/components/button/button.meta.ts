import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Button',
  slug: 'button',
  category: 'actions',
  status: 'beta',
  description:
    'Starts an action: saves, runs, creates, deletes. ButtonLink looks the same and navigates.',
  whenToUse: [
    'The person starts an action on this page: Save flow, Run flow, Invite member.',
    'Navigation that should look like an action, such as "Create monitor" leading to the create page: use ButtonLink.',
    'A toolbar action with only an icon: use IconButton with a label.',
  ],
  whenNotToUse: [
    { text: 'Navigation inside running text.', use: 'link' },
    { text: 'Choosing one of a few options.', use: 'segmented-control' },
    { text: 'Turning a setting on or off.', use: 'switch' },
  ],
  exports: ['Button', 'ButtonLink', 'IconButton'],
  examples: [
    { file: 'default', title: 'Default' },
    {
      file: 'variants',
      title: 'Variants',
      description:
        'One solid accent button per view; outline for the rest; ghost in toolbars and tables.',
    },
    {
      file: 'tones',
      title: 'Tones',
      description:
        'Critical for destructive actions. Neutral solid is for dark toolbars and inverse surfaces.',
    },
    { file: 'sizes', title: 'Sizes' },
    { file: 'icons', title: 'With icons' },
    { file: 'states', title: 'Loading and disabled' },
    { file: 'link', title: 'ButtonLink' },
    { file: 'worst-case', title: 'Long labels' },
  ],
  accessibility: [
    'Renders a native button, activated with Enter and Space.',
    'A loading button keeps focus, sets aria-busy and ignores clicks, so a double submit cannot happen.',
    'A disabled button is skipped by Tab. Prefer an enabled button that explains what is missing.',
    'IconButton requires a label, used as its accessible name.',
    'ButtonLink renders the product router link: it is announced as a link and opens in a new tab with the usual shortcuts.',
  ],
  content: [
    'Start with a verb and name the object: "Save flow", "Delete monitor". Not "OK" or "Submit".',
    'Sentence case, no full stop, no ending arrow.',
    'Keep the same verb through a flow: the button "Publish" leads to the toast "Published".',
    'Two to three words. Put the details in the surrounding text.',
  ],
  related: ['link', 'segmented-control', 'dropdown-menu', 'confirm-dialog'],
  since: '1.0.0',
  baseUi: 'button',
});
