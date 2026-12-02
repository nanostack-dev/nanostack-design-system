import type { AstroComponentFactory } from 'astro/runtime/server/index.js';

import type { Heading } from './registry';

interface DocModule {
  frontmatter: { title: string; description: string; order?: number };
  Content: AstroComponentFactory;
  getHeadings: () => Heading[];
}

const modules = import.meta.glob<DocModule>('../content/docs/*/*.mdx', { eager: true });

export const SECTIONS = [
  { id: 'get-started', title: 'Get started' },
  { id: 'foundations', title: 'Foundations' },
  { id: 'patterns', title: 'Patterns' },
] as const;

export interface DocPage {
  section: string;
  slug: string;
  path: string;
  title: string;
  description: string;
  order: number;
  module: DocModule;
}

export const docPages: DocPage[] = Object.entries(modules)
  .map(([file, module]) => {
    const [, section, slug] = /docs\/([^/]+)\/([^/]+)\.mdx$/.exec(file) ?? [];
    return {
      section: section!,
      slug: slug!,
      path: `${section}/${slug}`,
      title: module.frontmatter.title,
      description: module.frontmatter.description,
      order: module.frontmatter.order ?? 100,
      module,
    };
  })
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

export function pagesIn(section: string) {
  return docPages.filter((page) => page.section === section);
}
