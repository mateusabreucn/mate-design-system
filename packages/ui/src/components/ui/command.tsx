'use client';

import { Autocomplete as AutocompletePrimitive } from '@base-ui/react/autocomplete';
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { MagnifyingGlassIcon } from '@phosphor-icons/react';
import * as React from 'react';
import { overlayClass } from '@/components/ui/dialog';
import { useLocale } from '@/lib/locale/provider';
import type { StyledProps } from '@/lib/styles';
import { listItem, popupSurface } from '@/lib/styles';
import { cn } from '@/lib/utils';

export interface CommandEntry {
  /** Unique within the list. */
  value: string;
  /** Shown and searched. */
  label: string;
  /** Extra words that should find this entry. */
  keywords?: string;
  icon?: React.ReactNode;
  /** Right-aligned detail: a shortcut or a category. */
  hint?: React.ReactNode;
  onSelect: () => void;
}

export interface CommandGroup {
  label: string;
  items: CommandEntry[];
}

export interface CommandProps {
  groups: readonly CommandGroup[];
  /** Defaults to the localized "Search". */
  placeholder?: string;
  /** Shown when nothing matches. Defaults to the localized "No results found". */
  empty?: React.ReactNode;
  /** Runs after an entry is chosen, before its `onSelect`. */
  onSelected?: () => void;
  className?: string;
}

/** Base UI wants an index signature, which a type has and an interface does not. */
type GroupItems = Pick<CommandGroup, 'label' | 'items'>;

/** Shorter queries look only at labels: one letter is in nearly every keyword. */
const KEYWORD_QUERY_LENGTH = 3;

/**
 * A filterable list of actions, always open. Arrows move, Enter runs the
 * highlighted entry. Use CommandDialog for the pop-up version.
 */
export function Command({
  groups,
  placeholder,
  empty,
  onSelected,
  className,
}: CommandProps) {
  const { code, messages } = useLocale();
  // Accents are ignored, so "configuracao" finds "Configuração".
  const { contains, startsWith } = AutocompletePrimitive.useFilter({ locale: code, sensitivity: 'base' });
  const [value, setValue] = React.useState('');

  // Best match first within each group: label starts with it, label has it, keywords have it.
  const matches = React.useMemo(() => {
    const query = value.trim();
    if (!query) return groups;
    const rank = (entry: CommandEntry) => {
      if (startsWith(entry.label, query)) return 0;
      if (contains(entry.label, query)) return 1;
      return query.length >= KEYWORD_QUERY_LENGTH && contains(entry.keywords ?? '', query) ? 2 : 3;
    };
    // Groups with a better first match come first; ties keep the given order.
    return groups
      .map((group) => {
        const ranked = group.items
          .map((entry) => ({ entry, rank: rank(entry) }))
          .filter((item) => item.rank < 3)
          .sort((a, b) => a.rank - b.rank);
        return { label: group.label, best: ranked[0]?.rank ?? 3, items: ranked.map((item) => item.entry) };
      })
      .filter((group) => group.items.length > 0)
      .sort((a, b) => a.best - b.best)
      .map(({ label, items }) => ({ label, items }));
  }, [groups, value, contains, startsWith]);

  return (
    <div data-slot="command" className={cn('flex min-h-0 w-full flex-col', className)}>
      <AutocompletePrimitive.Root
        open
        inline
        items={groups as GroupItems[]}
        filteredItems={matches as GroupItems[]}
        value={value}
        onValueChange={setValue}
        itemToStringValue={(entry: CommandEntry) => entry.label}
        autoHighlight="always"
        keepHighlight
      >
        <div className="flex items-center gap-2.5 border-b border-border px-4">
          <MagnifyingGlassIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          <AutocompletePrimitive.Input
            data-slot="command-input"
            placeholder={placeholder ?? messages.search}
            aria-label={placeholder ?? messages.search}
            className="h-12 w-full min-w-0 bg-transparent text-[0.9375rem] outline-none placeholder:text-muted-foreground pointer-coarse:text-base"
          />
        </div>
        <div className="min-h-0 flex-1 scroll-pt-9 scroll-pb-1.5 overflow-y-auto overscroll-contain [scrollbar-width:thin]">
          <AutocompletePrimitive.Empty className="px-4 py-8 text-center text-sm text-muted-foreground empty:hidden">
            {empty ?? messages.noResults}
          </AutocompletePrimitive.Empty>
          <AutocompletePrimitive.List data-slot="command-list" className="pb-1.5 outline-none data-empty:p-0">
            {(group: CommandGroup) => (
              <AutocompletePrimitive.Group
                key={group.label}
                items={group.items}
                className="border-border px-1.5 pb-1.5 not-first:border-t"
              >
                <AutocompletePrimitive.GroupLabel className="sticky top-0 z-10 -mx-1.5 bg-popover px-4 pt-3 pb-1.5 text-xs font-semibold text-foreground">
                  {group.label}
                </AutocompletePrimitive.GroupLabel>
                <AutocompletePrimitive.Collection>
                  {(entry: CommandEntry) => (
                    <AutocompletePrimitive.Item
                      key={entry.value}
                      value={entry}
                      data-slot="command-item"
                      onClick={() => {
                        onSelected?.();
                        entry.onSelect();
                      }}
                      className={cn(listItem, 'gap-2.5 px-2.5 py-2 [&_svg]:text-muted-foreground')}
                    >
                      {entry.icon}
                      <span className="min-w-0 flex-1 truncate">{entry.label}</span>
                      {entry.hint && (
                        <span className="shrink-0 text-xs text-muted-foreground">{entry.hint}</span>
                      )}
                    </AutocompletePrimitive.Item>
                  )}
                </AutocompletePrimitive.Collection>
              </AutocompletePrimitive.Group>
            )}
          </AutocompletePrimitive.List>
        </div>
      </AutocompletePrimitive.Root>
    </div>
  );
}

export interface CommandDialogProps
  extends Omit<CommandProps, 'className'>,
    Pick<StyledProps<typeof DialogPrimitive.Popup>, 'className'> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Names the dialog for screen readers. Defaults to the placeholder. */
  label?: string;
  /**
   * Toggle with this key plus Ctrl or Command. Pass `null` to bind your own.
   * @default 'k'
   */
  shortcut?: string | null;
}

/**
 * Command in a dialog, opened with Ctrl+K or ⌘K. It appears without motion:
 * a surface used dozens of times a day should not make anyone wait.
 */
export function CommandDialog({
  open,
  onOpenChange,
  label,
  shortcut = 'k',
  className,
  ...props
}: CommandDialogProps) {
  const { messages } = useLocale();

  React.useEffect(() => {
    if (!shortcut) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== shortcut.toLowerCase()) return;
      if (!(event.metaKey || event.ctrlKey) || event.shiftKey || event.altKey) return;
      event.preventDefault();
      onOpenChange(!open);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [shortcut, open, onOpenChange]);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop className={cn(overlayClass, 'transition-none')} />
        <DialogPrimitive.Popup
          data-slot="command-dialog"
          aria-label={label ?? props.placeholder ?? messages.search}
          className={cn(
            'fixed top-[12dvh] left-1/2 z-50 flex max-h-[min(28rem,76dvh)] w-[calc(100vw-1.5rem)] max-w-xl -translate-x-1/2 flex-col overflow-hidden',
            popupSurface,
            'rounded-xl shadow-dialog',
            className,
          )}
        >
          <Command
            {...props}
            onSelected={() => {
              onOpenChange(false);
              props.onSelected?.();
            }}
          />
          <DialogPrimitive.Close className="sr-only">{messages.close}</DialogPrimitive.Close>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
