// Everything the site knows about components comes from the package source.
import type { ComponentCategory, ComponentMeta } from '@repo/src/lib/meta.ts';
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';

const metaModules = import.meta.glob<{ default: ComponentMeta }>(
  '../../../src/components/*/*.meta.ts',
  { eager: true },
);
const exampleSources = import.meta.glob<string>('../../../src/components/*/examples/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const guidanceModules = import.meta.glob<{
  Content: AstroComponentFactory;
  getHeadings: () => Heading[];
}>('../../../src/components/*/*.mdx');
const guidanceSources = import.meta.glob<string>('../../../src/components/*/*.mdx', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const apiModules = import.meta.glob<ComponentApi>('../../../generated/api/*.json', {
  eager: true,
  import: 'default',
});

export interface Heading {
  depth: number;
  slug: string;
  text: string;
}

export interface PropDoc {
  name: string;
  type: string;
  values?: string[];
  required: boolean;
  default?: string;
  description: string;
}

export interface ComponentApi {
  slug: string;
  components: Array<{
    name: string;
    description: string;
    props: PropDoc[];
    inheritedCount: number;
  }>;
}

export const CATEGORY_ORDER: Array<[ComponentCategory, string]> = [
  ['layout', 'Layout'],
  ['typography', 'Typography'],
  ['actions', 'Actions'],
  ['forms', 'Forms'],
  ['feedback', 'Feedback'],
  ['overlays', 'Overlays'],
  ['navigation', 'Navigation'],
  ['data-display', 'Data display'],
  ['app-structure', 'App structure'],
];

export const components: ComponentMeta[] = Object.values(metaModules)
  .map((module) => module.default)
  .sort((a, b) => a.name.localeCompare(b.name));

export function componentsByCategory() {
  return CATEGORY_ORDER.map(([id, title]) => ({
    id,
    title,
    items: components.filter((meta) => meta.category === id),
  })).filter((group) => group.items.length > 0);
}

export function getComponent(slug: string): ComponentMeta | undefined {
  return components.find((meta) => meta.slug === slug);
}

export function exampleSource(slug: string, name: string): string {
  const source = exampleSources[`../../../src/components/${slug}/examples/${name}.tsx`];
  if (source === undefined) throw new Error(`No example ${slug}/examples/${name}.tsx`);
  return source.trimEnd();
}

export async function loadGuidance(slug: string) {
  const load = guidanceModules[`../../../src/components/${slug}/${slug}.mdx`];
  return load ? await load() : undefined;
}

export function getApi(slug: string): ComponentApi {
  return apiModules[`../../../generated/api/${slug}.json`] ?? { slug, components: [] };
}

/** Examples the MDX guidance already embeds, so the page does not show them twice. */
export function examplesInGuidance(slug: string): Set<string> {
  const source = guidanceSources[`../../../src/components/${slug}/${slug}.mdx`] ?? '';
  return new Set([...source.matchAll(/<Example\s+name="([^"]+)"/g)].map((match) => match[1]!));
}
