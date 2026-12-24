import type * as React from 'react';
import { cn } from '@/lib/utils';

export interface EmptyStateProps extends Omit<React.ComponentProps<'div'>, 'title'> {
  /** Usually an icon. */
  icon?: React.ReactNode;
  title: React.ReactNode;
  /** Say what will appear here and how to make it appear. */
  description?: React.ReactNode;
  /** The action that fills this space, usually one button. */
  children?: React.ReactNode;
}

export function EmptyState({
  icon,
  title,
  description,
  children,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      data-slot="empty-state"
      className={cn(
        'flex flex-col items-center justify-center rounded-xl bg-surface px-6 py-12 text-center',
        className,
      )}
      {...props}
    >
      {icon && (
        <div className="mb-3 text-muted-foreground [&_svg]:size-7">
          {icon}
        </div>
      )}
      <div className="type-display text-base">{title}</div>
      {description && (
        <p className="mt-1 max-w-sm text-sm text-pretty text-muted-foreground">{description}</p>
      )}
      {children && <div className="mt-5 flex items-center gap-2">{children}</div>}
    </div>
  );
}
