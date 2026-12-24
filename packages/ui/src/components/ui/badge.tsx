import { cva, type VariantProps } from 'class-variance-authority';
import type * as React from 'react';
import { cn } from '@/lib/utils';

export const badgeVariants = cva(
  [
    'inline-flex h-5.5 w-fit shrink-0 items-center gap-1.5 rounded-sm px-1.5 text-xs font-medium whitespace-nowrap',
    "[&_svg:not([class*='size-'])]:size-3 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        neutral: 'bg-secondary text-secondary-foreground',
        outline: 'border border-border text-foreground',
        primary: 'bg-primary text-primary-foreground',
        success: 'bg-success/12 text-success',
        warning: 'bg-warning/14 text-warning',
        destructive: 'bg-destructive/10 text-destructive',
        info: 'bg-info/10 text-info',
      },
    },
    defaultVariants: { variant: 'neutral' },
  },
);

const markerColor = {
  neutral: 'bg-muted-foreground/60',
  outline: 'bg-muted-foreground/60',
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  destructive: 'bg-destructive',
  info: 'bg-info',
} as const;

export interface BadgeProps
  extends React.ComponentProps<'span'>,
    VariantProps<typeof badgeVariants> {
  /**
   * Show the color as a small marker next to plain text instead of a filled
   * label. Use it when many badges repeat, such as a status column in a table.
   */
  marker?: boolean;
}

export function Badge({ className, variant, marker, children, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(
        badgeVariants({ variant }),
        marker && 'border-0 bg-transparent px-0 text-foreground',
        className,
      )}
      {...props}
    >
      {marker && (
        <span
          aria-hidden="true"
          className={cn('size-2 rounded-[2px]', markerColor[variant ?? 'neutral'])}
        />
      )}
      {children}
    </span>
  );
}
