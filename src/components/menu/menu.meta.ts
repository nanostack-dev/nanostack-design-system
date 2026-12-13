import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'Menu',
  slug: 'menu',
  category: 'overlays',
  status: 'stable',
  description: 'A list of actions or options that opens from a button.',
  whenToUse: [
    'Secondary actions on an object or a row, behind a "More" button.',
    'View options such as sorting or showing hidden items.',
  ],
  whenNotToUse: [
    { text: 'Choosing a value for a form field.', use: 'select' },
    { text: 'The main action of a view: show it as a button.', use: 'button' },
    { text: 'Navigation between pages: use the sidebar or tabs.', use: 'tabs' },
  ],
  exports: [
    'Menu',
    'MenuItem',
    'MenuLinkItem',
    'MenuCheckboxItem',
    'MenuRadioGroup',
    'MenuRadioItem',
    'MenuGroup',
    'MenuSeparator',
    'MenuSubmenu',
  ],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'options', title: 'Checkbox and radio options' },
    { file: 'submenu', title: 'Groups and a submenu' },
    { file: 'worst-case', title: 'Long labels' },
  ],
  accessibility: [
    'Arrow keys move between items, Enter and Space choose, Escape closes and returns focus to the trigger.',
    'Typing a letter jumps to the next item that starts with it.',
    'Checkbox and radio items announce their state.',
  ],
  content: [
    'Items are verbs: "Duplicate", "Export as JSON". Add the object when the menu acts on several: "Delete flow".',
    'Destructive items go last, after a separator, in the critical tone.',
  ],
  related: ['button', 'select', 'popover'],
  since: '1.0.0',
  baseUi: 'menu',
});
