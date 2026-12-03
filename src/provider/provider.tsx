import { DirectionProvider } from '@base-ui/react/direction-provider';
import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type AnchorHTMLAttributes,
  type ComponentType,
  type ReactNode,
  type Ref,
} from 'react';

import { Toaster, ToastProvider } from '../components/toast/toast';

export type ThemeName = 'light' | 'dark' | 'system';
export type Contrast = 'standard' | 'more';
/** `system` follows the operating system's `prefers-contrast: more` setting. */
export type ContrastSetting = Contrast | 'system';
export type Density = 'comfortable' | 'compact';

/** Props the design system passes to a product router link. */
export type LinkComponentProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  ref?: Ref<HTMLAnchorElement>;
};

interface DesignSystemContextValue {
  linkComponent: ComponentType<LinkComponentProps> | 'a';
  portalContainer: HTMLElement | null;
  theme: ThemeName;
  density: Density;
}

const DesignSystemContext = createContext<DesignSystemContextValue>({
  linkComponent: 'a',
  portalContainer: null,
  theme: 'light',
  density: 'comfortable',
});

export interface DesignSystemProviderProps {
  children: ReactNode;
  /**
   * Colour theme. `system` follows the operating system.
   * @default 'light'
   */
  theme?: ThemeName;
  /**
   * `more` raises the contrast of secondary text and borders. `system` uses `more` while the
   * operating system asks for more contrast (`prefers-contrast: more`) and follows it live.
   * @default 'standard'
   */
  contrast?: ContrastSetting;
  /**
   * `compact` lowers control and row heights for dense data screens.
   * @default 'comfortable'
   */
  density?: Density;
  /**
   * The product router's link component. `ButtonLink`, `Link` and navigation
   * items render it, so the package never depends on a router.
   * @default 'a'
   */
  linkComponent?: ComponentType<LinkComponentProps>;
  /**
   * Reading direction.
   * @default 'ltr'
   */
  direction?: 'ltr' | 'rtl';
}

const MORE_CONTRAST = '(prefers-contrast: more)';

function subscribeContrast(onChange: () => void) {
  const query = window.matchMedia(MORE_CONTRAST);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

/** True while the operating system asks for more contrast; false on the server. */
function useSystemMoreContrast(): boolean {
  return useSyncExternalStore(
    subscribeContrast,
    () => window.matchMedia(MORE_CONTRAST).matches,
    () => false,
  );
}

/**
 * Wraps a product: applies the theme, contrast and density, gives popups a
 * themed container, and wires the router link.
 */
export function DesignSystemProvider({
  children,
  theme = 'light',
  contrast = 'standard',
  density = 'comfortable',
  linkComponent,
  direction = 'ltr',
}: DesignSystemProviderProps) {
  // The portal element exists from the first render, so an overlay that is open on mount (a
  // `defaultOpen` dialog) portals into the themed root instead of `document.body`. It is created
  // once on the client, appended to the root on commit, and absent on the server, where portals
  // render nothing anyway.
  const [portalContainer] = useState<HTMLElement | null>(() => {
    if (typeof document === 'undefined') return null;
    const element = document.createElement('div');
    element.className = 'ns-portal';
    return element;
  });
  const mountPortal = useCallback(
    (root: HTMLDivElement | null) => {
      if (!root || !portalContainer) return;
      root.appendChild(portalContainer);
      return () => portalContainer.remove();
    },
    [portalContainer],
  );
  const systemMore = useSystemMoreContrast();
  const resolvedContrast: Contrast =
    contrast === 'system' ? (systemMore ? 'more' : 'standard') : contrast;
  const resolvedLink: DesignSystemContextValue['linkComponent'] = linkComponent ?? 'a';
  const value = useMemo(
    () => ({ linkComponent: resolvedLink, portalContainer, theme, density }),
    [resolvedLink, portalContainer, theme, density],
  );
  return (
    <DesignSystemContext.Provider value={value}>
      <DirectionProvider direction={direction}>
        <BaseTooltip.Provider delay={500} closeDelay={0}>
          <ToastProvider>
            <div
              className="ns-root"
              dir={direction}
              data-ns-theme={theme}
              data-ns-contrast={resolvedContrast}
              data-ns-density={density}
              ref={mountPortal}
            >
              {children}
              {portalContainer ? <Toaster container={portalContainer} /> : null}
            </div>
          </ToastProvider>
        </BaseTooltip.Provider>
      </DirectionProvider>
    </DesignSystemContext.Provider>
  );
}

export function useDesignSystem(): DesignSystemContextValue {
  return useContext(DesignSystemContext);
}

/** True inside an overlay's portal, set by `PortalNesting`. */
const NestedPortalContext = createContext(false);

/**
 * Marks the content of an overlay's portal, so an overlay opened inside it nests its portal there.
 * Wrap the children of every Base UI `Portal` whose popup can hold other overlays.
 */
export function PortalNesting({ children }: { children: ReactNode }) {
  return <NestedPortalContext.Provider value={true}>{children}</NestedPortalContext.Provider>;
}

/**
 * The element popups portal into: inside the themed root, so tokens apply. Inside another
 * overlay's portal it is `undefined`, so Base UI nests the portal in its parent's portal node. A
 * modal overlay hides everything outside its own portal from assistive technology; a child portal
 * beside its parent's instead of inside it would be hidden by the parent, and hide the parent in
 * turn, when both open in the same commit.
 */
export function usePortalContainer(): HTMLElement | undefined {
  const nested = useContext(NestedPortalContext);
  const container = useContext(DesignSystemContext).portalContainer ?? undefined;
  return nested ? undefined : container;
}
