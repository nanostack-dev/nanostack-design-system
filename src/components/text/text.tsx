import type { ElementType, ReactNode, Ref } from 'react';

import type { DomProps, NoStyleProps } from '../../lib/types';

export type TextTone =
  'default' | 'muted' | 'subtle' | 'accent' | 'critical' | 'success' | 'warning' | 'info';

export interface TextProps extends NoStyleProps, DomProps {
  /**
   * Element to render. Use `p` for paragraphs, `span` inside other text.
   * @default 'p'
   */
  as?:
    | 'p'
    | 'span'
    | 'div'
    | 'label'
    | 'strong'
    | 'em'
    | 'small'
    | 'dd'
    | 'dt'
    | 'figcaption'
    | 'time';
  /**
   * Font size: xs 12, sm 13, md 14, lg 16 px. Defaults to md, or to the size of the
   * surrounding Text when nested.
   */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /**
   * Text colour by role. Status tones are for short status text only. Defaults to
   * `default`, or to the colour of the surrounding Text when nested.
   */
  tone?: TextTone;
  /** Font weight. Defaults to regular, or to the weight of the surrounding Text when nested. */
  weight?: 'regular' | 'medium' | 'semibold';
  /**
   * Monospace, for identifiers, paths and values people copy.
   * @default false
   */
  mono?: boolean;
  /**
   * Same-width digits, for numbers in columns and changing counters.
   * @default false
   */
  tabular?: boolean;
  /**
   * Cuts the text to one line with an ellipsis. Put the full text in a tooltip or title.
   * @default false
   */
  truncate?: boolean;
  /** For `as="label"`: the id of the control. */
  htmlFor?: string;
  /** For `as="time"`: the machine-readable date. */
  dateTime?: string;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
}

/** Body text with a size, a colour role and a weight from the type scale. */
export function Text({
  as = 'p',
  size,
  tone,
  weight,
  mono = false,
  tabular = false,
  truncate = false,
  children,
  ...rest
}: TextProps) {
  const Element = as as ElementType;
  return (
    <Element
      {...rest}
      className="ns-text"
      data-size={size}
      data-tone={tone}
      data-weight={weight}
      data-mono={mono || undefined}
      data-tabular={tabular || undefined}
      data-truncate={truncate || undefined}
    >
      {children}
    </Element>
  );
}
