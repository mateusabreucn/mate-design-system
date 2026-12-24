import type * as React from 'react';
import { cn } from '@/lib/utils';

export interface DescriptionListProps extends React.ComponentProps<'dl'> {
  /** `rows` puts the term beside its value. `stacked` puts it on top. @default 'rows' */
  layout?: 'rows' | 'stacked';
}

/** Facts about one thing, as term and value pairs. For many things, use Table. */
export function DescriptionList({ className, layout = 'rows', ...props }: DescriptionListProps) {
  return (
    <dl
      data-slot="description-list"
      data-layout={layout}
      className={cn(
        'group/dl grid w-full divide-y divide-border text-sm',
        // The columns live here, so every row lines up even when only some have an action.
        layout === 'rows' && 'sm:grid-cols-[minmax(7rem,1fr)_minmax(0,2fr)_auto] sm:gap-x-4',
        className,
      )}
      {...props}
    />
  );
}

export interface DescriptionItemProps extends React.ComponentProps<'div'> {
  term: React.ReactNode;
  /** A control on the right, such as a copy or edit button. */
  action?: React.ReactNode;
}

export function DescriptionItem({
  term,
  action,
  className,
  children,
  ...props
}: DescriptionItemProps) {
  return (
    <div
      data-slot="description-item"
      className={cn(
        'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-0.5 py-(--cell-y)',
        'sm:group-data-[layout=rows]/dl:col-span-3 sm:group-data-[layout=rows]/dl:grid-cols-subgrid',
        className,
      )}
      {...props}
    >
      <dt className="col-start-1 text-muted-foreground">{term}</dt>
      <dd className="col-start-1 min-w-0 break-words sm:group-data-[layout=rows]/dl:col-start-2 sm:group-data-[layout=rows]/dl:row-start-1">
        {children}
      </dd>
      {action && (
        <dd className="col-start-2 row-span-2 row-start-1 flex items-center sm:group-data-[layout=rows]/dl:col-start-3 sm:group-data-[layout=rows]/dl:row-span-1">
          {action}
        </dd>
      )}
    </div>
  );
}
