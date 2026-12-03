import { Autocomplete } from '@base-ui/react/autocomplete';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { MagnifyingGlass } from '@phosphor-icons/react';
import { useEffect, useId, useRef, useState, type ReactElement, type ReactNode } from 'react';

import type { NoStyleProps } from '../../lib/types';
import { usePortalContainer } from '../../provider/provider';
import { Kbd } from '../kbd/kbd';

export interface CommandItem {
  /** Stable identifier, unique across all groups. */
  id: string;
  /** What the command does or where it goes: "Create flow", "Go to monitors". */
  label: string;
  /** Leading icon, usually from `@phosphor-icons/react`. */
  icon?: ReactNode;
  /** Muted text on the right, such as the workspace or the item type. */
  hint?: string;
  /** More words people may type to find the command; they are matched but not shown. */
  keywords?: readonly string[];
  /** Keys of the command's own shortcut, shown on the right: `['G', 'M']`. */
  shortcut?: readonly string[];
  /** Runs the command. The palette closes first. */
  onSelect: () => void;
  /** Shows the command but stops it from running. */
  disabled?: boolean;
}

export interface CommandGroup {
  /** Heading of the group: "Navigation", "Actions", "Recent flows". */
  label: string;
  /** Commands in this group, in the order they are shown. */
  items: readonly CommandItem[];
}

export interface CommandPaletteProps extends NoStyleProps {
  /** The commands, in groups. Empty groups are hidden. */
  groups: readonly CommandGroup[];
  /**
   * The element that opens the palette, usually a `Button`. Omit it when the keyboard shortcut is
   * the only way in, or when `open` is controlled.
   */
  trigger?: ReactElement;
  /** Controlled open state. */
  open?: boolean;
  /**
   * Open state on first render, when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean;
  /** Called when the palette opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /**
   * Opens the palette with ⌘K on macOS and Ctrl+K elsewhere. Mount one palette with the shortcut
   * per app.
   * @default true
   */
  shortcut?: boolean;
  /**
   * Text in the empty search box. Say what people can find.
   * @default 'Search commands and pages'
   */
  placeholder?: string;
  /**
   * Accessible name of the palette.
   * @default 'Command palette'
   */
  label?: string;
  /**
   * Shown when no command matches the search.
   * @default 'No commands match'
   */
  emptyMessage?: ReactNode;
}

function isMacPlatform() {
  if (typeof navigator === 'undefined') return false;
  const platform =
    (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform ??
    navigator.platform ??
    '';
  return /mac|iphone|ipad|ipod/i.test(platform);
}

/** True while another modal layer (a dialog, a sheet, a confirmation) is open. */
function anotherModalIsOpen() {
  return (
    document.querySelector(
      [
        '[role="dialog"][aria-modal="true"]',
        'dialog[open]:modal',
        '.ns-dialog[data-open]',
        '.ns-sheet[data-modal][data-open]',
      ].join(','),
    ) !== null
  );
}

function matches(item: CommandItem, query: string) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const haystack = [item.label, item.hint ?? '', ...(item.keywords ?? [])].join(' ').toLowerCase();
  return words.every((word) => haystack.includes(word));
}

/** A keyboard-first search over every page and action in the app, opened with ⌘K. */
export function CommandPalette({
  groups,
  trigger,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  shortcut = true,
  placeholder = 'Search commands and pages',
  label = 'Command palette',
  emptyMessage = 'No commands match',
}: CommandPaletteProps) {
  const container = usePortalContainer();
  const hintId = useId();
  const [openState, setOpenState] = useState(defaultOpen);
  const open = openProp ?? openState;

  const setOpen = (next: boolean) => {
    if (openProp === undefined) setOpenState(next);
    onOpenChange?.(next);
  };

  const toggle = useRef(() => setOpen(!open));
  const openRef = useRef(open);
  useEffect(() => {
    toggle.current = () => setOpen(!open);
    openRef.current = open;
  });

  useEffect(() => {
    if (!shortcut) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.isComposing) return;
      if (event.code !== 'KeyK' || event.altKey || event.shiftKey) return;
      const mac = isMacPlatform();
      if (mac ? !event.metaKey || event.ctrlKey : !event.ctrlKey || event.metaKey) return;
      // The palette itself is a modal dialog: only block opening over someone else's.
      if (!openRef.current && anotherModalIsOpen()) return;
      event.preventDefault();
      toggle.current();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [shortcut]);

  const items = groups
    .filter((group) => group.items.length > 0)
    .map((group) => ({ value: group.label, items: [...group.items] }));

  const run = (item: CommandItem) => {
    if (item.disabled) return;
    setOpen(false);
    item.onSelect();
  };

  return (
    <BaseDialog.Root open={open} onOpenChange={(next) => setOpen(next)}>
      {trigger ? <BaseDialog.Trigger render={trigger} /> : null}
      <BaseDialog.Portal container={container}>
        <BaseDialog.Backdrop className="ns-backdrop" />
        <BaseDialog.Viewport className="ns-command-palette-viewport">
          <BaseDialog.Popup className="ns-command-palette" aria-label={label}>
            <Autocomplete.Root
              open
              inline
              items={items}
              autoHighlight="always"
              keepHighlight
              itemToStringValue={(item: CommandItem) => item.label}
              filter={(item: CommandItem, query) => matches(item, query)}
            >
              <Autocomplete.InputGroup className="ns-command-palette-search">
                <span className="ns-command-palette-search-icon" aria-hidden="true">
                  <MagnifyingGlass />
                </span>
                <Autocomplete.Input
                  className="ns-command-palette-input"
                  aria-label={placeholder}
                  aria-describedby={hintId}
                  placeholder={placeholder}
                />
              </Autocomplete.InputGroup>
              <div className="ns-command-palette-results">
                <Autocomplete.Empty className="ns-command-palette-empty">
                  {emptyMessage}
                </Autocomplete.Empty>
                <Autocomplete.List className="ns-command-palette-list">
                  {(group: { value: string; items: CommandItem[] }) => (
                    <Autocomplete.Group
                      key={group.value}
                      items={group.items}
                      className="ns-command-palette-group"
                    >
                      <Autocomplete.GroupLabel className="ns-popup-group-label">
                        {group.value}
                      </Autocomplete.GroupLabel>
                      <Autocomplete.Collection>
                        {(item: CommandItem) => (
                          <Autocomplete.Item
                            key={item.id}
                            value={item}
                            disabled={item.disabled}
                            onClick={() => run(item)}
                            className="ns-popup-item"
                          >
                            {item.icon ? (
                              <span className="ns-popup-item-icon" aria-hidden="true">
                                {item.icon}
                              </span>
                            ) : null}
                            <span className="ns-popup-item-label">{item.label}</span>
                            {item.hint ? (
                              <span className="ns-popup-item-hint">{item.hint}</span>
                            ) : null}
                            {item.shortcut ? (
                              <span className="ns-command-palette-shortcut">
                                <Kbd keys={item.shortcut} />
                              </span>
                            ) : null}
                          </Autocomplete.Item>
                        )}
                      </Autocomplete.Collection>
                    </Autocomplete.Group>
                  )}
                </Autocomplete.List>
              </div>
              <div className="ns-command-palette-footer" id={hintId}>
                <span>
                  <Kbd keys={['↑', '↓']} label="Arrow keys" /> to move
                </span>
                <span>
                  <Kbd keys={['↵']} label="Enter" /> to run
                </span>
                <span>
                  <Kbd keys={['esc']} label="Escape" /> to close
                </span>
              </div>
            </Autocomplete.Root>
          </BaseDialog.Popup>
        </BaseDialog.Viewport>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
