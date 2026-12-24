'use client';

import { Select as SelectPrimitive } from '@base-ui/react/select';
import { CaretUpDownIcon, CheckIcon } from '@phosphor-icons/react';
import { cn } from '@/lib/utils';
import {
  controlDisabled,
  controlFocus,
  controlSizes,
  controlSurface,
  listItem,
  popupMotion,
  popupSurface,
  type ControlSize,
} from '@/lib/styles';
import type { StyledProps } from '@/lib/styles';

/**
 * Pick one option from a short, known list. Pass `items` so the trigger can
 * show the label of the selected value. For long or searchable lists use Combobox.
 */
export const Select = SelectPrimitive.Root;

export const SelectGroup = SelectPrimitive.Group;

export interface SelectTriggerProps extends StyledProps<typeof SelectPrimitive.Trigger> {
  /** @default 'md' */
  size?: ControlSize;
}

export function SelectTrigger({ className, size = 'md', children, ...props }: SelectTriggerProps) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        'flex w-full min-w-0 items-center justify-between gap-2 text-left select-none',
        'data-popup-open:border-ring data-invalid:border-destructive',
        "[&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
        controlSurface,
        controlFocus,
        controlDisabled,
        controlSizes[size],
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon className="text-muted-foreground">
        <CaretUpDownIcon />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

export function SelectValue({ className, ...props }: StyledProps<typeof SelectPrimitive.Value>) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn('min-w-0 flex-1 truncate data-placeholder:text-muted-foreground', className)}
      {...props}
    />
  );
}

export interface SelectContentProps extends StyledProps<typeof SelectPrimitive.Popup> {
  side?: SelectPrimitive.Positioner.Props['side'];
  align?: SelectPrimitive.Positioner.Props['align'];
  sideOffset?: SelectPrimitive.Positioner.Props['sideOffset'];
}

export function SelectContent({
  className,
  children,
  side = 'bottom',
  align = 'start',
  sideOffset = 6,
  ...props
}: SelectContentProps) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignItemWithTrigger={false}
        className="z-50 outline-none"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          className={cn(
            'max-h-[min(22rem,var(--available-height))] min-w-(--anchor-width) overflow-y-auto overscroll-contain p-1',
            popupSurface,
            popupMotion,
            className,
          )}
          {...props}
        >
          {children}
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

export function SelectItem({
  className,
  children,
  ...props
}: StyledProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item data-slot="select-item" className={cn(listItem, 'pr-8', className)} {...props}>
      <SelectPrimitive.ItemText className="min-w-0 flex-1 truncate">{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="absolute right-2 flex items-center">
        <CheckIcon weight="bold" className="size-3.5" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

export function SelectLabel({
  className,
  ...props
}: StyledProps<typeof SelectPrimitive.GroupLabel>) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn('px-2 py-1.5 text-xs font-medium text-muted-foreground', className)}
      {...props}
    />
  );
}

export function SelectSeparator({
  className,
  ...props
}: StyledProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn('-mx-1 my-1 h-px bg-border', className)}
      {...props}
    />
  );
}
