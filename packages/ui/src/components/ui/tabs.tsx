'use client';

import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import { cn } from '@/lib/utils';
import type { StyledProps } from '@/lib/styles';

export function Tabs({ className, ...props }: StyledProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn('flex flex-col gap-4 data-[orientation=vertical]:flex-row', className)}
      {...props}
    />
  );
}

export interface TabsListProps extends StyledProps<typeof TabsPrimitive.List> {
  /**
   * `line`: an underline that slides between tabs. For page sections.
   * `pill`: a filled track with a moving pill. For switching a view in place.
   * @default 'line'
   */
  variant?: 'line' | 'pill';
}

export function TabsList({ className, variant = 'line', children, ...props }: TabsListProps) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(
        'group/tabs relative z-0 flex w-fit items-center',
        variant === 'line' && 'w-full gap-5 border-b border-border',
        variant === 'pill' && 'gap-0.5 rounded-md bg-muted p-0.5',
        className,
      )}
      {...props}
    >
      {children}
      <TabsPrimitive.Indicator
        data-slot="tabs-indicator"
        className={cn(
          'absolute left-0 w-(--active-tab-width) translate-x-(--active-tab-left) transition-[translate,width] duration-200 ease-out',
          variant === 'line' && '-bottom-px h-0.5 bg-primary',
          variant === 'pill' &&
            'top-1/2 -z-1 h-(--active-tab-height) -translate-y-1/2 rounded-sm border border-ring bg-background',
        )}
      />
    </TabsPrimitive.List>
  );
}

export function TabsTrigger({ className, ...props }: StyledProps<typeof TabsPrimitive.Tab>) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        'inline-flex items-center justify-center gap-1.5 text-sm font-medium whitespace-nowrap text-muted-foreground outline-2 outline-offset-2 outline-transparent transition-colors select-none',
        'hover:text-foreground focus-visible:outline-ring data-active:text-brand data-disabled:pointer-events-none data-disabled:opacity-50',
        'group-data-[variant=line]/tabs:h-10 group-data-[variant=line]/tabs:rounded-xs',
        'group-data-[variant=pill]/tabs:h-[calc(var(--control-md)-0.25rem)] group-data-[variant=pill]/tabs:rounded-sm group-data-[variant=pill]/tabs:px-3 group-data-[variant=pill]/tabs:text-[0.8125rem]',
        "[&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
        className,
      )}
      {...props}
    />
  );
}

export function TabsContent({ className, ...props }: StyledProps<typeof TabsPrimitive.Panel>) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn(
        'flex-1 rounded-sm outline-2 outline-offset-4 outline-transparent focus-visible:outline-ring',
        className,
      )}
      {...props}
    />
  );
}
