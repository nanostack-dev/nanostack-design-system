/** Schema of `<slug>.meta.ts`. The website, llms/ and the checks read it. */
export type ComponentStatus = 'alpha' | 'stable' | 'deprecated';

export type ComponentCategory =
  | 'actions'
  | 'forms'
  | 'feedback'
  | 'overlays'
  | 'navigation'
  | 'data-display'
  | 'layout'
  | 'typography'
  | 'app-structure';

export interface ComponentMeta {
  /** Display name, PascalCase: `DropdownMenu`. */
  name: string;
  /** Folder name, kebab-case: `dropdown-menu`. */
  slug: string;
  category: ComponentCategory;
  status: ComponentStatus;
  /** One sentence: what it is and what it is for. */
  description: string;
  whenToUse: string[];
  whenNotToUse: Array<{ text: string; use?: string }>;
  /** Every public export of the folder. */
  exports: string[];
  /** Examples in page order. `file` is the name in examples/ without extension. */
  examples: Array<{ file: string; title: string; description?: string }>;
  /** Keyboard and screen-reader behaviour, one fact per line. */
  accessibility: string[];
  /** Writing rules for labels and text inside the component. */
  content?: string[];
  /** Slugs of related components. */
  related?: string[];
  /** Version that introduced the component. */
  since: string;
  /** The Base UI part it wraps, if any: `dialog`, `menu`. */
  baseUi?: string;
  deprecated?: { since: string; use?: string; reason: string };
}

/** Every category with its title, in page order. */
export const CATEGORIES: Record<ComponentCategory, string> = {
  layout: 'Layout',
  typography: 'Typography',
  actions: 'Actions',
  forms: 'Forms',
  feedback: 'Feedback',
  overlays: 'Overlays',
  navigation: 'Navigation',
  'data-display': 'Data display',
  'app-structure': 'App structure',
};

export function defineMeta(meta: ComponentMeta): ComponentMeta {
  return meta;
}
