import type * as React from 'react';
import { cn } from '@/lib/utils';

/** A placeholder with the shape of the content that is loading. Size it with classes. */
export function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn(
        'animate-shimmer rounded-md bg-muted bg-[linear-gradient(100deg,transparent_35%,--alpha(var(--foreground)/6%)_50%,transparent_65%)] bg-[length:200%_100%]',
        className,
      )}
      {...props}
    />
  );
}
