import type { ReactNode, Ref } from 'react';

import type { ClosedProps } from '../../lib/types';

interface DescriptionListOwnProps {
  /**
   * `stacked` puts each term above its value, for narrow cards and sheets. `inline` puts the term in a
   * 180 px column on the left and the value on the right, and falls back to stacked when the list
   * is narrower than 640 px.
   * @default 'stacked'
   */
  layout?: 'stacked' | 'inline';
  /** `DescriptionItem` elements. */
  children: ReactNode;
  ref?: Ref<HTMLDListElement>;
}

export type DescriptionListProps = ClosedProps<'dl', DescriptionListOwnProps>;

/** The attributes of one object as term and value pairs: Flow ID, Created, Environment. */
export function DescriptionList({ layout = 'stacked', children, ...rest }: DescriptionListProps) {
  return (
    <dl {...rest} className="ns-description-list" data-layout={layout}>
      {children}
    </dl>
  );
}

export interface DescriptionItemProps {
  /** The attribute name, one or two words: "Created", "Environment". */
  term: ReactNode;
  /**
   * The value. Leave it out, or pass `null` or an empty string, and an em dash shows for an
   * attribute with no value. Wrap identifiers in `Text` with `mono`.
   */
  children?: ReactNode;
}

/** One term and its value inside a `DescriptionList`. */
export function DescriptionItem({ term, children }: DescriptionItemProps) {
  const empty =
    children === undefined || children === null || children === false || children === '';
  return (
    <div className="ns-description-item">
      <dt className="ns-description-term">{term}</dt>
      <dd className="ns-description-value" data-empty={empty || undefined}>
        {empty ? '—' : children}
      </dd>
    </div>
  );
}
