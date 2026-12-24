import { ArrowDownRightIcon, ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr';
import type * as React from 'react';
import { cn } from '@/lib/utils';

/** A row of figures split by hairlines. Wraps when it runs out of room, and the last row fills the width. */
export function StatGroup({ className, ...props }: React.ComponentProps<'dl'>) {
  return (
    <dl
      data-slot="stat-group"
      className={cn(
        'flex w-full flex-wrap gap-px overflow-hidden rounded-xl border border-border bg-border bg-clip-padding',
        '[&>[data-slot=stat]]:flex-[1_1_9rem] [&>[data-slot=stat]]:bg-background [&>[data-slot=stat]]:p-4 sm:[&>[data-slot=stat]]:p-5',
        className,
      )}
      {...props}
    />
  );
}

export interface StatProps extends Omit<React.ComponentProps<'div'>, 'title'> {
  label: React.ReactNode;
  value: React.ReactNode;
  /** Context under the figure: a comparison, a limit, a period. */
  hint?: React.ReactNode;
}

/** One figure with its label. Put it inside a StatGroup, or on its own in a `dl`. */
export function Stat({ label, value, hint, className, ...props }: StatProps) {
  return (
    <div data-slot="stat" className={cn('flex min-w-0 flex-col gap-1', className)} {...props}>
      <dt className="text-[0.8125rem] text-muted-foreground">{label}</dt>
      <dd className="type-display truncate text-2xl leading-tight">{value}</dd>
      {hint && <dd className="text-[0.8125rem] text-muted-foreground">{hint}</dd>}
    </div>
  );
}

export interface StatChangeProps extends React.ComponentProps<'span'> {
  direction: 'up' | 'down';
  /**
   * Whether the change is good news. Falling costs are good, so direction
   * alone does not decide the color.
   */
  tone?: 'positive' | 'negative' | 'neutral';
}

/** A change against a previous period, for the `hint` of a Stat. */
export function StatChange({
  direction,
  tone = 'neutral',
  className,
  children,
  ...props
}: StatChangeProps) {
  const Icon = direction === 'up' ? ArrowUpRightIcon : ArrowDownRightIcon;
  return (
    <span
      data-slot="stat-change"
      className={cn(
        'font-medium whitespace-nowrap',
        tone === 'positive' && 'text-success',
        tone === 'negative' && 'text-destructive',
        tone === 'neutral' && 'text-foreground',
        className,
      )}
      {...props}
    >
      <Icon aria-hidden="true" weight="bold" className="mr-0.5 inline size-3 align-[-0.06em]" />
      {children}
    </span>
  );
}
