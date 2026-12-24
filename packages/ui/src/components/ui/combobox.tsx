'use client';

import { Combobox as ComboboxPrimitive } from '@base-ui/react/combobox';
import { CaretUpDownIcon, CheckIcon, XIcon } from '@phosphor-icons/react';
import type * as React from 'react';
import { useLocale } from '@/lib/locale/provider';
import { cn } from '@/lib/utils';
import {
  controlFocusWithin,
  controlSizes,
  controlSurface,
  listItem,
  popupMotion,
  popupSurface,
  type ControlSize,
} from '@/lib/styles';
import type { StyledProps } from '@/lib/styles';

/**
 * A searchable select. Type to filter, arrows to move, Enter to pick.
 * Add `multiple` for chips. Items shaped `{ value, label }` work with no
 * extra configuration.
 *
 * Generic parameters are inferred from `items`, exactly as in Base UI.
 *
 * The first match is highlighted while typing, so Enter picks it. Pass
 * `autoHighlight={false}` to turn that off.
 */
export function Combobox<Value, Multiple extends boolean | undefined = false>(
  props: ComboboxPrimitive.Root.Props<Value, Multiple>,
) {
  return <ComboboxPrimitive.Root autoHighlight {...props} />;
}

export const ComboboxValue = ComboboxPrimitive.Value;
export const ComboboxGroup = ComboboxPrimitive.Group;
export const ComboboxCollection = ComboboxPrimitive.Collection;
/** Build a collection that stores ids while rendering full objects. */
export const createComboboxItems = ComboboxPrimitive.createItems;
export const useComboboxFilter = ComboboxPrimitive.useFilter;

const inlineButton =
  'flex size-6 shrink-0 items-center justify-center rounded-sm text-muted-foreground outline-2 outline-offset-0 outline-transparent transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-ring [&_svg]:size-3.5';

export interface ComboboxInputProps
  extends Omit<StyledProps<typeof ComboboxPrimitive.Input>, 'size'> {
  /** @default 'md' */
  size?: ControlSize;
  /** Show a button that clears the selection. @default true */
  clearable?: boolean;
  /** Content before the text, usually a search icon. */
  start?: React.ReactNode;
  wrapperClassName?: string;
}

/** The single-select field: text input, clear button and open button. */
export function ComboboxInput({
  className,
  wrapperClassName,
  size = 'md',
  clearable = true,
  start,
  ...props
}: ComboboxInputProps) {
  const { messages } = useLocale();
  return (
    <ComboboxPrimitive.InputGroup
      data-slot="combobox-input-group"
      className={cn(
        'flex w-full min-w-0 items-center gap-1.5 has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50',
        'has-[[data-invalid]]:border-destructive',
        "[&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
        controlSurface,
        controlFocusWithin,
        controlSizes[size],
        'pr-1.5',
        wrapperClassName,
      )}
    >
      {start !== undefined && <span className="flex shrink-0 text-muted-foreground">{start}</span>}
      <ComboboxPrimitive.Input
        data-slot="combobox-input"
        className={cn(
          'h-full w-full min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground',
          className,
        )}
        {...props}
      />
      {clearable && (
        <ComboboxPrimitive.Clear aria-label={messages.clear} className={inlineButton}>
          <XIcon />
        </ComboboxPrimitive.Clear>
      )}
      <ComboboxPrimitive.Trigger className={inlineButton}>
        <CaretUpDownIcon />
      </ComboboxPrimitive.Trigger>
    </ComboboxPrimitive.InputGroup>
  );
}

export interface ComboboxChipsProps<Item> {
  /** Label shown on each chip. */
  getLabel: (item: Item) => string;
  /** React key for each chip. Defaults to the label. */
  getKey?: (item: Item) => React.Key;
  placeholder?: string;
  className?: string;
  /** Props for the text input inside the chip row. */
  inputProps?: Omit<StyledProps<typeof ComboboxPrimitive.Input>, 'placeholder'>;
}

/**
 * The multi-select field: selected values as removable chips, followed by
 * the text input. Backspace removes the last chip, arrow keys move between chips.
 */
