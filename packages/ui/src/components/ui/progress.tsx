'use client';

import { Progress as ProgressPrimitive } from '@base-ui/react/progress';
import { cn } from '@/lib/utils';
import type { StyledProps } from '@/lib/styles';

export type ProgressProps = StyledProps<typeof ProgressPrimitive.Root>;

/** Pass `value={null}` for an indeterminate bar. */
export function Progress({ className, children, ...props }: ProgressProps) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn('grid w-full grid-cols-2 gap-y-2', className)}
      {...props}
    >
      {children}
      <ProgressPrimitive.Track className="col-span-full h-1.5 overflow-hidden rounded-xs bg-secondary">
        <ProgressPrimitive.Indicator className="h-full rounded-xs bg-primary transition-[width] duration-300 ease-out data-indeterminate:w-1/3 data-indeterminate:animate-[mate-indeterminate_1.4s_ease-in-out_infinite]" />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  );
}

export function ProgressLabel({ className, ...props }: StyledProps<typeof ProgressPrimitive.Label>) {
  return (
    <ProgressPrimitive.Label
      data-slot="progress-label"
      className={cn('text-sm font-medium', className)}
      {...props}
    />
  );
}

export function ProgressValue({ className, ...props }: StyledProps<typeof ProgressPrimitive.Value>) {
  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      className={cn('text-right text-sm text-muted-foreground', className)}
      {...props}
    />
  );
}
