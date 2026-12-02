import { DirectionProvider } from '@base-ui/react/direction-provider';
import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import {
  createContext,
  useContext,
  useState,
  type AnchorHTMLAttributes,
  type ComponentType,
  type ReactNode,
  type Ref,
} from 'react';

import { Toaster, ToastProvider } from '../components/toast/toast';

export type ThemeName = 'light' | 'dark' | 'system';
export type Contrast = 'standard' | 'more';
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
   * `more` raises the contrast of secondary text and borders.
   * @default 'standard'
   */
  contrast?: Contrast;
  /**
   * `compact` lowers control and row heights for dense data screens.
   * @default 'comfortable'
   */
  density?: Density;
  /**
   * The product router's link component. `Button href`, `Link` and navigation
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
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(null);
  return (
    <DesignSystemContext.Provider
      value={{ linkComponent: linkComponent ?? 'a', portalContainer, theme, density }}
    >
      <DirectionProvider direction={direction}>
        <BaseTooltip.Provider delay={500} closeDelay={0}>
          <ToastProvider>
            <div
              className="ns-root"
              dir={direction}
              data-ns-theme={theme}
              data-ns-contrast={contrast}
              data-ns-density={density}
            >
              {children}
              <div className="ns-portal" ref={setPortalContainer} />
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

/** The element popups portal into: inside the themed root, so tokens apply. */
export function usePortalContainer(): HTMLElement | undefined {
  return useContext(DesignSystemContext).portalContainer ?? undefined;
}
