import { CaretDownIcon, CaretUpDownIcon, CaretUpIcon } from '@phosphor-icons/react/dist/ssr';
import type * as React from 'react';
import { cn } from '@/lib/utils';

/** Scrolls horizontally on its own, so a wide table never breaks the page. */
export function Table({ className, ...props }: React.ComponentProps<'table'>) {
  return (
    <div data-slot="table-container" className="relative w-full overflow-x-auto">
      <table
        data-slot="table"
        className={cn('w-full caption-bottom border-collapse text-sm', className)}
        {...props}
      />
    </div>
  );
}

export function TableHeader({ className, ...props }: React.ComponentProps<'thead'>) {
  return <thead data-slot="table-header" className={cn('border-b border-input', className)} {...props} />;
}

export function TableBody({ className, ...props }: React.ComponentProps<'tbody'>) {
  return (
    <tbody
      data-slot="table-body"
      className={cn('[&_tr:last-child]:border-0', className)}
      {...props}
    />
  );
}

export function TableFooter({ className, ...props }: React.ComponentProps<'tfoot'>) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn('border-t border-border bg-muted/50 font-medium', className)}
      {...props}
    />
  );
}

export function TableRow({ className, ...props }: React.ComponentProps<'tr'>) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        'border-b border-border transition-colors hover:bg-muted/60 data-[state=selected]:bg-muted',
        className,
      )}
      {...props}
    />
  );
}

export type SortDirection = 'asc' | 'desc' | 'none';

export interface TableHeadProps extends React.ComponentProps<'th'> {
  /**
   * Turns the header into a sort button and sets `aria-sort`. Mate shows the
   * direction and reports clicks. Sorting the rows is up to you.
   */
  sort?: SortDirection;
  onSort?: () => void;
}

const sortIcon = { asc: CaretUpIcon, desc: CaretDownIcon, none: CaretUpDownIcon } as const;
const ariaSort = { asc: 'ascending', desc: 'descending', none: 'none' } as const;

export function TableHead({ className, sort, onSort, children, ...props }: TableHeadProps) {
  const Icon = sort && sortIcon[sort];
  return (
    <th
      data-slot="table-head"
      aria-sort={sort && ariaSort[sort]}
      className={cn(
        'h-10 px-3 text-left align-middle text-[0.8125rem] font-medium whitespace-nowrap text-muted-foreground',
        className,
      )}
      {...props}
    >
      {Icon ? (
        <button
          type="button"
          onClick={onSort}
          className={cn(
            'inline-flex cursor-pointer items-center gap-1 rounded-xs outline-2 outline-offset-2 outline-transparent transition-colors hover:text-foreground focus-visible:outline-ring',
            sort !== 'none' && 'text-foreground',
          )}
        >
          {children}
          <Icon aria-hidden="true" className="size-3.5" />
        </button>
      ) : (
        children
      )}
    </th>
  );
}

export function TableCell({ className, ...props }: React.ComponentProps<'td'>) {
  return (
    <td data-slot="table-cell" className={cn('px-3 py-(--cell-y) align-middle', className)} {...props} />
  );
}

export function TableCaption({ className, ...props }: React.ComponentProps<'caption'>) {
  return (
    <caption
      data-slot="table-caption"
      className={cn('mt-3 text-sm text-muted-foreground', className)}
      {...props}
    />
  );
}
