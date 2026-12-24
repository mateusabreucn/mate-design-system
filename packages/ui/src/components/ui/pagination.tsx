'use client';

import { CaretLeftIcon, CaretRightIcon, DotsThreeIcon } from '@phosphor-icons/react';
import type * as React from 'react';
import { useLocale } from '@/lib/locale/provider';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';

export type PaginationEntry = number | 'ellipsis-start' | 'ellipsis-end';

/**
 * The page numbers to show: first, last, the current page and its
 * neighbours, with gaps collapsed. Exported so you can build custom layouts.
 */
export function getPaginationRange(
  page: number,
  pageCount: number,
  siblingCount = 1,
): PaginationEntry[] {
  // first + last + current + two ellipses + siblings on both sides
  const visible = siblingCount * 2 + 5;
  if (pageCount <= visible) {
    return Array.from({ length: pageCount }, (_, index) => index + 1);
  }

  const left = Math.max(page - siblingCount, 1);
  const right = Math.min(page + siblingCount, pageCount);
  const showLeftGap = left > 2;
  const showRightGap = right < pageCount - 1;
  const edgeCount = siblingCount * 2 + 3;

  if (!showLeftGap && showRightGap) {
    return [...Array.from({ length: edgeCount }, (_, i) => i + 1), 'ellipsis-end', pageCount];
  }
  if (showLeftGap && !showRightGap) {
    return [
      1,
      'ellipsis-start',
      ...Array.from({ length: edgeCount }, (_, i) => pageCount - edgeCount + 1 + i),
    ];
  }
  return [
    1,
    'ellipsis-start',
    ...Array.from({ length: right - left + 1 }, (_, i) => left + i),
    'ellipsis-end',
    pageCount,
  ];
}

export interface PaginationProps extends Omit<React.ComponentProps<'nav'>, 'onChange'> {
  /** Current page, starting at 1. */
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Pages shown on each side of the current one. @default 1 */
  siblingCount?: number;
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  siblingCount = 1,
  className,
  ...props
}: PaginationProps) {
  const { messages } = useLocale();
  const t = messages.pagination;
  const range = getPaginationRange(page, pageCount, siblingCount);
  const item = buttonVariants({ variant: 'ghost', size: 'icon-sm' });

  return (
    <nav
      data-slot="pagination"
      aria-label={t.label}
      className={cn('flex items-center gap-1', className)}
      {...props}
    >
      <button
        type="button"
        aria-label={t.previous}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className={item}
      >
        <CaretLeftIcon />
      </button>
      {range.map((entry) =>
        typeof entry === 'number' ? (
          <button
            key={entry}
            type="button"
            aria-label={t.page(entry)}
            aria-current={entry === page ? 'page' : undefined}
            onClick={() => onPageChange(entry)}
            className={cn(
              item,
              'text-[0.8125rem]',
              entry === page && 'bg-primary text-primary-foreground hover:bg-primary/88',
            )}
          >
            {entry}
          </button>
        ) : (
          <span
            key={entry}
            role="img"
            aria-label={t.morePages}
            className="flex size-8 items-center justify-center text-muted-foreground"
          >
            <DotsThreeIcon className="size-4" />
          </span>
        ),
      )}
      <button
        type="button"
        aria-label={t.next}
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
        className={item}
      >
        <CaretRightIcon />
      </button>
    </nav>
  );
}
