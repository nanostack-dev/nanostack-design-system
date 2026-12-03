import { Avatar as BaseAvatar } from '@base-ui/react/avatar';
import { Children, createContext, useContext, type ReactNode, type Ref } from 'react';

import type { ClosedProps, NoStyleProps } from '../../lib/types';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg';
export type AvatarShape = 'circle' | 'square';

interface GroupDefaults {
  size?: AvatarSize;
  shape?: AvatarShape;
}

const GroupContext = createContext<GroupDefaults>({});

interface AvatarOwnProps {
  /**
   * Full name of the person, workspace or organization. It makes the initials, picks the colour,
   * and is the accessible name, so keep it complete: "Maya Okafor", not "MO".
   */
  name: string;
  /** Image address. While it loads or when it fails, the initials show. */
  src?: string;
  /**
   * Diameter: xs 24, sm 30, md 36, lg 44 px, the same heights as controls. Inherits from `AvatarGroup`.
   * @default 'md'
   */
  size?: AvatarSize;
  /**
   * `circle` for people; `square` with rounded corners for workspaces and organizations.
   * Inherits from `AvatarGroup`.
   * @default 'circle'
   */
  shape?: AvatarShape;
  /**
   * Hides the avatar from screen readers, for when the name is written next to it and
   * reading it twice would be noise.
   * @default false
   */
  decorative?: boolean;
  ref?: Ref<HTMLSpanElement>;
}

export type AvatarProps = ClosedProps<'span', AvatarOwnProps>;

/** Up to two initials from a name: "Maya Okafor" gives "MO", "Acme" gives "AC". */
function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  const letters =
    words.length === 1
      ? Array.from(words[0]!).slice(0, 2)
      : [Array.from(words[0]!)[0]!, Array.from(words[words.length - 1]!)[0]!];
  return letters.join('').toLocaleUpperCase();
}

/** The same name always gives the same colour, one of six data colours. */
function colourIndexOf(name: string): number {
  let hash = 0;
  for (const char of name.trim().toLocaleLowerCase())
    hash = (hash * 31 + (char.codePointAt(0) ?? 0)) >>> 0;
  return (hash % 6) + 1;
}

/** A person, workspace or organization as a picture, or its initials when there is none. */
export function Avatar({
  name,
  src,
  size,
  shape,
  decorative: decorativeProp = false,
  ...rest
}: AvatarProps) {
  const group = useContext(GroupContext);
  // An avatar with no name has nothing to announce, so it is hidden like a decorative one.
  const decorative = decorativeProp || name.trim() === '';
  return (
    <BaseAvatar.Root
      {...rest}
      className="ns-avatar"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative ? true : undefined}
      data-size={size ?? group.size ?? 'md'}
      data-shape={shape ?? group.shape ?? 'circle'}
      data-colour={colourIndexOf(name)}
    >
      {src ? <BaseAvatar.Image className="ns-avatar-image" src={src} alt="" /> : null}
      <BaseAvatar.Fallback className="ns-avatar-fallback" aria-hidden="true">
        {initialsOf(name)}
      </BaseAvatar.Fallback>
    </BaseAvatar.Root>
  );
}

export interface AvatarGroupProps extends NoStyleProps {
  /** Names the group for screen readers: "Workspace members". */
  label: string;
  /**
   * How many avatars show before the rest collapse into a "+3" count.
   * @default 4
   */
  max?: number;
  /**
   * Size of every avatar in the group.
   * @default 'md'
   */
  size?: AvatarSize;
  /**
   * Shape of every avatar in the group.
   * @default 'circle'
   */
  shape?: AvatarShape;
  /**
   * Accessible name of the overflow count, given the number hidden; translate it for other languages.
   * @default (count) => `${count} more`
   */
  overflowLabel?: (count: number) => string;
  /** `Avatar` elements, the most relevant first. */
  children: ReactNode;
}

/** A row of overlapping avatars with a count for the rest, such as the members of a workspace. */
export function AvatarGroup({
  label,
  max = 4,
  size = 'md',
  shape = 'circle',
  overflowLabel = (count) => `${count} more`,
  children,
}: AvatarGroupProps) {
  const items = Children.toArray(children);
  const limit = Math.max(1, Math.floor(max));
  const visible = items.slice(0, limit);
  const hidden = items.length - visible.length;
  return (
    <GroupContext.Provider value={{ size, shape }}>
      <div className="ns-avatar-group" role="group" aria-label={label} data-size={size}>
        {visible}
        {hidden > 0 ? (
          <span
            className="ns-avatar ns-avatar-overflow"
            role="img"
            aria-label={overflowLabel(hidden)}
            data-size={size}
            data-shape={shape}
          >
            <span aria-hidden="true">+{hidden.toLocaleString('en')}</span>
          </span>
        ) : null}
      </div>
    </GroupContext.Provider>
  );
}
