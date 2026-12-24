import { cva, type VariantProps } from 'class-variance-authority';
import type * as React from 'react';
import { cn } from '@/lib/utils';

export const alertVariants = cva(
  [
    'relative grid w-full grid-cols-[0_1fr] items-start gap-y-1 rounded-lg px-4 py-3 text-sm',
    'has-[>svg]:grid-cols-[1rem_1fr] has-[>svg]:gap-x-3',
    '[&>svg]:size-4 [&>svg]:translate-y-0.5',
  ],
  {
    variants: {
      variant: {
        neutral: 'bg-muted [&>svg]:text-muted-foreground',
        info: 'bg-info/10 [&>svg]:text-info',
        success: 'bg-success/10 [&>svg]:text-success',
        warning: 'bg-warning/12 [&>svg]:text-warning',
        destructive: 'bg-destructive/9 [&>svg]:text-destructive',
      },
    },
    defaultVariants: { variant: 'neutral' },
  },
);

export interface AlertProps
  extends React.ComponentProps<'div'>,
    VariantProps<typeof alertVariants> {}

/**
 * An inline message. Put an icon as the first child to get the icon column.
 * Destructive and warning alerts are announced immediately by screen readers.
 */
export function Alert({ className, variant, role, ...props }: AlertProps) {
  const urgent = variant === 'destructive' || variant === 'warning';
  return (
    <div
      data-slot="alert"
      role={role ?? (urgent ? 'alert' : 'status')}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
}

export function AlertTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-title"
      className={cn('col-start-2 leading-5 font-medium', className)}
      {...props}
    />
  );
}

export function AlertDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-description"
      className={cn('col-start-2 text-foreground/80 [&_p]:leading-relaxed', className)}
      {...props}
    />
  );
}
