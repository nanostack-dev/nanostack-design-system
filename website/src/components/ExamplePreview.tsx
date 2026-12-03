// Renders one example from the package, live, in the site's current theme.
import { DesignSystemProvider, type Contrast, type Density } from '@nanostackorg/design-system';
import { useEffect, useState, type ComponentType } from 'react';

const modules = import.meta.glob<{ default: ComponentType }>(
  '../../../src/components/*/examples/*.tsx',
  {
    eager: true,
  },
);

interface SiteSettings {
  theme: 'light' | 'dark';
  contrast: Contrast;
  density: Density;
}

function readSettings(): SiteSettings {
  if (typeof document === 'undefined')
    return { theme: 'light', contrast: 'standard', density: 'comfortable' };
  const root = document.documentElement;
  return {
    theme: root.dataset.resolvedTheme === 'dark' ? 'dark' : 'light',
    contrast: root.dataset.nsContrast === 'more' ? 'more' : 'standard',
    density: root.dataset.siteDensity === 'compact' ? 'compact' : 'comfortable',
  };
}

/** Follows the theme and contrast the reader picked in the site header. */
export function useSiteSettings(): SiteSettings {
  // The first client render reads the page's settings, which the layout's inline script has
  // already written onto the server HTML's example root, so hydration finds matching attributes.
  const [settings, setSettings] = useState<SiteSettings>(readSettings);
  useEffect(() => {
    const update = () => setSettings(readSettings());
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-resolved-theme', 'data-ns-contrast', 'data-site-density'],
    });
    return () => observer.disconnect();
  }, []);
  return settings;
}

export interface ExamplePreviewProps {
  /** `<slug>/<example>` */
  id: string;
  density?: Density;
}

export default function ExamplePreview({ id, density }: ExamplePreviewProps) {
  const [slug, name] = id.split('/');
  const Example = modules[`../../../src/components/${slug}/examples/${name}.tsx`]?.default;
  const { theme, contrast, density: siteDensity } = useSiteSettings();
  if (!Example) return <p>Missing example {id}</p>;
  return (
    <DesignSystemProvider theme={theme} contrast={contrast} density={density ?? siteDensity}>
      <div className="example-stage">
        <Example />
      </div>
    </DesignSystemProvider>
  );
}
