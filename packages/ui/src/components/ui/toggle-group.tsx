'use client';

import { Toggle as TogglePrimitive } from '@base-ui/react/toggle';
import { ToggleGroup as ToggleGroupPrimitive } from '@base-ui/react/toggle-group';
import { cn } from '@/lib/utils';
import { focusRing } from '@/lib/styles';
import type { StyledProps } from '@/lib/styles';

/**
 * A segmented control. Single choice by default, `multiple` for several.
 * Use it for 2 to 5 short options that are all worth seeing at once.
 */
export function ToggleGroup({ className, ...props }: StyledProps<typeof ToggleGroupPrimitive>) {
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      className={cn('inline-flex w-fit items-center gap-0.5 rounded-md bg-muted p-0.5', className)}
      {...props}
    />
  );
}

export function Toggle({ className, ...props }: StyledProps<typeof TogglePrimitive>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(
        'inline-flex h-[calc(var(--control-md)-0.25rem)] min-w-8 items-center justify-center gap-1.5 rounded-sm border border-transparent px-2.5 text-[0.8125rem] font-medium whitespace-nowrap text-muted-foreground transition-[background-color,border-color,color] duration-150',
        'hover:text-foreground data-pressed:border-ring data-pressed:bg-background data-pressed:text-brand',
        'disabled:pointer-events-none disabled:opacity-50',
        "[&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
        focusRing,
        className,
      )}
      {...props}
    />
  );
}