export function ComboboxChips<Item>({
  getLabel,
  getKey,
  placeholder,
  className,
  inputProps,
}: ComboboxChipsProps<Item>) {
  const { messages } = useLocale();
  return (
    <ComboboxPrimitive.InputGroup
      data-slot="combobox-chips"
      className={cn(
        'flex min-h-(--control-md) w-full min-w-0 cursor-text items-center px-1.5 py-1 text-sm has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50',
        'has-[[data-invalid]]:border-destructive',
        controlSurface,
        controlFocusWithin,
        className,
      )}
    >
      <ComboboxPrimitive.Value>
        {(value: Item[]) => (
          <ComboboxPrimitive.Chips className="flex w-full flex-wrap items-center gap-1">
            {value.map((item) => {
              const label = getLabel(item);
              return (
                <ComboboxPrimitive.Chip
                  key={getKey ? getKey(item) : label}
                  aria-label={label}
                  className="flex h-6.5 cursor-default items-center gap-0.5 rounded-sm bg-secondary pr-0.5 pl-2 text-[0.8125rem] font-medium text-secondary-foreground outline-none data-highlighted:bg-primary data-highlighted:text-primary-foreground"
                >
                  {label}
                  <ComboboxPrimitive.ChipRemove
                    aria-label={messages.remove(label)}
                    className="flex size-5 items-center justify-center rounded-xs opacity-60 transition-opacity hover:opacity-100 [&_svg]:size-3"
                  >
                    <XIcon weight="bold" />
                  </ComboboxPrimitive.ChipRemove>
                </ComboboxPrimitive.Chip>
              );
            })}
            <ComboboxPrimitive.Input
              data-slot="combobox-input"
              placeholder={value.length > 0 ? '' : placeholder}
              {...inputProps}
              className={cn(
                'h-6.5 min-w-16 flex-1 bg-transparent px-1.5 text-foreground outline-none placeholder:text-muted-foreground pointer-coarse:text-base',
                inputProps?.className,
              )}
            />
          </ComboboxPrimitive.Chips>
        )}
      </ComboboxPrimitive.Value>
    </ComboboxPrimitive.InputGroup>
  );
}

export interface ComboboxContentProps extends StyledProps<typeof ComboboxPrimitive.Popup> {
  /** Shown when nothing matches. Defaults to the localized "No results found". */
  empty?: React.ReactNode;
  side?: ComboboxPrimitive.Positioner.Props['side'];
  align?: ComboboxPrimitive.Positioner.Props['align'];
  sideOffset?: ComboboxPrimitive.Positioner.Props['sideOffset'];
}

/** The popup. Put a `ComboboxList` inside. */
export function ComboboxContent({
  className,
  children,
  empty,
  side = 'bottom',
  align = 'start',
  sideOffset = 6,
  ...props
}: ComboboxContentProps) {
  const { messages } = useLocale();
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50 outline-none"
      >
        <ComboboxPrimitive.Popup
          data-slot="combobox-content"
          className={cn(
            'w-(--anchor-width) max-w-(--available-width) min-w-48',
            popupSurface,
            popupMotion,
            className,
          )}
          {...props}
        >
          <ComboboxPrimitive.Empty className="px-3 py-6 text-center text-sm text-muted-foreground empty:hidden">
            {empty ?? messages.noResults}
          </ComboboxPrimitive.Empty>
          {children}
        </ComboboxPrimitive.Popup>
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
}

/** Renders the filtered items. Children is a function receiving each item. */
export function ComboboxList({ className, ...props }: StyledProps<typeof ComboboxPrimitive.List>) {
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      className={cn(
        'max-h-[min(20rem,var(--available-height))] scroll-py-1 overflow-y-auto overscroll-contain p-1 outline-none data-empty:p-0',
        className,
      )}
      {...props}
    />
  );
}

export function ComboboxItem({
  className,
  children,
  ...props
}: StyledProps<typeof ComboboxPrimitive.Item>) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(listItem, 'pr-8', className)}
      {...props}
    >
      <span className="flex min-w-0 flex-1 items-center gap-2">{children}</span>
      <ComboboxPrimitive.ItemIndicator className="absolute right-2 flex items-center">
        <CheckIcon weight="bold" className="size-3.5" />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  );
}

export function ComboboxGroupLabel({
  className,
  ...props
}: StyledProps<typeof ComboboxPrimitive.GroupLabel>) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-group-label"
      className={cn('px-2 py-1.5 text-xs font-medium text-muted-foreground', className)}
      {...props}
    />
  );
}
