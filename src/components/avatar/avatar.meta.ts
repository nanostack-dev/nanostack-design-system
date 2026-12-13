import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Avatar',
  slug: 'avatar',
  category: 'data-display',
  status: 'stable',
  description:
    'A person, workspace or organization shown as a picture, or as initials on a stable colour when there is none.',
  whenToUse: [
    'The author of a change, the owner of a monitor, the members of a workspace.',
    'The workspace or organization switcher, with the square shape.',
    'A row of members that collapses into a count, with AvatarGroup.',
  ],
  whenNotToUse: [
    { text: 'A status or a category label.', use: 'badge' },
    { text: 'A product logo or an illustration; use an image.' },
    {
      text: 'A clickable account control; wrap the avatar in a button or a menu trigger.',
      use: 'menu',
    },
  ],
  exports: ['Avatar', 'AvatarGroup'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'sizes', title: 'Sizes and shapes' },
    { file: 'images', title: 'Image with initials fallback' },
    { file: 'group', title: 'Avatar group' },
    { file: 'worst-case', title: 'Long names, empty names and big counts' },
  ],
  accessibility: [
    'An avatar is an image named by the full `name`; the initials are hidden from screen readers.',
    'An avatar with an empty name is hidden from screen readers, since it has nothing to announce.',
    'Use `decorative` when the name is written next to the avatar, so it is read once.',
    'AvatarGroup is a group named by `label`; the overflow count is announced as "3 more" through `overflowLabel`.',
    'Avatars are not focusable; put them inside a button or a link to make them interactive.',
    'The colour is derived from the name and only decorates; the name and initials carry the identity.',
  ],
  content: [
    'Pass the full name, not initials: the component derives them. A single word gives its first two letters.',
    'Group label names the people, not the control: "Workspace members".',
  ],
  related: ['badge', 'menu', 'card'],
  since: '1.0.0',
  baseUi: 'avatar',
});
